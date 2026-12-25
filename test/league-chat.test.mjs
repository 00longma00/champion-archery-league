import test from 'node:test';
import assert from 'node:assert/strict';
import {
  CHAT_LAST_READ_STORAGE_KEY,
  CHAT_MAX_MESSAGES,
  CHAT_INITIAL_UNREAD_WINDOW_MS,
  sortChatMessages,
  keepRecentChatMessages,
  mergeChatMessages,
  getLatestMessageTimestamp,
  isMessageUnread,
  countUnreadMessages,
  splitReadAndUnread,
  readChatLastRead,
  writeChatLastRead
} from '../league-chat.js';

function createMemoryStorage() {
  const map = new Map();
  return {
    getItem: (k) => (map.has(k) ? map.get(k) : null),
    setItem: (k, v) => map.set(k, String(v)),
    removeItem: (k) => map.delete(k)
  };
}

test('sortChatMessages sorts chronologically oldest to newest', () => {
  const items = [
    { id: 'c3', created_at: '2026-12-24T12:00:00Z' },
    { id: 'c1', created_at: '2026-12-24T10:00:00Z' },
    { id: 'c2', created_at: '2026-12-24T11:00:00Z' }
  ];
  assert.deepEqual(sortChatMessages(items).map(i => i.id), ['c1', 'c2', 'c3']);
  assert.deepEqual(sortChatMessages(null), []);
});

test('keepRecentChatMessages caps chat history to the 10 most recent messages in chronological order', () => {
  assert.equal(CHAT_MAX_MESSAGES, 10);
  const items = Array.from({ length: 14 }, (_, idx) => ({
    id: `m${idx + 1}`,
    created_at: new Date(Date.UTC(2026, 11, 10 + idx)).toISOString()
  })).reverse();
  const kept = keepRecentChatMessages(items);
  assert.equal(kept.length, 10);
  assert.deepEqual(kept.map(m => m.id), ['m5', 'm6', 'm7', 'm8', 'm9', 'm10', 'm11', 'm12', 'm13', 'm14']);
});

test('mergeChatMessages deduplicates older and live chat batches in chronological order', () => {
  const older = [
    { id: 'm1', created_at: '2026-12-10T10:00:00Z', message: 'old 1' },
    { id: 'm2', created_at: '2026-12-11T10:00:00Z', message: 'overlap old' }
  ];
  const live = [
    { id: 'm2', created_at: '2026-12-11T10:00:00Z', message: 'overlap updated' },
    { id: 'm3', created_at: '2026-12-12T10:00:00Z', message: 'new 3' }
  ];
  const merged = mergeChatMessages(older, live);
  assert.deepEqual(merged.map(m => m.id), ['m1', 'm2', 'm3']);
  assert.equal(merged[1].message, 'overlap updated');
});

test('getLatestMessageTimestamp returns newest valid ISO timestamp', () => {
  const items = [
    { id: '1', created_at: '2026-12-20T10:00:00Z' },
    { id: '2', created_at: '2026-12-24T15:30:00Z' },
    { id: '3', created_at: 'not-a-date' }
  ];
  assert.equal(getLatestMessageTimestamp(items), '2026-12-24T15:30:00Z');
  assert.equal(getLatestMessageTimestamp([]), '');
});

test('isMessageUnread and countUnreadMessages track unread relative to local lastReadAt', () => {
  const now = Date.parse('2026-12-24T18:00:00Z');
  const lastRead = '2026-12-24T12:00:00Z';
  const messages = [
    { id: 'old', created_at: '2026-12-24T11:00:00Z' },
    { id: 'exact', created_at: '2026-12-24T12:00:00Z' },
    { id: 'new1', created_at: '2026-12-24T13:00:00Z' },
    { id: 'own1', created_at: '2026-12-24T14:00:00Z' },
    { id: 'new2', created_at: '2026-12-24T15:00:00Z' }
  ];

  const ownIds = new Set(['own1']);
  assert.equal(isMessageUnread(messages[0], lastRead, { ownIds, nowMs: now }), false);
  assert.equal(isMessageUnread(messages[1], lastRead, { ownIds, nowMs: now }), false);
  assert.equal(isMessageUnread(messages[2], lastRead, { ownIds, nowMs: now }), true);
  assert.equal(isMessageUnread(messages[3], lastRead, { ownIds, nowMs: now }), false);
  assert.equal(countUnreadMessages(messages, lastRead, { ownIds, nowMs: now }), 2);

  const split = splitReadAndUnread(messages, lastRead, { ownIds, nowMs: now });
  assert.deepEqual(split.read.map(m => m.id), ['old', 'exact', 'own1']);
  assert.deepEqual(split.unread.map(m => m.id), ['new1', 'new2']);
});

test('first visit without lastReadAt treats only messages within initial window as unread', () => {
  const now = Date.parse('2026-12-24T18:00:00Z');
  const messages = [
    { id: 'ancient', created_at: new Date(now - CHAT_INITIAL_UNREAD_WINDOW_MS - 60_000).toISOString() },
    { id: 'recent', created_at: new Date(now - 2 * 60 * 60 * 1000).toISOString() }
  ];
  assert.equal(countUnreadMessages(messages, '', { nowMs: now }), 1);
  assert.equal(isMessageUnread(messages[0], '', { nowMs: now }), false);
  assert.equal(isMessageUnread(messages[1], '', { nowMs: now }), true);
});

test('readChatLastRead and writeChatLastRead persist monotonically per device', () => {
  const storage = createMemoryStorage();
  assert.equal(readChatLastRead(storage), '');

  const t1 = '2026-12-24T12:00:00Z';
  const t0 = '2026-12-24T10:00:00Z';
  const t2 = '2026-12-24T15:00:00Z';

  assert.equal(writeChatLastRead(t1, storage), t1);
  assert.equal(storage.getItem(CHAT_LAST_READ_STORAGE_KEY), t1);
  // Earlier timestamps must not rewind lastReadAt
  assert.equal(writeChatLastRead(t0, storage), t1);
  // Newer timestamps advance lastReadAt
  assert.equal(writeChatLastRead(t2, storage), t2);
  assert.equal(readChatLastRead(storage), t2);
});
