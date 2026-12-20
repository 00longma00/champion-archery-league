// One-time backfill for Bale 0 7-Tier Milestone Rewards (First Try, Lv 5, Lv 10, Lv 15, Lv 20, Lv 25, Lv 30).
// Uses the Firestore REST API directly (zero external npm dependencies required).
//   - Reads bale0_progress, bale0_leaderboard, and roster.
//   - Ensures every existing Bale 0 archer has a bale0_progress doc with:
//       - hasTried: true
//       - bestLevel: max(progress.bestLevel, leaderboard.level)
//       - currentLevel: max(progress.currentLevel, bestLevel + 1)
//       - claimedTiers: preserved + migrates legacy sherwood_fox/night_owl into first_try
//       - claimedAvatar: preserved (keeps golden_dragon intact for legacy holders)
//   - Leaves newly unlocked higher tiers (Lv 5 / Lv 10 / Lv 15 / Lv 20 / Lv 25 / Lv 30) unclaimed so archers can
//     pick their preferred 1-of-3 avatar in the Bale 0 Rewards Vault.
//
//   node scripts/backfill-bale0-rewards.mjs           # dry run: print the plan
//   node scripts/backfill-bale0-rewards.mjs --write   # apply to Firestore
import { archerDirectory } from '../archer-names.js';
import { isSecretAvatar } from '../archer-avatars.js';

const PROJECT_ID = 'archery-league-f6c44';
const BASE_URL = `https://firestore.googleapis.com/v1/projects/${PROJECT_ID}/databases/(default)/documents`;

const FIRST_TRY_OPTIONS = new Set(['bandit_raccoon', 'sherwood_fox', 'night_owl']);
const TIER_KEYS = ['first_try', 'lv5', 'lv10', 'lv15', 'lv20', 'lv25', 'lv30'];

function fromFirestoreValue(val) {
  if (!val || typeof val !== 'object') return null;
  if ('stringValue' in val) return val.stringValue;
  if ('integerValue' in val) return Number(val.integerValue);
  if ('doubleValue' in val) return Number(val.doubleValue);
  if ('booleanValue' in val) return Boolean(val.booleanValue);
  if ('nullValue' in val) return null;
  if ('mapValue' in val) {
    const out = {};
    const fields = val.mapValue?.fields || {};
    for (const [k, v] of Object.entries(fields)) {
      out[k] = fromFirestoreValue(v);
    }
    return out;
  }
  if ('arrayValue' in val) {
    return (val.arrayValue?.values || []).map(fromFirestoreValue);
  }
  return null;
}

function toFirestoreValue(val) {
  if (val === null || val === undefined) return { nullValue: null };
  if (typeof val === 'boolean') return { booleanValue: val };
  if (typeof val === 'number') {
    return Number.isInteger(val) ? { integerValue: String(val) } : { doubleValue: val };
  }
  if (typeof val === 'string') return { stringValue: val };
  if (Array.isArray(val)) return { arrayValue: { values: val.map(toFirestoreValue) } };
  if (typeof val === 'object') {
    const fields = {};
    for (const [k, v] of Object.entries(val)) {
      fields[k] = toFirestoreValue(v);
    }
    return { mapValue: { fields } };
  }
  return { nullValue: null };
}

async function listCollection(colName) {
  const docs = [];
  let pageToken = '';
  do {
    const url = `${BASE_URL}/${colName}?pageSize=300${pageToken ? `&pageToken=${encodeURIComponent(pageToken)}` : ''}`;
    const res = await fetch(url);
    if (!res.ok) {
      throw new Error(`Failed to list ${colName}: HTTP ${res.status} ${await res.text()}`);
    }
    const json = await res.json();
    for (const d of json.documents || []) {
      const id = d.name.split('/').pop();
      const data = {};
      for (const [k, v] of Object.entries(d.fields || {})) {
        data[k] = fromFirestoreValue(v);
      }
      docs.push({ id, data });
    }
    pageToken = json.nextPageToken || '';
  } while (pageToken);
  return docs;
}

async function patchDocument(colName, docId, payload) {
  const fields = {};
  const maskParams = [];
  for (const [k, v] of Object.entries(payload)) {
    fields[k] = toFirestoreValue(v);
    maskParams.push(`updateMask.fieldPaths=${encodeURIComponent(k)}`);
  }
  const url = `${BASE_URL}/${colName}/${encodeURIComponent(docId)}?${maskParams.join('&')}`;
  const res = await fetch(url, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ fields })
  });
  if (!res.ok) {
    throw new Error(`Failed to patch ${colName}/${docId}: HTTP ${res.status} ${await res.text()}`);
  }
  return res.json();
}

function bale0DocIdForName(name) {
  const key = archerDirectory.key(name);
  const slug = String(key || name || '')
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '_')
    .replace(/^_+|_+$/g, '');
  return slug || `archer_${Date.now()}`;
}

