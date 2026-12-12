import test from 'node:test';
import assert from 'node:assert/strict';
import {
  BALE0_COLOR_DEFS,
  BALE0_PUZZLE_LENGTH,
  BALE0_CLAIMED_STORAGE_KEY,
  computeColorSumPin,
  generateColorSumPuzzle,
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

test('color sum puzzle uses 6 non-gold colors and produces exact 2-digit sums', () => {
  assert.equal(BALE0_PUZZLE_LENGTH, 6);
  assert.equal(BALE0_COLOR_DEFS.some((c) => c.id === 'gold'), false, 'gold must be excluded to avoid 9-vs-10 ambiguity');

  for (let i = 0; i < 40; i++) {
    const { colors, answer } = generateColorSumPuzzle();
    assert.equal(colors.length, 6);
    assert.equal(colors.some((c) => c.id === 'gold'), false);
    assert.match(answer, /^\d{2}$/);
    const expected = colors.reduce((sum, c) => sum + c.value, 0);
    assert.equal(Number(answer), expected);
    assert.ok(expected >= 12 && expected <= 48);
  }

  // Deterministic sum check: 2×Red(16) + 2×Blue(12) + 1×Black(4) + 1×White(2) = 34
  const sample = [
    BALE0_COLOR_DEFS[0],
    BALE0_COLOR_DEFS[0],
    BALE0_COLOR_DEFS[1],
    BALE0_COLOR_DEFS[1],
    BALE0_COLOR_DEFS[2],
    BALE0_COLOR_DEFS[3]
  ];
  assert.equal(computeColorSumPin(sample), '34');
});

test('archer can claim only ONE out of the 3 secret avatars', () => {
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
