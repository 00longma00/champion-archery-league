import test from 'node:test';
import assert from 'node:assert/strict';
import {
  BALE0_CLAIMED_STORAGE_KEY,
  BALE0_REQUIRED_TEN_HITS,
  getLevelConfig,
  getBestLevel,
  recordClearedLevel,
  getClaimedSecretAvatar,
  claimSecretAvatar
} from '../bale0-easter-egg.js';

function createMemoryStorage() {
  const map = new Map();
  return {
    getItem: (k) => (map.has(k) ? map.get(k) : null),
    setItem: (k, v) => map.set(k, String(v))
  };
}

test('each level moves the target farther away and tracks best cleared level', () => {
  let prev = getLevelConfig(1);
  assert.equal(prev.level, 1);
  assert.equal(prev.distanceMeters, 18);

  for (let lvl = 2; lvl <= 8; lvl++) {
    const cur = getLevelConfig(lvl);
    assert.equal(cur.level, lvl);
    assert.ok(cur.distanceMeters > prev.distanceMeters, `Lv ${lvl} distance > Lv ${lvl - 1}`);
    assert.ok(cur.targetX >= prev.targetX && cur.targetX <= 548, `Lv ${lvl} targetX moves farther within bounds`);
    assert.ok(cur.scale <= prev.scale, `Lv ${lvl} target scales down for distance`);
    assert.ok(cur.goldHalfH >= 6.5, '10-ring remains hittable');
    prev = cur;
  }

  const storage = createMemoryStorage();
  assert.equal(getBestLevel(storage), 0);
  assert.equal(recordClearedLevel(2, storage), 2);
  assert.equal(recordClearedLevel(1, storage), 2, 'best level never regresses');
  assert.equal(recordClearedLevel(5, storage), 5);
  assert.equal(getBestLevel(storage), 5);
});

test('mini-game requires 3 Gold 10-ring hits and enforces 1-of-3 secret avatar claim', () => {
  assert.equal(BALE0_REQUIRED_TEN_HITS, 3);

  const storage = createMemoryStorage();
  assert.equal(getClaimedSecretAvatar(storage), null);

  // Reject non-secret avatar IDs
  const invalid = claimSecretAvatar('tabby_cat', storage);
  assert.deepEqual(invalid, { claimed: false, avatarId: null, alreadyClaimed: false });
  assert.equal(getClaimedSecretAvatar(storage), null);

  // Claim first secret avatar
  const first = claimSecretAvatar('sherwood_fox', storage);
  assert.deepEqual(first, { claimed: true, avatarId: 'sherwood_fox', alreadyClaimed: false });
  assert.equal(getClaimedSecretAvatar(storage), 'sherwood_fox');
  assert.equal(storage.getItem(BALE0_CLAIMED_STORAGE_KEY), 'sherwood_fox');

  // Attempting to claim a second secret avatar is blocked and returns the original claim
  const second = claimSecretAvatar('golden_dragon', storage);
  assert.deepEqual(second, { claimed: false, avatarId: 'sherwood_fox', alreadyClaimed: true });
  assert.equal(getClaimedSecretAvatar(storage), 'sherwood_fox');
});
