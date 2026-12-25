// One-time migration: split existing `message_board` posts into
// Announcements (`message_board`) and League Chat (`chat_messages`).
//
// Uses the Firestore REST API with Node's built-in fetch (no npm install needed).
//
// Default rule:
//   - Pinned posts stay in `message_board` (Announcements).
//   - Unpinned posts move to `chat_messages` (League Chat), preserving
//     their original id, author, message, reactions, and created_at.
//
// Usage:
//   node scripts/migrate-message-board.mjs                       # dry run
//   node scripts/migrate-message-board.mjs --keep msg_1,msg_2    # dry run, keeping specific unpinned posts in Announcements
//   node scripts/migrate-message-board.mjs --move msg_3          # dry run, also moving a pinned post to Chat
//   node scripts/migrate-message-board.mjs --write               # apply the migration
//   node scripts/migrate-message-board.mjs --keep msg_1 --write  # apply with overrides

import { normalizeReactions } from '../message-board.js';

const PROJECT_ID = 'archery-league-f6c44';
const BASE_URL = `https://firestore.googleapis.com/v1/projects/${PROJECT_ID}/databases/(default)/documents`;

function parseIdListFlag(argv, flagName) {
  const ids = new Set();
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === flagName && argv[i + 1]) {
      argv[i + 1].split(',').map(s => s.trim()).filter(Boolean).forEach(id => ids.add(id));
      i++;
    } else if (arg.startsWith(`${flagName}=`)) {
      arg.slice(flagName.length + 1).split(',').map(s => s.trim()).filter(Boolean).forEach(id => ids.add(id));
    }
  }
  return ids;
}

function decodeReactionsField(reactionsField) {
  const fields = reactionsField?.mapValue?.fields || {};
  const raw = {};
  for (const [k, v] of Object.entries(fields)) {
    const n = Number(v?.integerValue ?? v?.doubleValue ?? 0);
    if (Number.isFinite(n)) raw[k] = n;
  }
  return normalizeReactions(raw);
}

function encodeReactionsField(reactions) {
  const fields = {};
  for (const [k, v] of Object.entries(reactions || {})) {
    const n = Math.floor(Number(v) || 0);
    if (n > 0) fields[k] = { integerValue: String(n) };
  }
  return { mapValue: { fields } };
}

async function listCollectionDocs(collectionName) {
  const docs = [];
  let pageToken = '';
  while (true) {
    const url = new URL(`${BASE_URL}/${collectionName}`);
    url.searchParams.set('pageSize', '200');
    if (pageToken) url.searchParams.set('pageToken', pageToken);
    const res = await fetch(url);
    if (!res.ok) {
      throw new Error(`Failed to read ${collectionName}: ${res.status} ${await res.text()}`);
    }
    const json = await res.json();
    if (Array.isArray(json.documents)) {
      docs.push(...json.documents);
    }
    if (!json.nextPageToken) break;
    pageToken = json.nextPageToken;
  }
  return docs;
}

async function writeChatDoc(docId, record) {
  const url = `${BASE_URL}/chat_messages/${encodeURIComponent(docId)}`;
  const body = {
    fields: {
      id: { stringValue: record.id },
      message: { stringValue: record.message },
      author: { stringValue: record.author },
      reactions: encodeReactionsField(record.reactions),
      created_at: { stringValue: record.created_at }
    }
  };
  const res = await fetch(url, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body)
  });
  if (!res.ok) {
    throw new Error(`Failed to write chat_messages/${docId}: ${res.status} ${await res.text()}`);
  }
}

async function deleteAnnouncementDoc(docId) {
  const url = `${BASE_URL}/message_board/${encodeURIComponent(docId)}`;
  const res = await fetch(url, { method: 'DELETE' });
  if (!res.ok) {
    throw new Error(`Failed to delete message_board/${docId}: ${res.status} ${await res.text()}`);
  }
}

const write = process.argv.includes('--write');
const keepIds = parseIdListFlag(process.argv.slice(2), '--keep');
const moveIds = parseIdListFlag(process.argv.slice(2), '--move');

const rawDocs = await listCollectionDocs('message_board');

const posts = rawDocs
  .map(d => {
    const docId = d.name.split('/').pop();
    const f = d.fields || {};
    return {
      docId,
      id: f.id?.stringValue || docId,
      author: f.author?.stringValue || '',
      message: f.message?.stringValue || '',
      pinned: Boolean(f.pinned?.booleanValue),
      reactions: decodeReactionsField(f.reactions),
      created_at: f.created_at?.stringValue || ''
    };
  })
  .sort((a, b) => a.created_at.localeCompare(b.created_at));

console.log(`${write ? 'Applying migration' : 'Dry run (pass --write to apply)'}: ${posts.length} posts in message_board\n`);

let moveCount = 0;
let keepCount = 0;
const rows = [];

for (const post of posts) {
  let action;
  if (moveIds.has(post.docId) || moveIds.has(post.id)) {
    action = 'move to chat (--move)';
  } else if (keepIds.has(post.docId) || keepIds.has(post.id)) {
    action = 'keep in announcements (--keep)';
  } else if (post.pinned) {
    action = 'keep in announcements (pinned)';
  } else {
    action = 'move to chat';
  }

  const willMove = action.startsWith('move to chat');
  if (willMove) moveCount++;
  else keepCount++;

  const snippet = post.message.replace(/\s+/g, ' ').slice(0, 48) + (post.message.length > 48 ? '…' : '');
  rows.push({
    id: post.docId,
    date: post.created_at.slice(0, 10) || '-',
    pinned: post.pinned ? 'yes' : 'no',
    author: post.author || 'Anonymous',
    message: snippet,
    action
  });

  if (write && willMove) {
    const chatRecord = {
      id: post.id,
      message: post.message,
      author: post.author,
      reactions: post.reactions,
      created_at: post.created_at
    };
    // Write to chat_messages first so data is never lost if interrupted before delete.
    await writeChatDoc(post.docId, chatRecord);
    await deleteAnnouncementDoc(post.docId);
  }
}

if (rows.length > 0) {
  console.table(rows);
}

console.log(
  `\nSummary: ${moveCount} ${moveCount === 1 ? 'post' : 'posts'} ${write ? 'moved to chat_messages' : 'would move to chat_messages'}, ` +
  `${keepCount} ${keepCount === 1 ? 'post' : 'posts'} staying in Announcements (message_board).`
);

if (!write && moveCount > 0) {
  console.log('Tip: Pass --keep <id1,id2> to keep specific unpinned announcements, or --write to apply.');
}