function getUnlockedTierNames(hasTried, bestLevel) {
  const out = [];
  if (hasTried || bestLevel > 0) out.push('first_try');
  if (bestLevel >= 5) out.push('lv5');
  if (bestLevel >= 10) out.push('lv10');
  if (bestLevel >= 15) out.push('lv15');
  if (bestLevel >= 20) out.push('lv20');
  if (bestLevel >= 25) out.push('lv25');
  if (bestLevel >= 30) out.push('lv30');
  return out;
}

const write = process.argv.includes('--write');

const [rosterDocs, progressDocs, lbDocs] = await Promise.all([
  listCollection('roster'),
  listCollection('bale0_progress'),
  listCollection('bale0_leaderboard')
]);

const roster = rosterDocs.map((d) => ({ ...d.data, id: d.id }));
archerDirectory.learn(roster);

const rosterSecretByDocId = new Map();
for (const r of roster) {
  if (isSecretAvatar(r.avatarId)) {
    const docId = bale0DocIdForName(r.name);
    rosterSecretByDocId.set(docId, { name: archerDirectory.display(r.name), avatarId: r.avatarId });
  }
}

const byDocId = new Map();
function ensureRecord(docId, displayName) {
  if (!byDocId.has(docId)) {
    byDocId.set(docId, {
      docId,
      name: displayName || docId,
      progress: null,
      leaderboard: null,
      rosterSecret: rosterSecretByDocId.get(docId)?.avatarId || null
    });
  } else if (displayName && byDocId.get(docId).name === docId) {
    byDocId.get(docId).name = displayName;
  }
  return byDocId.get(docId);
}

for (const d of progressDocs) {
  const data = d.data || {};
  const rec = ensureRecord(d.id, data.name ? archerDirectory.display(data.name) : d.id);
  rec.progress = data;
}

for (const d of lbDocs) {
  const data = d.data || {};
  const displayName = data.name ? archerDirectory.display(data.name) : d.id;
  const docId = bale0DocIdForName(displayName);
  const rec = ensureRecord(docId, displayName);
  rec.leaderboard = data;
}

for (const [docId, info] of rosterSecretByDocId.entries()) {
  const rec = ensureRecord(docId, info.name);
  rec.rosterSecret = info.avatarId;
}

console.log(`${write ? 'Applying' : 'Dry run (pass --write to apply)'}: backfilling Bale 0 milestone rewards for ${byDocId.size} archer(s)\n`);

const rows = [];
let updatedCount = 0;

for (const rec of byDocId.values()) {
  const prog = rec.progress || {};
  const lb = rec.leaderboard || {};

  const prevBest = Math.max(0, Math.floor(Number(prog.bestLevel) || 0));
  const lbBest = Math.max(0, Math.floor(Number(lb.level) || 0));
  const bestLevel = Math.max(prevBest, lbBest);
  const currentLevel = Math.max(
    Math.max(1, Math.floor(Number(prog.currentLevel) || 1)),
    bestLevel > 0 ? bestLevel + 1 : 1
  );
  const hasTried = true;

  const existingTiers = prog.claimedTiers && typeof prog.claimedTiers === 'object' ? prog.claimedTiers : {};
  const claimedTiers = {};
  for (const k of TIER_KEYS) {
    if (existingTiers[k]) claimedTiers[k] = String(existingTiers[k]);
  }

  const claimedAvatar = prog.claimedAvatar || rec.rosterSecret || null;
  if (claimedAvatar && FIRST_TRY_OPTIONS.has(claimedAvatar) && !claimedTiers.first_try) {
    claimedTiers.first_try = claimedAvatar;
  }

  const unlocked = getUnlockedTierNames(hasTried, bestLevel);
  const unclaimed = unlocked.filter((t) => !claimedTiers[t]);

  rows.push({
    name: rec.name,
    docId: rec.docId,
    bestLevel,
    currentLevel,
    claimedAvatar: claimedAvatar || '-',
    claimedTiers: Object.entries(claimedTiers).map(([k, v]) => `${k}:${v}`).join(', ') || '-',
    unclaimedTiers: unclaimed.join(', ') || 'none'
  });

  const payload = {
    id: rec.docId,
    name: rec.name,
    currentLevel,
    bestLevel,
    hasTried,
    claimedAvatar: claimedAvatar || null,
    claimedTiers,
    updated_at: new Date().toISOString()
  };

  updatedCount++;
  if (write) {
    await patchDocument('bale0_progress', rec.docId, payload);
  }
}

rows.sort((a, b) => b.bestLevel - a.bestLevel || a.name.localeCompare(b.name));
if (rows.length > 0) {
  console.table(rows);
} else {
  console.log('No existing Bale 0 archers found in Firestore.');
}
console.log(`\n${updatedCount} bale0_progress ${updatedCount === 1 ? 'doc' : 'docs'} ${write ? 'updated' : 'would be updated'}.`);
