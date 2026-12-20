import test from 'node:test';
import assert from 'node:assert/strict';
import {
  BALE0_CLAIMED_STORAGE_KEY,
  BALE0_REQUIRED_TEN_HITS,
  BALE0_REWARD_TIERS,
  isRewardTierUnlocked,
  getUnlockedRewardTiers,
  countUnclaimedRewardTiers,
  getClaimedTiers,
  claimTierAvatar,
  getAllClaimedSecretAvatars,
  buildSilhouetteSvg,
  applyShotToStreak,
  isBetterBale0Score,
  sortBale0Leaderboard,
  getLevelConfig,
  getBestLevel,
  recordClearedLevel,
  getClaimedSecretAvatar,
  claimSecretAvatar,
  loadLocalBale0Progress,
  saveLocalBale0Progress,
  mergeBale0Progress,
  getSavedBale0ArcherName,
  saveBale0ArcherName
} from '../bale0-easter-egg.js';

function createMemoryStorage() {
  const map = new Map();
  return {
    getItem: (k) => (map.has(k) ? map.get(k) : null),
    setItem: (k, v) => map.set(k, String(v)),
    removeItem: (k) => map.delete(k)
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

test('mini-game requires 10 consecutive Gold 10-ring hits and resets streak on any non-10', () => {
  assert.equal(BALE0_REQUIRED_TEN_HITS, 10);

  let streak = 0;
  for (let i = 1; i <= 4; i++) {
    const res = applyShotToStreak(streak, true);
    assert.equal(res.streak, i);
    assert.equal(res.cleared, false);
    assert.equal(res.broken, false);
    streak = res.streak;
  }

  // Non-10 hit or miss resets streak back to 0
  const broke = applyShotToStreak(streak, false);
  assert.deepEqual(broke, { streak: 0, cleared: false, broken: true, previousStreak: 4 });
  streak = broke.streak;

  // Missing at 0 does not flag as broken
  const missAtZero = applyShotToStreak(streak, false);
  assert.deepEqual(missAtZero, { streak: 0, cleared: false, broken: false, previousStreak: 0 });

  // 10 consecutive 10s clears the level
  for (let i = 1; i <= 10; i++) {
    const res = applyShotToStreak(streak, true);
    streak = res.streak;
    assert.equal(res.cleared, i === 10);
  }
  assert.equal(streak, 10);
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

test('leaderboard sorts by highest level cleared then fewest arrows and detects personal bests', () => {
  const sorted = sortBale0Leaderboard([
    { name: 'B', level: 2, arrows: 15, updated_at: '2026-12-12T02:00:00Z' },
    { name: 'A', level: 3, arrows: 14, updated_at: '2026-12-12T03:00:00Z' },
    { name: 'C', level: 2, arrows: 11, updated_at: '2026-12-12T01:00:00Z' },
    { name: 'Zero', level: 0, arrows: 10, updated_at: '2026-12-12T00:00:00Z' }
  ]);
  assert.deepEqual(sorted.map((r) => r.name), ['A', 'C', 'B']);

  assert.equal(isBetterBale0Score({ level: 1, arrows: 14 }, null), true);
  assert.equal(isBetterBale0Score({ level: 2, arrows: 20 }, { level: 1, arrows: 10 }), true);
  assert.equal(isBetterBale0Score({ level: 2, arrows: 11 }, { level: 2, arrows: 14 }), true);
  assert.equal(isBetterBale0Score({ level: 2, arrows: 14 }, { level: 2, arrows: 14 }), false);
  assert.equal(isBetterBale0Score({ level: 1, arrows: 10 }, { level: 2, arrows: 25 }), false);
});

test('hybrid progress saves shot-by-shot locally and merges higher cloud milestones cleanly', () => {
  const storage = createMemoryStorage();
  const initial = loadLocalBale0Progress(storage);
  assert.equal(initial.level, 1);
  assert.equal(initial.streak, 0);
  assert.equal(initial.arrows, 0);

  // Save mid-level progress locally
  saveLocalBale0Progress({ level: 2, streak: 6, arrows: 8, bestLevel: 1, hasTried: true, unlockedReward: true }, storage);
  const resumed = loadLocalBale0Progress(storage);
  assert.equal(resumed.level, 2);
  assert.equal(resumed.streak, 6);
  assert.equal(resumed.arrows, 8);
  assert.equal(resumed.bestLevel, 1);
  assert.equal(resumed.hasTried, true);
  assert.equal(resumed.unlockedReward, true);

  // Remote cloud progress at same or lower level keeps local mid-level streak intact
  const keepLocal = mergeBale0Progress(resumed, {
    currentLevel: 2,
    bestLevel: 1,
    hasTried: true,
    claimedAvatar: 'night_owl',
    claimedTiers: { first_try: 'night_owl' }
  });
  assert.equal(keepLocal.level, 2);
  assert.equal(keepLocal.streak, 6);
  assert.equal(keepLocal.arrows, 8);
  assert.equal(keepLocal.claimedAvatar, 'night_owl');
  assert.deepEqual(keepLocal.claimedTiers, { first_try: 'night_owl' });
  assert.equal(keepLocal.jumpedFromCloud, false);

  // Remote cloud progress at a higher level advances to that level and carries claimed avatar & tiers
  const jumpCloud = mergeBale0Progress(resumed, {
    currentLevel: 6,
    bestLevel: 5,
    hasTried: true,
    claimedAvatar: 'golden_dragon',
    claimedTiers: { lv5: 'solar_lion' }
  });
  assert.equal(jumpCloud.level, 6);
  assert.equal(jumpCloud.streak, 0);
  assert.equal(jumpCloud.arrows, 0);
  assert.equal(jumpCloud.bestLevel, 5);
  assert.equal(jumpCloud.claimedAvatar, 'golden_dragon');
  assert.deepEqual(jumpCloud.claimedTiers, { lv5: 'solar_lion' });
  assert.equal(jumpCloud.jumpedFromCloud, true);
});

test('7-tier milestone reward ladder unlocks progressively (First Try through Lv 30) with 1-of-3 per tier', () => {
  assert.deepEqual(BALE0_REWARD_TIERS.map((t) => t.id), ['first_try', 'lv5', 'lv10', 'lv15', 'lv20', 'lv25', 'lv30']);
  assert.equal(getUnlockedRewardTiers({ hasTried: false, bestLevel: 0 }).length, 0);
  assert.deepEqual(getUnlockedRewardTiers({ hasTried: true, bestLevel: 0 }).map((t) => t.id), ['first_try']);
  assert.deepEqual(getUnlockedRewardTiers({ hasTried: true, bestLevel: 5 }).map((t) => t.id), ['first_try', 'lv5']);
  assert.deepEqual(getUnlockedRewardTiers({ hasTried: true, bestLevel: 10 }).map((t) => t.id), ['first_try', 'lv5', 'lv10']);
  assert.deepEqual(getUnlockedRewardTiers({ hasTried: true, bestLevel: 15 }).map((t) => t.id), ['first_try', 'lv5', 'lv10', 'lv15']);
  assert.deepEqual(getUnlockedRewardTiers({ hasTried: true, bestLevel: 20 }).map((t) => t.id), ['first_try', 'lv5', 'lv10', 'lv15', 'lv20']);
  assert.deepEqual(getUnlockedRewardTiers({ hasTried: true, bestLevel: 25 }).map((t) => t.id), ['first_try', 'lv5', 'lv10', 'lv15', 'lv20', 'lv25']);
  assert.deepEqual(getUnlockedRewardTiers({ hasTried: true, bestLevel: 30 }).map((t) => t.id), ['first_try', 'lv5', 'lv10', 'lv15', 'lv20', 'lv25', 'lv30']);
  assert.equal(isRewardTierUnlocked(BALE0_REWARD_TIERS[1], { hasTried: true, bestLevel: 4 }), false);
  assert.equal(isRewardTierUnlocked(BALE0_REWARD_TIERS[4], { hasTried: true, bestLevel: 19 }), false);
  assert.equal(isRewardTierUnlocked(BALE0_REWARD_TIERS[5], { hasTried: true, bestLevel: 24 }), false);
  assert.equal(isRewardTierUnlocked(BALE0_REWARD_TIERS[6], { hasTried: true, bestLevel: 29 }), false);

  const storage = createMemoryStorage();
  // Reject claiming an avatar that doesn't belong to the tier
  assert.deepEqual(claimTierAvatar('first_try', 'solar_lion', storage), {
    claimed: false,
    tierId: 'first_try',
    avatarId: null,
    alreadyClaimed: false
  });
  assert.deepEqual(claimTierAvatar('lv30', 'abyssal_leviathan', storage), {
    claimed: false,
    tierId: 'lv30',
    avatarId: null,
    alreadyClaimed: false
  });

  // Claim 1 of 3 for First Try, then block second pick in same tier
  const c1 = claimTierAvatar('first_try', 'bandit_raccoon', storage);
  assert.deepEqual(c1, { claimed: true, tierId: 'first_try', avatarId: 'bandit_raccoon', alreadyClaimed: false });
  const c1Dup = claimTierAvatar('first_try', 'sherwood_fox', storage);
  assert.deepEqual(c1Dup, { claimed: false, tierId: 'first_try', avatarId: 'bandit_raccoon', alreadyClaimed: true });

  // Claim Lv 5, Lv 10, Lv 20, Lv 25, and Lv 30 independently
  assert.equal(claimTierAvatar('lv5', 'gilded_griffin', storage).claimed, true);
  assert.equal(claimTierAvatar('lv10', 'ember_phoenix', storage).claimed, true);
  assert.equal(claimTierAvatar('lv20', 'storm_kirin', storage).claimed, true);
  assert.equal(claimTierAvatar('lv25', 'millennium_anubis', storage).claimed, true);
  assert.equal(claimTierAvatar('lv30', 'trinity_hydra', storage).claimed, true);
  assert.equal(claimTierAvatar('lv30', 'aether_sovereign', storage).alreadyClaimed, true);

  const claimed = getClaimedTiers(storage);
  assert.deepEqual(claimed, {
    first_try: 'bandit_raccoon',
    lv5: 'gilded_griffin',
    lv10: 'ember_phoenix',
    lv20: 'storm_kirin',
    lv25: 'millennium_anubis',
    lv30: 'trinity_hydra'
  });
  assert.equal(countUnclaimedRewardTiers({ hasTried: true, bestLevel: 30, claimedTiers: claimed }), 1);

  // Legacy golden_dragon is preserved alongside tiered claims, highest prestige first
  claimSecretAvatar('golden_dragon', storage);
  assert.deepEqual(getAllClaimedSecretAvatars(storage), [
    'trinity_hydra',
    'millennium_anubis',
    'storm_kirin',
    'ember_phoenix',
    'gilded_griffin',
    'bandit_raccoon',
    'golden_dragon'
  ]);

  // Merging cloud progress carries Lv 20/25/30 tier claims cleanly
  const merged = mergeBale0Progress(
    { level: 18, bestLevel: 17, hasTried: true, claimedTiers: { first_try: 'bandit_raccoon' } },
    { currentLevel: 31, bestLevel: 30, hasTried: true, claimedTiers: { lv20: 'abyssal_leviathan', lv25: 'pharaoh_cobra', lv30: 'singularity_kraken' } }
  );
  assert.deepEqual(merged.claimedTiers, {
    first_try: 'bandit_raccoon',
    lv20: 'abyssal_leviathan',
    lv25: 'pharaoh_cobra',
    lv30: 'singularity_kraken'
  });
});

test('selected archer name persists locally for auto-sync and auto-save', () => {
  const storage = createMemoryStorage();
  assert.equal(getSavedBale0ArcherName(storage), '');
  assert.equal(saveBale0ArcherName('  Long Ma  ', storage), 'Long Ma');
  assert.equal(getSavedBale0ArcherName(storage), 'Long Ma');
  assert.equal(saveBale0ArcherName('', storage), '');
  assert.equal(getSavedBale0ArcherName(storage), '');
});

test('buildSilhouetteSvg strips full-bleed backdrop circles while preserving creature shape', () => {
  const sample = `<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="45" fill="url(#bg)"/><circle cx="50" cy="50" r="39" fill="none" stroke="#fff"/><circle cx="46" cy="46" r="17" fill="#f59e0b"/><polygon points="36,24 46,19 56,24" fill="#fde047"/></svg>`;
  const out = buildSilhouetteSvg(sample);
  assert.equal(out.includes('r="45"'), false);
  assert.equal(out.includes('r="39"'), false);
  assert.equal(out.includes('r="17"'), true);
  assert.equal(out.includes('<polygon'), true);
});
