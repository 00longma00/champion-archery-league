// Bale 0 Secret Easter Egg:
//   1. Triggered by a subtle muted ring (◎) in the top Event Banner on index.html.
//   2. Opens directly into an Angry Birds–style pull-back archery mini-game (goal: 10 consecutive Gold 10-ring hits per level).
//   3. Clearing Level 1 unlocks the 1-of-3 secret legend avatar claim, and players can keep advancing through
//      increasingly distant levels (18m → 25m → 30m → 40m → 50m → ...) where the target moves farther away.

import { SECRET_AVATAR_IDS, isSecretAvatar } from './archer-avatars.js?v=20261220';
import {
  SECRET_AVATARS,
  getSecretAvatarFoilClass,
  getSecretAvatarPipHtml,
  injectSecretAvatarFrameStyles,
  renderAvatarBadgeHtml,
  uniqueAvatarSvg
} from './avatar-themes.js?v=20261220';

export const BALE0_CLAIMED_STORAGE_KEY = 'cal_bale0_claimed_avatar_v1';
export const BALE0_CLAIMED_TIERS_STORAGE_KEY = 'cal_bale0_claimed_tiers_v1';
export const BALE0_BEST_LEVEL_STORAGE_KEY = 'cal_bale0_best_level_v1';
export const BALE0_REQUIRED_TEN_HITS = 10;

export const BALE0_REWARD_TIERS = [
  {
    id: 'first_try',
    label: 'First Try',
    rarity: 'Initiate',
    minLevel: 0,
    options: ['bandit_raccoon', 'sherwood_fox', 'night_owl'],
    pillClass: 'bg-emerald-100 text-emerald-800 border-emerald-300',
    frameClass: 'bale0-frame-initiate'
  },
  {
    id: 'lv5',
    label: 'Level 5',
    rarity: 'Mythic',
    minLevel: 5,
    options: ['solar_lion', 'gilded_griffin', 'imperial_wolf'],
    pillClass: 'bg-amber-100 text-amber-800 border-amber-300',
    frameClass: 'bale0-frame-mythic'
  },
  {
    id: 'lv10',
    label: 'Level 10',
    rarity: 'Celestial',
    minLevel: 10,
    options: ['ember_phoenix', 'lunar_stag', 'starlight_pegasus'],
    pillClass: 'bg-rose-100 text-rose-800 border-rose-300',
    frameClass: 'bale0-frame-celestial'
  },
  {
    id: 'lv15',
    label: 'Level 15',
    rarity: 'Apex',
    minLevel: 15,
    options: ['astral_kitsune', 'cosmic_white_tiger', 'prism_wyrm'],
    pillClass: 'bg-fuchsia-100 text-fuchsia-800 border-fuchsia-300',
    frameClass: 'bale0-frame-apex'
  },
  {
    id: 'lv20',
    label: 'Level 20',
    rarity: 'Starlight Rare',
    symbol: '✦✦',
    foilCode: 'STARLIGHT',
    tcgStyle: 'starlight',
    minLevel: 20,
    options: ['abyssal_leviathan', 'storm_kirin', 'eclipse_raven'],
    pillClass: 'bale0-pill-starlight',
    frameClass: 'bale0-frame-starlight'
  },
  {
    id: 'lv25',
    label: 'Level 25',
    rarity: 'Obsidian Gold',
    symbol: '★★★',
    foilCode: 'QCR · 24K',
    tcgStyle: 'obsidian',
    minLevel: 25,
    options: ['millennium_anubis', 'pharaoh_cobra', 'relic_genbu'],
    pillClass: 'bale0-pill-obsidian',
    frameClass: 'bale0-frame-obsidian'
  },
  {
    id: 'lv30',
    label: 'Level 30',
    rarity: 'Crown Divine · Max',
    symbol: '♛',
    foilCode: 'CROWN · DIVINE',
    tcgStyle: 'divine',
    minLevel: 30,
    options: ['trinity_hydra', 'aether_sovereign', 'singularity_kraken'],
    pillClass: 'bale0-pill-divine',
    frameClass: 'bale0-frame-divine'
  }
];

export function isRewardTierUnlocked(tier, { hasTried = false, bestLevel = 0 } = {}) {
  if (!tier) return false;
  const best = Math.max(0, Math.floor(Number(bestLevel) || 0));
  if (tier.minLevel === 0) return Boolean(hasTried || best > 0);
  return best >= tier.minLevel;
}

export function getUnlockedRewardTiers({ hasTried = false, bestLevel = 0 } = {}) {
  return BALE0_REWARD_TIERS.filter((tier) => isRewardTierUnlocked(tier, { hasTried, bestLevel }));
}

export function countUnclaimedRewardTiers({ hasTried = false, bestLevel = 0, claimedTiers = {} } = {}) {
  const claimed = claimedTiers && typeof claimedTiers === 'object' ? claimedTiers : {};
  return getUnlockedRewardTiers({ hasTried, bestLevel }).filter((tier) => !claimed[tier.id]).length;
}

export function applyShotToStreak(currentStreak, isTen, required = BALE0_REQUIRED_TEN_HITS) {
  const prev = Math.max(0, Math.floor(Number(currentStreak) || 0));
  if (isTen) {
    const next = prev + 1;
    return { streak: next, cleared: next >= required, broken: false, previousStreak: prev };
  }
  return { streak: 0, cleared: false, broken: prev > 0, previousStreak: prev };
}

export function isBetterBale0Score(candidate, existing) {
  if (!candidate || (Number(candidate.level) || 0) <= 0) return false;
  if (!existing) return true;
  const cLvl = Math.floor(Number(candidate.level) || 0);
  const eLvl = Math.floor(Number(existing.level) || 0);
  if (cLvl !== eLvl) return cLvl > eLvl;
  const cArr = Math.floor(Number(candidate.arrows) || 999);
  const eArr = Math.floor(Number(existing.arrows) || 999);
  return cArr < eArr;
}

export function sortBale0Leaderboard(entries = []) {
  if (!Array.isArray(entries)) return [];
  return [...entries]
    .filter((e) => e && Math.floor(Number(e.level) || 0) > 0)
    .sort((a, b) => {
      const lvlDiff = Math.floor(Number(b.level) || 0) - Math.floor(Number(a.level) || 0);
      if (lvlDiff !== 0) return lvlDiff;
      const arrDiff = Math.floor(Number(a.arrows) || 999) - Math.floor(Number(b.arrows) || 999);
      if (arrDiff !== 0) return arrDiff;
      return String(a.updated_at || '').localeCompare(String(b.updated_at || ''));
    });
}

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

const LEVEL_DISTANCES_M = [18, 25, 30, 40, 50, 60, 70, 80, 90];

export function getLevelConfig(level = 1) {
  const lvl = Math.max(1, Math.floor(Number(level) || 1));
  const idx = lvl - 1;
  const distanceMeters = idx < LEVEL_DISTANCES_M.length
    ? LEVEL_DISTANCES_M[idx]
    : 90 + (idx - (LEVEL_DISTANCES_M.length - 1)) * 10;

  // Target moves farther right on the 600px canvas and shrinks slightly for realistic distance perspective.
  const targetX = Math.min(548, Math.round(375 + (1 - Math.pow(0.74, idx)) * 173));
  const scale = Number(Math.max(0.58, 1 - idx * 0.065).toFixed(3));
  const targetHalfH = Math.max(30, Math.round(56 * scale));
  const goldHalfH = Math.max(6.5, Number((12 * scale).toFixed(1)));
  const maxWind = Number(Math.min(0.085, 0.038 + idx * 0.007).toFixed(4));

  return {
    level: lvl,
    distanceMeters,
    targetX,
    scale,
    targetHalfH,
    goldHalfH,
    maxWind
  };
}

export function getBestLevel(storage) {
  const store = storage !== undefined ? storage : (typeof localStorage !== 'undefined' ? localStorage : null);
  if (!store) return 0;
  try {
    const n = Math.floor(Number(store.getItem(BALE0_BEST_LEVEL_STORAGE_KEY)) || 0);
    return n > 0 ? n : 0;
  } catch {
    return 0;
  }
}

export function recordClearedLevel(level, storage) {
  const lvl = Math.max(1, Math.floor(Number(level) || 1));
  const best = Math.max(getBestLevel(storage), lvl);
  const store = storage !== undefined ? storage : (typeof localStorage !== 'undefined' ? localStorage : null);
  if (store) {
    try {
      store.setItem(BALE0_BEST_LEVEL_STORAGE_KEY, String(best));
    } catch {
      // Ignore storage quota / private mode restrictions.
    }
  }
  return best;
}

export function getClaimedSecretAvatar(storage) {
  const store = storage !== undefined ? storage : (typeof localStorage !== 'undefined' ? localStorage : null);
  if (!store) return null;
  try {
    const saved = String(store.getItem(BALE0_CLAIMED_STORAGE_KEY) || '').trim();
    return isSecretAvatar(saved) ? saved : null;
  } catch {
    return null;
  }
}

// Archers can only claim ONE out of the 3 secret avatars.
export function claimSecretAvatar(avatarId, storage) {
  const cleanId = String(avatarId || '').trim();
  if (!isSecretAvatar(cleanId)) {
    return { claimed: false, avatarId: null, alreadyClaimed: false };
  }
  const existing = getClaimedSecretAvatar(storage);
  if (existing) {
    return { claimed: false, avatarId: existing, alreadyClaimed: true };
  }
  const store = storage !== undefined ? storage : (typeof localStorage !== 'undefined' ? localStorage : null);
  if (store) {
    try {
      store.setItem(BALE0_CLAIMED_STORAGE_KEY, cleanId);
    } catch {
      // Ignore storage quota / private mode restrictions.
    }
  }
  return { claimed: true, avatarId: cleanId, alreadyClaimed: false };
}

export function getClaimedTiers(storage) {
  const store = storage !== undefined ? storage : (typeof localStorage !== 'undefined' ? localStorage : null);
  const result = {};
  if (store) {
    try {
      const raw = store.getItem(BALE0_CLAIMED_TIERS_STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : null;
      if (parsed && typeof parsed === 'object') {
        for (const tier of BALE0_REWARD_TIERS) {
          const val = String(parsed[tier.id] || '').trim();
          if (val && tier.options.includes(val)) {
            result[tier.id] = val;
          }
        }
      }
    } catch {
      // Ignore malformed JSON.
    }
  }
  // Migrate legacy single claim into first_try if it's one of the First Try options.
  const legacy = getClaimedSecretAvatar(store);
  if (legacy && !result.first_try && BALE0_REWARD_TIERS[0].options.includes(legacy)) {
    result.first_try = legacy;
  }
  return result;
}

export function saveClaimedTiers(tiersMap = {}, storage) {
  const store = storage !== undefined ? storage : (typeof localStorage !== 'undefined' ? localStorage : null);
  const clean = {};
  for (const tier of BALE0_REWARD_TIERS) {
    const val = String(tiersMap[tier.id] || '').trim();
    if (val && tier.options.includes(val)) {
      clean[tier.id] = val;
    }
  }
  if (store) {
    try {
      store.setItem(BALE0_CLAIMED_TIERS_STORAGE_KEY, JSON.stringify(clean));
    } catch {
      // Ignore storage quota / private mode restrictions.
    }
  }
  return clean;
}

export function claimTierAvatar(tierId, avatarId, storage) {
  const tier = BALE0_REWARD_TIERS.find((t) => t.id === tierId);
  const cleanId = String(avatarId || '').trim();
  if (!tier || !tier.options.includes(cleanId)) {
    return { claimed: false, tierId: tier ? tier.id : null, avatarId: null, alreadyClaimed: false };
  }
  const current = getClaimedTiers(storage);
  if (current[tier.id]) {
    return { claimed: false, tierId: tier.id, avatarId: current[tier.id], alreadyClaimed: true };
  }
  const next = { ...current, [tier.id]: cleanId };
  saveClaimedTiers(next, storage);
  return { claimed: true, tierId: tier.id, avatarId: cleanId, alreadyClaimed: false };
}

export function getAllClaimedSecretAvatars(storage) {
  const store = storage !== undefined ? storage : (typeof localStorage !== 'undefined' ? localStorage : null);
  const tiers = getClaimedTiers(store);
  const ordered = [];
  // Show highest-prestige claimed badges first (Apex -> Celestial -> Mythic -> Initiate -> legacy)
  for (const tier of [...BALE0_REWARD_TIERS].reverse()) {
    const id = tiers[tier.id];
    if (id && !ordered.includes(id)) ordered.push(id);
  }
  const legacy = getClaimedSecretAvatar(store);
  if (legacy && !ordered.includes(legacy)) ordered.push(legacy);
  return ordered;
}

export const BALE0_PROGRESS_STORAGE_KEY = 'cal_bale0_progress_v1';

export function loadLocalBale0Progress(storage) {
  const store = storage !== undefined ? storage : (typeof localStorage !== 'undefined' ? localStorage : null);
  const bestLevel = getBestLevel(store);
  const claimedAvatar = getClaimedSecretAvatar(store);
  const claimedTiers = getClaimedTiers(store);
  const fallback = {
    level: Math.max(1, bestLevel > 0 ? bestLevel + 1 : 1),
    streak: 0,
    arrows: 0,
    bestLevel,
    hasTried: Boolean(bestLevel > 0 || claimedAvatar || Object.keys(claimedTiers).length > 0),
    claimedAvatar,
    claimedTiers,
    unlockedReward: Boolean(bestLevel > 0 || claimedAvatar || Object.keys(claimedTiers).length > 0)
  };
  if (!store) return fallback;
  try {
    const raw = store.getItem(BALE0_PROGRESS_STORAGE_KEY);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') return fallback;
    const level = Math.max(1, Math.floor(Number(parsed.level) || 1));
    const streak = Math.max(0, Math.min(BALE0_REQUIRED_TEN_HITS - 1, Math.floor(Number(parsed.streak) || 0)));
    const arrows = Math.max(0, Math.floor(Number(parsed.arrows) || 0));
    const mergedBest = Math.max(bestLevel, Math.floor(Number(parsed.bestLevel) || 0));
    const hasTried = Boolean(parsed.hasTried || arrows > 0 || streak > 0 || mergedBest > 0 || claimedAvatar || Object.keys(claimedTiers).length > 0);
    return {
      level,
      streak,
      arrows,
      bestLevel: mergedBest,
      hasTried,
      claimedAvatar,
      claimedTiers,
      unlockedReward: Boolean(hasTried || parsed.unlockedReward || mergedBest > 0 || claimedAvatar)
    };
  } catch {
    return fallback;
  }
}

export function saveLocalBale0Progress(progress = {}, storage) {
  const store = storage !== undefined ? storage : (typeof localStorage !== 'undefined' ? localStorage : null);
  const clean = {
    level: Math.max(1, Math.floor(Number(progress.level) || 1)),
    streak: Math.max(0, Math.min(BALE0_REQUIRED_TEN_HITS - 1, Math.floor(Number(progress.streak) || 0))),
    arrows: Math.max(0, Math.floor(Number(progress.arrows) || 0)),
    bestLevel: Math.max(getBestLevel(store), Math.floor(Number(progress.bestLevel) || 0)),
    hasTried: Boolean(progress.hasTried),
    unlockedReward: Boolean(progress.unlockedReward || progress.hasTried)
  };
  if (store) {
    try {
      store.setItem(BALE0_PROGRESS_STORAGE_KEY, JSON.stringify(clean));
    } catch {
      // Ignore storage quota / private mode restrictions.
    }
  }
  return clean;
}

export function mergeBale0Progress(local = {}, remote = null) {
  const locLevel = Math.max(1, Math.floor(Number(local?.level) || 1));
  const locStreak = Math.max(0, Math.min(BALE0_REQUIRED_TEN_HITS - 1, Math.floor(Number(local?.streak) || 0)));
  const locArrows = Math.max(0, Math.floor(Number(local?.arrows) || 0));
  const locBest = Math.max(0, Math.floor(Number(local?.bestLevel) || 0));
  const locClaimed = isSecretAvatar(local?.claimedAvatar) ? local.claimedAvatar : null;
  const locTiers = local?.claimedTiers && typeof local.claimedTiers === 'object' ? { ...local.claimedTiers } : {};
  const locHasTried = Boolean(local?.hasTried || locBest > 0 || locClaimed || Object.keys(locTiers).length > 0);

  if (!remote || typeof remote !== 'object') {
    return {
      level: locLevel,
      streak: locStreak,
      arrows: locArrows,
      bestLevel: locBest,
      hasTried: locHasTried,
      claimedAvatar: locClaimed,
      claimedTiers: locTiers,
      unlockedReward: Boolean(locHasTried || local?.unlockedReward || locBest > 0 || locClaimed),
      jumpedFromCloud: false
    };
  }

  const remLevel = Math.max(1, Math.floor(Number(remote.currentLevel) || 1));
  const remBest = Math.max(0, Math.floor(Number(remote.bestLevel) || 0));
  const remClaimed = isSecretAvatar(remote.claimedAvatar) ? remote.claimedAvatar : null;
  const remTiers = remote.claimedTiers && typeof remote.claimedTiers === 'object' ? remote.claimedTiers : {};

  const mergedTiers = {};
  for (const tier of BALE0_REWARD_TIERS) {
    const val = remTiers[tier.id] || locTiers[tier.id];
    if (val && tier.options.includes(val)) mergedTiers[tier.id] = val;
  }

  const bestLevel = Math.max(locBest, remBest);
  const claimedAvatar = remClaimed || locClaimed || null;
  const hasTried = Boolean(locHasTried || remote.hasTried || bestLevel > 0 || claimedAvatar || Object.keys(mergedTiers).length > 0);
  const jumpedFromCloud = remLevel > locLevel;

  return {
    level: jumpedFromCloud ? remLevel : locLevel,
    streak: jumpedFromCloud ? 0 : locStreak,
    arrows: jumpedFromCloud ? 0 : locArrows,
    bestLevel,
    hasTried,
    claimedAvatar,
    claimedTiers: mergedTiers,
    unlockedReward: Boolean(hasTried || local?.unlockedReward || bestLevel > 0 || claimedAvatar),
    jumpedFromCloud
  };
}

export const BALE0_ARCHER_NAME_STORAGE_KEY = 'cal_bale0_archer_name_v1';

export function getSavedBale0ArcherName(storage) {
  const store = storage !== undefined ? storage : (typeof localStorage !== 'undefined' ? localStorage : null);
  if (!store) return '';
  try {
    return String(store.getItem(BALE0_ARCHER_NAME_STORAGE_KEY) || '').trim().slice(0, 60);
  } catch {
    return '';
  }
}

export function saveBale0ArcherName(name, storage) {
  const clean = String(name || '').trim().slice(0, 60);
  const store = storage !== undefined ? storage : (typeof localStorage !== 'undefined' ? localStorage : null);
  if (store) {
    try {
      if (clean) {
        store.setItem(BALE0_ARCHER_NAME_STORAGE_KEY, clean);
      } else {
        store.removeItem(BALE0_ARCHER_NAME_STORAGE_KEY);
      }
    } catch {
      // Ignore storage quota / private mode restrictions.
    }
  }
  return clean;
}

export function buildSilhouetteSvg(svgMarkup) {
  return String(svgMarkup || '').replace(/<circle\s+cx="50"\s+cy="50"\s+r="(?:3[89]|4\d)"[^>]*\/>/g, '');
}

function ensureStyles() {
  injectSecretAvatarFrameStyles();
  if (typeof document === 'undefined' || document.getElementById('bale0-styles')) return;
  const style = document.createElement('style');
  style.id = 'bale0-styles';
  style.textContent = `
    @keyframes bale0-pop {
      0% { transform: scale(0.95); opacity: 0; }
      100% { transform: scale(1); opacity: 1; }
    }
    .bale0-pop { animation: bale0-pop 0.22s ease-out forwards; }
    .bale0-silhouette svg {
      filter: brightness(0) opacity(0.32);
      pointer-events: none;
      user-select: none;
    }
    #bale0-rotate-hint { display: none; }
    .bale0-overlay-fs { padding: 0 !important; }
    .bale0-fullscreen {
      width: 100vw !important;
      height: 100dvh !important;
      max-width: none !important;
      max-height: none !important;
      border-radius: 0 !important;
      border: 0 !important;
      display: flex !important;
      flex-direction: column !important;
      gap: 4px !important;
      overflow: hidden !important;
      padding: max(4px, env(safe-area-inset-top)) max(10px, env(safe-area-inset-right)) max(4px, env(safe-area-inset-bottom)) max(10px, env(safe-area-inset-left)) !important;
    }
    .bale0-fullscreen > * { margin-top: 0 !important; }
    .bale0-fullscreen .bale0-fs-hide { display: none !important; }
    .bale0-fullscreen #bale0-header-row { align-items: center; gap: 4px 8px; }
    .bale0-fullscreen #bale0-header-actions { flex-shrink: 1 !important; max-width: 100%; }
    .bale0-fullscreen #bale0-header-actions button { padding: 3px 8px; font-size: 11px; }
    .bale0-fullscreen #bale0-header-actions #bale0-close { width: 26px; height: 26px; padding: 0; }
    .bale0-fullscreen #bale0-hud-grid {
      display: grid;
      grid-template-columns: repeat(4, minmax(0, 1fr));
      gap: 6px;
    }
    @media (max-width: 560px) {
      .bale0-fullscreen #bale0-hud-grid {
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 4px;
      }
    }
    .bale0-fullscreen #bale0-hud-grid > div {
      padding: 2px 8px;
      border-radius: 8px;
      font-size: 11px;
    }
    .bale0-fullscreen #bale0-ten-pips > span { height: 5px; }
    .bale0-fullscreen #bale0-canvas-wrap {
      flex: 1 1 0%;
      min-height: 0;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 2px;
      container-type: size;
    }
    .bale0-fullscreen #bale0-canvas {
      width: 100%;
      height: auto;
      max-width: 100%;
      max-height: 100%;
      aspect-ratio: 600 / 310;
      width: min(100cqw, calc(100cqh * 600 / 310));
      height: min(100cqh, calc(100cqw * 310 / 600));
    }
    .bale0-fullscreen #bale0-passed-panel:not(.hidden) {
      flex: 1 1 0%;
      min-height: 0;
      overflow-y: auto;
    }
    .bale0-fullscreen #bale0-footer-row { gap: 6px; }
    .bale0-fullscreen #bale0-game-msg { font-size: 11px; min-height: 15px; }
    @media (orientation: portrait) {
      .bale0-fullscreen #bale0-rotate-hint { display: flex; }
    }
    /* TCG Chase Card Styles for Lv 20 / Lv 25 / Lv 30 Vault Cards */
    .bale0-tcg-shell {
      position: relative;
      border-radius: 16px;
      padding: 3px;
      transform-style: preserve-3d;
      transition: transform 0.16s ease-out, box-shadow 0.2s ease;
      will-change: transform;
      display: block;
      width: 100%;
    }
    .bale0-tcg-shell-starlight {
      background: linear-gradient(135deg, #e2e8f0, #ffffff, #7dd3fc, #818cf8, #f0abfc, #bae6fd);
      background: conic-gradient(from var(--bale0-angle), #e2e8f0, #ffffff, #7dd3fc, #818cf8, #f0abfc, #bae6fd, #ffffff, #e2e8f0);
      animation: bale0-spin-angle 5s linear infinite;
      box-shadow: 0 8px 20px -8px rgba(56, 189, 248, 0.45);
    }
    .bale0-tcg-shell-obsidian {
      background: linear-gradient(135deg, #fde047, #92400e, #09090b, #f59e0b, #fef08a, #78350f, #09090b, #facc15);
      background-size: 260% 260%;
      animation: bale0-foil 4.2s ease infinite;
      box-shadow: 0 10px 22px -8px rgba(245, 158, 11, 0.5);
    }
    .bale0-tcg-shell-divine {
      background: linear-gradient(135deg, #fef08a, #ffffff, #38bdf8, #c084fc, #f472b6, #facc15);
      background: conic-gradient(from var(--bale0-angle), #fef08a, #ffffff, #38bdf8, #c084fc, #f472b6, #facc15, #f59e0b, #ffffff, #fef08a);
      animation: bale0-spin-angle 3s linear infinite;
      box-shadow: 0 12px 26px -8px rgba(250, 204, 21, 0.58), 0 0 18px rgba(168, 85, 247, 0.3);
    }
    .bale0-tcg-body {
      position: relative;
      border-radius: 13px;
      overflow: hidden;
      height: 100%;
      display: flex;
      flex-direction: column;
      text-align: left;
    }
    .bale0-tcg-body-starlight {
      background: linear-gradient(160deg, #0f172a 0%, #1e1b4b 48%, #0c2340 100%);
      color: #f8fafc;
    }
    .bale0-tcg-body-starlight::before {
      content: '';
      position: absolute;
      inset: 0;
      background-image:
        repeating-linear-gradient(45deg, rgba(224, 242, 254, 0.1) 0 1px, transparent 1px 7px),
        repeating-linear-gradient(-45deg, rgba(165, 180, 252, 0.1) 0 1px, transparent 1px 7px),
        radial-gradient(circle at 20% 12%, rgba(125, 211, 252, 0.2), transparent 45%),
        radial-gradient(circle at 85% 88%, rgba(232, 121, 249, 0.16), transparent 45%);
      pointer-events: none;
      z-index: 1;
    }
    .bale0-tcg-body-obsidian {
      background: radial-gradient(circle at 50% 24%, #261a08 0%, #0d0c0b 55%, #050506 100%);
      color: #fef3c7;
    }
    .bale0-tcg-body-obsidian::before {
      content: '';
      position: absolute;
      inset: 4px;
      border-radius: 9px;
      border: 1px solid rgba(250, 204, 21, 0.42);
      background-image: repeating-linear-gradient(135deg, rgba(250, 204, 21, 0.045) 0 1px, transparent 1px 9px);
      pointer-events: none;
      z-index: 1;
    }
    .bale0-tcg-body-divine {
      background: radial-gradient(circle at 50% 22%, #3b1764 0%, #17153b 48%, #070b18 100%);
      color: #ffffff;
    }
    .bale0-tcg-body-divine::before {
      content: '';
      position: absolute;
      inset: 0;
      background-image:
        repeating-radial-gradient(circle at 50% 38%, rgba(254, 240, 138, 0.085) 0 1px, transparent 1px 5px),
        linear-gradient(135deg, rgba(56, 189, 248, 0.14), transparent 40%, rgba(244, 114, 182, 0.14) 75%, rgba(250, 204, 21, 0.18));
      pointer-events: none;
      z-index: 1;
    }
    .bale0-tcg-sweep {
      position: absolute;
      inset: -30%;
      pointer-events: none;
      z-index: 2;
      animation: bale0-sheen-sweep 4.4s ease-in-out infinite;
    }
    .bale0-tcg-sweep-starlight {
      background: linear-gradient(112deg, transparent 36%, rgba(255,255,255,0.36) 47%, rgba(125,211,252,0.3) 51%, rgba(232,121,249,0.2) 55%, transparent 65%);
    }
    .bale0-tcg-sweep-obsidian {
      background: linear-gradient(112deg, transparent 36%, rgba(254,240,138,0.34) 48%, rgba(245,158,11,0.22) 53%, transparent 64%);
    }
    .bale0-tcg-sweep-divine {
      background: linear-gradient(112deg, transparent 32%, rgba(255,255,255,0.4) 44%, rgba(250,204,21,0.34) 49%, rgba(56,189,248,0.26) 54%, rgba(244,114,182,0.22) 59%, transparent 68%);
    }
    .bale0-tcg-glare {
      position: absolute;
      inset: 0;
      border-radius: inherit;
      pointer-events: none;
      opacity: 0;
      transition: opacity 0.18s ease;
      mix-blend-mode: color-dodge;
      z-index: 3;
    }
    .bale0-tcg-shell:not([disabled]):hover .bale0-tcg-glare { opacity: 0.9; }
    .bale0-foil-text-starlight {
      background: linear-gradient(90deg, #e2e8f0, #ffffff, #bae6fd, #f0abfc, #ffffff);
      background-size: 200% auto;
      -webkit-background-clip: text;
      color: transparent;
      animation: bale0-foil 3.6s linear infinite;
    }
    .bale0-foil-text-obsidian {
      background: linear-gradient(90deg, #f59e0b, #fef08a, #fbbf24, #ffffff, #f59e0b);
      background-size: 200% auto;
      -webkit-background-clip: text;
      color: transparent;
      animation: bale0-foil 3.8s linear infinite;
    }
    .bale0-foil-text-divine {
      background: linear-gradient(90deg, #fef08a, #ffffff, #7dd3fc, #f472b6, #fde047, #ffffff);
      background-size: 220% auto;
      -webkit-background-clip: text;
      color: transparent;
      animation: bale0-foil 2.8s linear infinite;
    }
    .bale0-crown-ribbon {
      position: absolute;
      top: -9px;
      left: 50%;
      transform: translateX(-50%);
      padding: 0 7px;
      height: 18px;
      border-radius: 9999px;
      background: linear-gradient(90deg, #fcd34d, #fef9c3, #f59e0b);
      border: 1px solid rgba(146, 64, 14, 0.75);
      color: #451a03;
      font-size: 9px;
      font-weight: 900;
      display: flex;
      align-items: center;
      gap: 3px;
      box-shadow: 0 2px 8px rgba(250, 204, 21, 0.75);
      z-index: 15;
      pointer-events: none;
      animation: bale0-crown-bob 2.2s ease-in-out infinite;
    }
    @keyframes bale0-reveal-flip {
      0% { transform: perspective(900px) rotateY(180deg) scale(0.55); opacity: 0; filter: brightness(2.5); }
      55% { transform: perspective(900px) rotateY(-8deg) scale(1.04); opacity: 1; filter: brightness(1.3); }
      100% { transform: perspective(900px) rotateY(0deg) scale(1); opacity: 1; filter: brightness(1); }
    }
    @keyframes bale0-reveal-rays {
      0% { transform: rotate(0deg) scale(0.95); opacity: 0.45; }
      50% { transform: rotate(180deg) scale(1.08); opacity: 0.85; }
      100% { transform: rotate(360deg) scale(0.95); opacity: 0.45; }
    }
    .bale0-reveal-card { animation: bale0-reveal-flip 0.68s cubic-bezier(0.22, 1, 0.36, 1) forwards; }
    .bale0-reveal-rays { animation: bale0-reveal-rays 10s linear infinite; }
    .bale0-tcg-art-bg { background-color: #020617 !important; }
    .bale0-tcg-txt-white { color: #ffffff !important; }
    .bale0-tcg-txt-muted { color: rgba(226, 232, 240, 0.88) !important; }
    .bale0-tcg-txt-dim { color: rgba(255, 255, 255, 0.74) !important; }
    .bale0-tcg-txt-gold { color: #fde047 !important; }
    .bale0-tcg-txt-sky { color: #7dd3fc !important; }
    .bale0-tcg-txt-fuchsia { color: #f5d0fe !important; }
    .bale0-tcg-txt-emerald { color: #6ee7b7 !important; }
    .bale0-tcg-wm-gold { color: rgba(252, 211, 77, 0.14) !important; }
    .bale0-reveal-backdrop { background-color: rgba(2, 6, 23, 0.84) !important; }
    .bale0-reveal-box {
      background-color: #0f172a !important;
      border: 1px solid rgba(250, 204, 21, 0.5) !important;
      color: #f8fafc !important;
    }
    .bale0-reveal-close {
      background-color: #1e293b !important;
      color: #f1f5f9 !important;
    }
    .bale0-reveal-close:hover { background-color: #334155 !important; }
  `;
  document.head.appendChild(style);
}

export function initBale0EasterEgg({
  triggerEl,
  onClaimAvatar,
  fetchLeaderboard,
  submitScore,
  fetchProgress,
  saveProgress,
  getDefaultAuthor,
  getArcherNames,
  getAvatarForAuthor
} = {}) {
  if (typeof document === 'undefined' || !triggerEl) return null;
  ensureStyles();

  let overlay = null;
  let currentView = 'game'; // 'game' | 'claim'
  let currentLevel = 1;
  let activeArcherName = '';
  let activeBestLevel = getBestLevel();
  let activeClaimedTiers = getClaimedTiers();
  let activeHasTried = Boolean(getClaimedSecretAvatar() || activeBestLevel > 0 || Object.keys(activeClaimedTiers).length > 0);
  let hasUnlockedReward = activeHasTried;
  const selectedTierChoices = {};
  let claimFeedbackMsg = '';
  let pendingReveal = null; // { tierId, avatarId }
  let isFullscreen = false;
  let nativeFullscreenActive = false;
  let rafId = null;

  function resolvePlayerName() {
    if (activeArcherName) return activeArcherName;
    const rsvpName = typeof getDefaultAuthor === 'function' ? String(getDefaultAuthor() || '').trim() : '';
    if (rsvpName) return rsvpName;
    return getSavedBale0ArcherName();
  }

  function syncCloudMilestone(levelForCloud, explicitName = '') {
    if (typeof saveProgress !== 'function') return;
    const name = String(explicitName || resolvePlayerName() || '').trim();
    if (!name) return;
    const best = Math.max(activeBestLevel, getBestLevel());
    const fallbackClaimed = getClaimedSecretAvatar()
      || activeClaimedTiers.lv30
      || activeClaimedTiers.lv25
      || activeClaimedTiers.lv20
      || activeClaimedTiers.lv15
      || activeClaimedTiers.lv10
      || activeClaimedTiers.lv5
      || activeClaimedTiers.first_try
      || null;
    saveProgress({
      name,
      currentLevel: Math.max(1, Math.floor(Number(levelForCloud) || currentLevel)),
      bestLevel: best,
      hasTried: Boolean(activeHasTried || best > 0 || Object.keys(activeClaimedTiers).length > 0),
      claimedAvatar: fallbackClaimed,
      claimedTiers: activeClaimedTiers
    }).catch(() => {
      // Non-fatal background sync failure; localStorage already holds progress.
    });
  }

  function syncFullscreenUi() {
    if (!overlay) return;
    overlay.classList.toggle('bale0-overlay-fs', isFullscreen);
    const card = overlay.querySelector('#bale0-card');
    if (card) card.classList.toggle('bale0-fullscreen', isFullscreen);
    const fsBtn = overlay.querySelector('#bale0-fs-btn');
    if (fsBtn) {
      fsBtn.textContent = isFullscreen ? '⤢ Exit Full' : '⛶ Full Screen';
      fsBtn.setAttribute('aria-pressed', String(isFullscreen));
      fsBtn.className = isFullscreen
        ? 'text-xs font-extrabold px-2.5 py-1.5 rounded-lg border border-sky-700 bg-sky-600 hover:bg-sky-700 text-white shadow-sm cursor-pointer transition'
        : 'text-xs font-bold px-2.5 py-1.5 rounded-lg border border-sky-300 bg-sky-50 hover:bg-sky-100 text-sky-800 cursor-pointer transition';
    }
  }

  function enterFullscreen() {
    isFullscreen = true;
    syncFullscreenUi();
    if (!overlay) return;
    const reqFs = overlay.requestFullscreen || overlay.webkitRequestFullscreen;
    if (typeof reqFs === 'function') {
      try {
        const res = reqFs.call(overlay);
        if (res && typeof res.then === 'function') {
          res.then(() => {
            nativeFullscreenActive = true;
            try {
              if (typeof screen !== 'undefined' && screen.orientation && typeof screen.orientation.lock === 'function') {
                screen.orientation.lock('landscape').catch(() => {});
              }
            } catch {
              // Orientation lock is optional and unsupported on desktop/iOS.
            }
          }).catch(() => {
            // Native fullscreen blocked (e.g. iOS Safari); CSS full-viewport mode still applies cleanly.
          });
        } else {
          nativeFullscreenActive = true;
        }
      } catch {
        // Fallback to CSS full-viewport mode.
      }
    }
  }

  function exitFullscreen({ releaseNative = true } = {}) {
    isFullscreen = false;
    nativeFullscreenActive = false;
    syncFullscreenUi();
    try {
      if (typeof screen !== 'undefined' && screen.orientation && typeof screen.orientation.unlock === 'function') {
        screen.orientation.unlock();
      }
    } catch {
      // Ignore orientation unlock errors.
    }
    if (releaseNative && typeof document !== 'undefined') {
      const fsEl = document.fullscreenElement || document.webkitFullscreenElement;
      if (fsEl && (!overlay || fsEl === overlay)) {
        const exitFn = document.exitFullscreen || document.webkitExitFullscreen;
        if (typeof exitFn === 'function') {
          try {
            const p = exitFn.call(document);
            if (p && typeof p.catch === 'function') p.catch(() => {});
          } catch {
            // Ignore exitFullscreen errors.
          }
        }
      }
    }
  }

  function toggleFullscreen() {
    if (isFullscreen) {
      exitFullscreen();
    } else {
      enterFullscreen();
    }
  }

  function handleFullscreenChange() {
    if (!overlay || !nativeFullscreenActive) return;
    const fsEl = document.fullscreenElement || document.webkitFullscreenElement;
    if (!fsEl) {
      exitFullscreen({ releaseNative: false });
    }
  }

  document.addEventListener('fullscreenchange', handleFullscreenChange);
  document.addEventListener('webkitfullscreenchange', handleFullscreenChange);

  function closeModal() {
    exitFullscreen();
    if (rafId) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
    if (overlay) {
      overlay.remove();
      overlay = null;
    }
  }

  function handleKeyDown(e) {
    if (!overlay) return;
    if (e.key === 'Escape') {
      if (isFullscreen) {
        exitFullscreen();
        return;
      }
      closeModal();
    }
  }

  document.addEventListener('keydown', handleKeyDown);

  async function pullCloudProgressForArcher(name, { resetOnSwitch = false } = {}) {
    const clean = String(name || '').trim();
    if (!clean || typeof fetchProgress !== 'function') return null;
    try {
      const remote = await fetchProgress(clean);
      if (!overlay) return null;
      if (!remote) {
        if (resetOnSwitch) {
          activeBestLevel = 0;
          activeHasTried = false;
          activeClaimedTiers = {};
          hasUnlockedReward = false;
          saveClaimedTiers({});
          saveLocalBale0Progress({ level: 1, streak: 0, arrows: 0, bestLevel: 0, hasTried: false, unlockedReward: false });
          if (currentView === 'game') {
            if (rafId) { cancelAnimationFrame(rafId); rafId = null; }
            renderGameView(1, { initialStreak: 0, initialArrows: 0, syncBanner: `Ready as ${clean} — starting at Lv 1 (18m)` });
          } else if (currentView === 'claim') {
            renderClaimView(currentLevel);
          }
        }
        return null;
      }

      const baseLocal = resetOnSwitch
        ? { level: 1, streak: 0, arrows: 0, bestLevel: 0, hasTried: false, claimedAvatar: null, claimedTiers: {}, unlockedReward: false }
        : loadLocalBale0Progress();
      const merged = mergeBale0Progress(baseLocal, remote);
      activeBestLevel = merged.bestLevel;
      activeHasTried = merged.hasTried;
      activeClaimedTiers = merged.claimedTiers || {};
      if (merged.bestLevel > getBestLevel()) {
        recordClearedLevel(merged.bestLevel);
      }
      if (merged.claimedAvatar && !getClaimedSecretAvatar()) {
        claimSecretAvatar(merged.claimedAvatar);
      }
      saveClaimedTiers(activeClaimedTiers);
      hasUnlockedReward = merged.unlockedReward;
      saveLocalBale0Progress({
        level: merged.level,
        streak: merged.streak,
        arrows: merged.arrows,
        bestLevel: merged.bestLevel,
        hasTried: merged.hasTried,
        unlockedReward: merged.unlockedReward
      });
      const rewardsChanged = merged.hasTried !== baseLocal.hasTried
        || Object.keys(activeClaimedTiers).length !== Object.keys(baseLocal.claimedTiers || {}).length;
      if (currentView === 'game' && (resetOnSwitch || merged.jumpedFromCloud || merged.bestLevel > baseLocal.bestLevel || rewardsChanged)) {
        if (rafId) { cancelAnimationFrame(rafId); rafId = null; }
        const cfg = getLevelConfig(merged.level);
        const unclaimedCount = countUnclaimedRewardTiers({
          hasTried: activeHasTried,
          bestLevel: activeBestLevel,
          claimedTiers: activeClaimedTiers
        });
        const rewardNote = unclaimedCount > 0 ? ` · 🎁 ${unclaimedCount} unclaimed reward${unclaimedCount > 1 ? 's' : ''}!` : '';
        renderGameView(merged.level, {
          initialStreak: merged.streak,
          initialArrows: merged.arrows,
          syncBanner: merged.bestLevel > 0
            ? `✓ Synced ${clean}: Cleared up to Lv ${merged.bestLevel} — ready for Lv ${cfg.level} (${cfg.distanceMeters}m)${rewardNote}`
            : `✓ Synced ${clean}${rewardNote}`
        });
      } else if (currentView === 'claim') {
        renderClaimView(currentLevel);
      }
      return merged;
    } catch {
      return null;
    }
  }

  function openModal() {
    if (overlay) closeModal();
    currentView = 'game';
    claimFeedbackMsg = '';

    activeArcherName = resolvePlayerName();
    if (activeArcherName) saveBale0ArcherName(activeArcherName);

    const localProg = loadLocalBale0Progress();
    currentLevel = localProg.level;
    activeBestLevel = localProg.bestLevel;
    activeHasTried = localProg.hasTried;
    activeClaimedTiers = localProg.claimedTiers || getClaimedTiers();
    hasUnlockedReward = localProg.unlockedReward;

    overlay = document.createElement('div');
    overlay.id = 'bale0-modal-overlay';
    overlay.className = 'fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-4 bg-slate-950/75 backdrop-blur-sm';
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) closeModal();
    });

    document.body.appendChild(overlay);
    renderGameView(localProg.level, { initialStreak: localProg.streak, initialArrows: localProg.arrows });

    if (activeArcherName) {
      pullCloudProgressForArcher(activeArcherName, { resetOnSwitch: false });
    }
  }

  // =========================================================================
  // VIEW 1: ANGRY BIRDS–STYLE PULL-BACK ARCHERY MINI-GAME WITH LEVELS
  // Goal: Land 10 consecutive Gold 10-Rings per level; each level is farther!
  // =========================================================================
  function renderGameView(startLevel = currentLevel, { initialStreak = 0, initialArrows = 0, syncBanner = '' } = {}) {
    currentView = 'game';
    currentLevel = Math.max(1, Math.floor(Number(startLevel) || 1));
    if (!overlay) return;

    const bestLvl = Math.max(activeBestLevel, getBestLevel());
    const rosterNames = typeof getArcherNames === 'function'
      ? Array.from(new Set((getArcherNames() || []).map((n) => String(n || '').trim()).filter(Boolean))).sort((a, b) => a.localeCompare(b))
      : [];
    const currentPlayerName = resolvePlayerName();
    const isInRoster = Boolean(currentPlayerName && rosterNames.some((n) => n.toLowerCase() === currentPlayerName.toLowerCase()));
    const matchedRosterName = isInRoster
      ? rosterNames.find((n) => n.toLowerCase() === currentPlayerName.toLowerCase())
      : '';
    const isGuestMode = Boolean(currentPlayerName && !isInRoster);

    const archerOptionsHtml = [
      `<option value="">— Select your name —</option>`,
      ...rosterNames.map((n) => `<option value="${escapeHtml(n)}"${n === matchedRosterName ? ' selected' : ''}>${escapeHtml(n)}</option>`),
      `<option value="__guest__"${isGuestMode ? ' selected' : ''}>+ Other / Guest...</option>`
    ].join('');

    overlay.innerHTML = `
      <div id="bale0-card" class="bale0-pop relative w-full max-w-2xl max-h-[92vh] overflow-y-auto rounded-2xl bg-white border border-slate-200 shadow-2xl p-4 sm:p-5 space-y-3">
        <div id="bale0-header-row" class="flex flex-wrap items-start justify-between gap-2">
          <div>
            <div class="flex items-center gap-2 flex-wrap">
              <span class="text-[11px] font-extrabold uppercase tracking-wider text-emerald-600">🎯 Bale 0 · Secret Range</span>
              <span id="bale0-best-badge" class="${bestLvl > 0 ? '' : 'hidden '}text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 border border-amber-300">Best: Lv ${bestLvl}</span>
            </div>
            <h2 class="bale0-fs-hide text-base font-black text-slate-900">Pull-Back Archery Challenge</h2>
            <p class="bale0-fs-hide text-xs text-slate-500">Drag back from the bow and release! Hit <strong>${BALE0_REQUIRED_TEN_HITS} consecutive Gold 10-Rings</strong> to clear each level.</p>
          </div>
          <div id="bale0-header-actions" class="flex items-center gap-1.5 shrink-0 flex-wrap justify-end">
            <button type="button" id="bale0-rewards-btn"
              class="text-xs font-extrabold px-2.5 py-1.5 rounded-lg border border-amber-300 bg-amber-50 hover:bg-amber-100 text-amber-800 cursor-pointer transition">
              🎁 Rewards
            </button>
            <button type="button" id="bale0-lb-toggle-btn"
              class="text-xs font-bold px-2.5 py-1.5 rounded-lg border border-amber-300 bg-amber-50 hover:bg-amber-100 text-amber-800 cursor-pointer transition">
              🏆 Top Scores
            </button>
            <button type="button" id="bale0-reset-btn"
              class="text-xs font-bold px-2.5 py-1.5 rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-700 cursor-pointer">
              ↻ Reset Shot
            </button>
            <button type="button" id="bale0-fs-btn" aria-pressed="false"
              class="text-xs font-bold px-2.5 py-1.5 rounded-lg border border-sky-300 bg-sky-50 hover:bg-sky-100 text-sky-800 cursor-pointer transition">
              ⛶ Full Screen
            </button>
            <button type="button" id="bale0-close" aria-label="Close"
              class="w-8 h-8 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 flex items-center justify-center text-sm font-bold cursor-pointer">
              ✕
            </button>
          </div>
        </div>

        <!-- Archer Profile Selector (auto-syncs progress & auto-saves scores) -->
        <div id="bale0-archer-bar" class="bale0-fs-hide rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 space-y-1.5">
          <div class="flex flex-wrap items-center gap-2">
            <label for="bale0-archer-select" class="text-[11px] font-bold text-slate-500 uppercase tracking-wider shrink-0">Archer</label>
            <select id="bale0-archer-select"
              class="flex-1 min-w-[150px] px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white text-xs font-bold text-slate-900 focus:outline-none focus:border-amber-500 cursor-pointer">
              ${archerOptionsHtml}
            </select>
            <div id="bale0-guest-wrap" class="${isGuestMode ? 'flex' : 'hidden'} items-center gap-1.5 flex-1 min-w-[150px]">
              <input id="bale0-guest-input" type="text" maxlength="60" value="${isGuestMode ? escapeHtml(currentPlayerName) : ''}" placeholder="Enter your name"
                class="flex-1 min-w-[100px] px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white text-xs font-bold text-slate-900 focus:outline-none focus:border-amber-500" />
              <button type="button" id="bale0-guest-apply"
                class="px-2.5 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-extrabold cursor-pointer shrink-0">
                Set
              </button>
            </div>
          </div>
          <div id="bale0-sync-banner" class="${syncBanner ? '' : 'hidden '}text-[11px] font-semibold text-emerald-700">${escapeHtml(syncBanner)}</div>
        </div>

        <!-- Unlocked Level Selector Grid (no horizontal scrollbar) -->
        <div id="bale0-level-strip" class="bale0-fs-hide grid grid-cols-2 sm:grid-cols-4 gap-1.5"></div>

        <div id="bale0-hud-grid" class="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
          <div class="flex items-center justify-between px-3 py-2 rounded-xl bg-slate-50 border border-slate-200">
            <span class="text-slate-500 font-semibold">Level</span>
            <span id="bale0-level-readout" class="font-mono font-extrabold text-amber-600">Lv 1 · 18m</span>
          </div>
          <div class="flex items-center justify-between px-3 py-2 rounded-xl bg-slate-50 border border-slate-200">
            <span class="text-slate-500 font-semibold">Streak</span>
            <span id="bale0-streak-readout" class="font-mono font-extrabold text-amber-600">0 / ${BALE0_REQUIRED_TEN_HITS}</span>
          </div>
          <div class="flex items-center justify-between px-3 py-2 rounded-xl bg-slate-50 border border-slate-200">
            <span class="text-slate-500 font-semibold">Wind</span>
            <span id="bale0-wind-readout" class="font-mono font-extrabold text-sky-600">→ 2.0 mph</span>
          </div>
          <div class="flex items-center justify-between px-3 py-2 rounded-xl bg-slate-50 border border-slate-200">
            <span class="text-slate-500 font-semibold">Arrows</span>
            <span id="bale0-arrows-readout" class="font-mono font-extrabold text-slate-900">0</span>
          </div>
        </div>

        <div id="bale0-ten-pips" class="grid grid-cols-10 gap-1" aria-label="Consecutive 10-ring streak">
          ${Array.from({ length: BALE0_REQUIRED_TEN_HITS }, () => `<span class="h-2 rounded-full bg-slate-200 border border-slate-300 transition-colors"></span>`).join('')}
        </div>

        <div id="bale0-rotate-hint" class="items-center justify-center gap-1.5 rounded-xl bg-sky-50 border border-sky-200 px-3 py-1.5 text-[11px] font-bold text-sky-800">
          ↻ Rotate your phone to landscape for the widest view!
        </div>

        <div id="bale0-canvas-wrap" class="rounded-2xl border border-slate-200 bg-slate-50 p-1.5 overflow-hidden">
          <canvas id="bale0-canvas" width="600" height="310" class="w-full h-auto block rounded-xl cursor-grab active:cursor-grabbing touch-none"></canvas>
        </div>

        <div id="bale0-passed-panel" class="hidden rounded-2xl border border-emerald-200 bg-slate-50 p-4 space-y-3">
          <div id="bale0-cleared-banner" class="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-200">
            <div>
              <div id="bale0-passed-title" class="text-xs font-extrabold uppercase tracking-wider text-emerald-600">🎉 Level 1 (18m) Cleared!</div>
              <div id="bale0-passed-sub" class="text-xs text-slate-500">10 consecutive Gold 10-rings</div>
            </div>
            <div class="flex items-center gap-2">
              <button type="button" id="bale0-claim-btn"
                class="px-3 py-1.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-extrabold shadow-sm cursor-pointer transition">
                🎁 Rewards Vault
              </button>
              <button type="button" id="bale0-next-level-btn"
                class="px-3.5 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-extrabold shadow-sm cursor-pointer transition">
                Next Level →
              </button>
            </div>
          </div>

          <div class="space-y-2">
            <div class="flex items-center justify-between gap-2">
              <span class="text-xs font-extrabold uppercase tracking-wider text-amber-600">🏆 Bale 0 Top Scores</span>
              <button type="button" id="bale0-lb-back-btn"
                class="hidden text-xs font-bold px-2.5 py-1 rounded-lg border border-slate-300 bg-white hover:bg-slate-100 text-slate-700 cursor-pointer">
                ← Back to Range
              </button>
            </div>

            <form id="bale0-lb-form" class="hidden flex flex-wrap items-center gap-1.5">
              <input id="bale0-lb-name" type="text" maxlength="60" placeholder="Enter your name to save score"
                class="flex-1 min-w-[140px] px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white text-xs font-semibold text-slate-900 focus:outline-none focus:border-amber-500" />
              <button type="submit" id="bale0-lb-submit"
                class="px-3 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-extrabold cursor-pointer shrink-0 transition">
                Save Score
              </button>
            </form>
            <div id="bale0-lb-feedback" class="hidden text-[11px] font-bold"></div>

            <div id="bale0-lb-list" class="rounded-xl border border-slate-200 bg-white divide-y divide-slate-100 max-h-56 overflow-y-auto">
              <p class="text-xs text-slate-400 text-center py-3">Loading top scores...</p>
            </div>
          </div>
        </div>

        <div id="bale0-footer-row" class="flex flex-wrap items-center justify-between gap-2">
          <div id="bale0-game-msg" class="text-xs font-semibold text-slate-500 min-h-[20px]">
            Grab the bow on the left, pull back to aim, and release!
          </div>
          <button type="button" id="bale0-claim-inline-btn"
            class="${hasUnlockedReward ? '' : 'hidden '}px-3 py-1.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-extrabold shadow-sm cursor-pointer transition ml-auto">
            🎁 Rewards Vault
          </button>
        </div>
      </div>
    `;

    overlay.querySelector('#bale0-close').addEventListener('click', closeModal);
    const fsBtn = overlay.querySelector('#bale0-fs-btn');
    if (fsBtn) fsBtn.addEventListener('click', toggleFullscreen);
    syncFullscreenUi();
    const rewardsBtn = overlay.querySelector('#bale0-rewards-btn');
    const lbToggleBtn = overlay.querySelector('#bale0-lb-toggle-btn');
    const clearedBanner = overlay.querySelector('#bale0-cleared-banner');
    const lbBackBtn = overlay.querySelector('#bale0-lb-back-btn');
    const archerSelect = overlay.querySelector('#bale0-archer-select');
    const guestWrap = overlay.querySelector('#bale0-guest-wrap');
    const guestInput = overlay.querySelector('#bale0-guest-input');
    const guestApplyBtn = overlay.querySelector('#bale0-guest-apply');
    const syncBannerEl = overlay.querySelector('#bale0-sync-banner');
    const levelStripEl = overlay.querySelector('#bale0-level-strip');

    const canvasWrap = overlay.querySelector('#bale0-canvas-wrap');
    const passedPanel = overlay.querySelector('#bale0-passed-panel');
    const passedTitle = overlay.querySelector('#bale0-passed-title');
    const passedSub = overlay.querySelector('#bale0-passed-sub');
    const footerRow = overlay.querySelector('#bale0-footer-row');
    const lbForm = overlay.querySelector('#bale0-lb-form');
    const lbNameInput = overlay.querySelector('#bale0-lb-name');
    const lbSubmitBtn = overlay.querySelector('#bale0-lb-submit');
    const lbFeedback = overlay.querySelector('#bale0-lb-feedback');
    const lbList = overlay.querySelector('#bale0-lb-list');

    const canvas = overlay.querySelector('#bale0-canvas');
    const ctx = canvas.getContext('2d');
    const levelReadout = overlay.querySelector('#bale0-level-readout');
    const streakReadout = overlay.querySelector('#bale0-streak-readout');
    const bestBadge = overlay.querySelector('#bale0-best-badge');
    const windReadout = overlay.querySelector('#bale0-wind-readout');
    const arrowsReadout = overlay.querySelector('#bale0-arrows-readout');
    const tenPips = overlay.querySelector('#bale0-ten-pips');
    const msgEl = overlay.querySelector('#bale0-game-msg');
    const claimBtn = overlay.querySelector('#bale0-claim-btn');
    const claimInlineBtn = overlay.querySelector('#bale0-claim-inline-btn');
    const nextLevelBtn = overlay.querySelector('#bale0-next-level-btn');

    function syncRewardsUi() {
      const unclaimed = countUnclaimedRewardTiers({
        hasTried: activeHasTried,
        bestLevel: Math.max(activeBestLevel, getBestLevel()),
        claimedTiers: activeClaimedTiers
      });
      if (rewardsBtn) {
        if (unclaimed > 0) {
          rewardsBtn.textContent = `🎁 Rewards (${unclaimed})`;
          rewardsBtn.className = 'text-xs font-extrabold px-2.5 py-1.5 rounded-lg border border-amber-500 bg-amber-400 hover:bg-amber-300 text-slate-950 shadow-sm ring-1 ring-amber-300 cursor-pointer transition';
        } else {
          rewardsBtn.textContent = '🎁 Rewards';
          rewardsBtn.className = 'text-xs font-bold px-2.5 py-1.5 rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-700 cursor-pointer transition';
        }
      }
      const btnText = unclaimed > 0 ? `🎁 Claim Rewards (${unclaimed})` : '🎁 Rewards Vault';
      if (claimBtn) claimBtn.textContent = btnText;
      if (claimInlineBtn) {
        claimInlineBtn.textContent = btnText;
        if (activeHasTried || hasUnlockedReward || unclaimed > 0) {
          claimInlineBtn.classList.remove('hidden');
        }
      }
    }
    syncRewardsUi();

    let browsingLeaderboard = false;

    function setLeaderboardPeek(show) {
      browsingLeaderboard = Boolean(show);
      if (browsingLeaderboard) {
        canvasWrap.classList.add('hidden');
        footerRow.classList.add('hidden');
        clearedBanner.classList.add('hidden');
        lbForm.classList.add('hidden');
        lbFeedback.classList.add('hidden');
        lbBackBtn.classList.remove('hidden');
        passedPanel.classList.remove('hidden');
        lbToggleBtn.textContent = '🎯 Play';
        loadLeaderboard();
      } else {
        passedPanel.classList.add('hidden');
        lbBackBtn.classList.add('hidden');
        canvasWrap.classList.remove('hidden');
        footerRow.classList.remove('hidden');
        lbToggleBtn.textContent = '🏆 Top Scores';
      }
    }

    lbToggleBtn.addEventListener('click', () => {
      if (levelCleared) {
        // Already showing post-level leaderboard; let button return to next level or toggle back
        setLeaderboardPeek(false);
        return;
      }
      setLeaderboardPeek(!browsingLeaderboard);
    });
    lbBackBtn.addEventListener('click', () => setLeaderboardPeek(false));

    if (currentPlayerName) {
      lbNameInput.value = currentPlayerName;
    }

    function applySelectedArcher(name) {
      const clean = String(name || '').trim().slice(0, 60);
      activeArcherName = clean;
      saveBale0ArcherName(clean);
      lbNameInput.value = clean;
      if (clean) {
        syncBannerEl.textContent = `Loading progress for ${clean}...`;
        syncBannerEl.classList.remove('hidden');
        pullCloudProgressForArcher(clean, { resetOnSwitch: true });
      } else {
        syncBannerEl.classList.add('hidden');
      }
    }

    archerSelect.addEventListener('change', () => {
      const val = archerSelect.value;
      if (val === '__guest__') {
        guestWrap.classList.remove('hidden');
        guestWrap.classList.add('flex');
        guestInput.focus();
      } else {
        guestWrap.classList.add('hidden');
        guestWrap.classList.remove('flex');
        applySelectedArcher(val);
      }
    });

    guestApplyBtn.addEventListener('click', () => {
      const customName = guestInput.value.trim();
      if (customName) applySelectedArcher(customName);
    });
    guestInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        const customName = guestInput.value.trim();
        if (customName) applySelectedArcher(customName);
      }
    });

    function renderLevelStrip() {
      const best = Math.max(activeBestLevel, getBestLevel());
      const maxUnlocked = best + 1;
      const count = Math.max(4, maxUnlocked + 1);
      levelStripEl.innerHTML = Array.from({ length: count }, (_, idx) => {
        const lvl = idx + 1;
        const cfg = getLevelConfig(lvl);
        const cleared = lvl <= best;
        const locked = lvl > maxUnlocked;
        const isCurrent = lvl === currentLevel;
        if (locked) {
          return `<span class="flex items-center justify-center gap-1 px-2.5 py-1.5 rounded-xl border border-slate-200 bg-slate-50 text-[11px] font-mono text-slate-400 opacity-55 cursor-not-allowed">🔒 Lv ${lvl} · ${cfg.distanceMeters}m</span>`;
        }
        return `
          <button type="button" data-jump-level="${lvl}"
            class="bale0-level-chip flex items-center justify-center gap-1 px-2.5 py-1.5 rounded-xl border text-[11px] font-mono font-bold transition cursor-pointer ${
              isCurrent
                ? 'border-amber-500 bg-amber-100 text-amber-950 ring-1 ring-amber-400 shadow-sm'
                : (cleared
                    ? 'border-emerald-300 bg-emerald-50 text-emerald-700 hover:border-emerald-500'
                    : 'border-slate-300 bg-white text-slate-700 hover:border-amber-400')
            }">
            <span>${cleared ? '✓' : '▶'} Lv ${lvl} · ${cfg.distanceMeters}m</span>
          </button>
        `;
      }).join('');

      levelStripEl.querySelectorAll('.bale0-level-chip').forEach((btn) => {
        btn.addEventListener('click', () => {
          const targetLvl = Number(btn.dataset.jumpLevel);
          if (targetLvl >= 1) startLevel(targetLvl);
        });
      });
    }

    async function autoSaveClearedScore(clearedLevel, clearedDist, arrowsUsed) {
      const name = resolvePlayerName();
      if (!name || typeof submitScore !== 'function') {
        lbForm.classList.remove('hidden');
        lbFeedback.textContent = 'Select or enter your name to save this score to the leaderboard.';
        lbFeedback.className = 'text-[11px] font-bold text-amber-700';
        lbFeedback.classList.remove('hidden');
        await loadLeaderboard();
        return;
      }

      lbForm.classList.add('hidden');
      lbFeedback.textContent = `Auto-saving score for ${name}...`;
      lbFeedback.className = 'text-[11px] font-bold text-slate-500';
      lbFeedback.classList.remove('hidden');

      try {
        const res = await submitScore({
          name,
          level: clearedLevel,
          distanceMeters: clearedDist,
          arrows: arrowsUsed
        });
        lbFeedback.textContent = res && res.updated
          ? `✅ Auto-saved for ${name}: Lv ${clearedLevel} (${clearedDist}m) in ${arrowsUsed} arrows!`
          : `✅ Cleared as ${name} (your personal best on the board is already higher!)`;
        lbFeedback.className = 'text-[11px] font-bold text-emerald-700';
      } catch (err) {
        lbForm.classList.remove('hidden');
        lbFeedback.textContent = err?.message || 'Auto-save failed — click Save Score to retry.';
        lbFeedback.className = 'text-[11px] font-bold text-rose-600';
      }
      await loadLeaderboard();
    }

    function renderLeaderboardRows(entries) {
      const sorted = sortBale0Leaderboard(entries);
      if (sorted.length === 0) {
        lbList.innerHTML = '<p class="text-xs text-slate-400 text-center py-3">No scores posted yet — be the first on the board!</p>';
        return;
      }
      const medals = ['🥇', '🥈', '🥉'];
      lbList.innerHTML = sorted.map((row, idx) => {
        const rank = medals[idx] || `#${idx + 1}`;
        const av = typeof getAvatarForAuthor === 'function' ? getAvatarForAuthor(row.name) : null;
        const avatarMarkup = av && av.svg
          ? renderAvatarBadgeHtml(av, {
              sizeClass: 'w-6 h-6',
              borderWidthClass: 'border',
              ringPadding: 'p-[2px]',
              innerBgClass: 'bg-white'
            })
          : `<span class="w-6 h-6 rounded-full bg-slate-100 border border-slate-200 inline-flex items-center justify-center text-[11px] shrink-0">🏹</span>`;
        return `
          <div class="flex items-center justify-between gap-2.5 px-3 py-2 text-xs ${idx === 0 ? 'bg-amber-50/70' : ''}">
            <div class="flex items-center gap-2 min-w-0">
              <span class="w-5 text-center font-extrabold shrink-0">${rank}</span>
              ${avatarMarkup}
              <span class="font-bold text-slate-900 truncate">${escapeHtml(row.name)}</span>
            </div>
            <div class="flex items-center gap-2.5 shrink-0">
              <span class="font-mono font-extrabold text-emerald-600">Lv ${row.level} · ${row.distanceMeters}m</span>
              <span class="text-slate-400 font-mono">${row.arrows} arr</span>
            </div>
          </div>
        `;
      }).join('');
    }

    async function loadLeaderboard() {
      if (typeof fetchLeaderboard !== 'function') {
        lbList.innerHTML = '<p class="text-xs text-slate-400 text-center py-3">Leaderboard unavailable offline.</p>';
        return;
      }
      lbList.innerHTML = '<p class="text-xs text-slate-400 text-center py-3">Loading top scores...</p>';
      try {
        const entries = await fetchLeaderboard();
        renderLeaderboardRows(entries);
      } catch (err) {
        console.error('Failed to load Bale 0 leaderboard:', err);
        lbList.innerHTML = '<p class="text-xs text-rose-500 text-center py-3">Could not load leaderboard.</p>';
      }
    }

    lbForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const name = lbNameInput.value.trim();
      if (!name) {
        lbFeedback.textContent = 'Please enter your name first.';
        lbFeedback.className = 'text-[11px] font-bold text-rose-600';
        lbFeedback.classList.remove('hidden');
        return;
      }
      if (typeof submitScore !== 'function') return;
      lbSubmitBtn.disabled = true;
      lbSubmitBtn.textContent = 'Saving...';
      try {
        const res = await submitScore({
          name,
          level: currentLevel,
          distanceMeters: levelCfg.distanceMeters,
          arrows: arrowsShot
        });
        activeArcherName = name;
        saveBale0ArcherName(name);
        lbForm.classList.add('hidden');
        lbFeedback.textContent = res && res.updated
          ? `✅ Saved ${name}: Lv ${currentLevel} (${levelCfg.distanceMeters}m) in ${arrowsShot} arrows!`
          : `You already have an equal or higher score on the board!`;
        lbFeedback.className = 'text-[11px] font-bold text-emerald-700';
        lbFeedback.classList.remove('hidden');
        syncCloudMilestone(currentLevel + 1, name);
        await loadLeaderboard();
      } catch (err) {
        lbFeedback.textContent = err?.message || 'Could not save score.';
        lbFeedback.className = 'text-[11px] font-bold text-rose-600';
        lbFeedback.classList.remove('hidden');
      } finally {
        lbSubmitBtn.disabled = false;
        lbSubmitBtn.textContent = 'Save My Score';
      }
    });

    const W = canvas.width;
    const H = canvas.height;
    const GROUND_Y = H - 34;
    const BOW_X = 88;
    const BOW_Y = 205;
    const MAX_PULL = 78;
    const LAUNCH_POWER = 0.228;
    const GRAVITY = 0.26;

    let levelCfg = getLevelConfig(currentLevel);
    let targetY = 178;
    let windAccel = 0;
    let tenHits = 0;
    let arrowsShot = 0;
    let levelCleared = false;
    let isDragging = false;
    let pullX = BOW_X;
    let pullY = BOW_Y;
    let flyingArrow = null;
    let stuckArrows = [];
    let particles = [];
    const windStreaks = Array.from({ length: 10 }, () => ({
      x: Math.random() * W,
      y: 25 + Math.random() * (GROUND_Y - 50),
      len: 16 + Math.random() * 24,
      speed: 1 + Math.random() * 1.5
    }));

    function rollRoundConditions() {
      windAccel = (Math.random() * 2 - 1) * levelCfg.maxWind;
      if (Math.abs(windAccel) < 0.008) windAccel = windAccel < 0 ? -0.012 : 0.012;
      const minY = Math.max(88, 120 + (56 - levelCfg.targetHalfH) * 0.4);
      const maxY = Math.min(GROUND_Y - levelCfg.targetHalfH - 18, 212);
      targetY = minY + Math.random() * Math.max(20, maxY - minY);
      const mph = (Math.abs(windAccel) * 95).toFixed(1);
      windReadout.textContent = `${windAccel >= 0 ? '→' : '←'} ${mph} mph`;
    }

    function updateHud() {
      levelReadout.textContent = `Lv ${levelCfg.level} · ${levelCfg.distanceMeters}m`;
      streakReadout.textContent = `${tenHits} / ${BALE0_REQUIRED_TEN_HITS}`;
      arrowsReadout.textContent = String(arrowsShot);
      const pips = tenPips.children;
      for (let i = 0; i < BALE0_REQUIRED_TEN_HITS; i++) {
        pips[i].className = i < tenHits
          ? 'h-2 rounded-full bg-yellow-400 border border-amber-500 shadow-sm transition-colors'
          : 'h-2 rounded-full bg-slate-200 border border-slate-300 transition-colors';
      }
    }

    function persistLocalState(lvl = currentLevel, streak = tenHits, arrows = arrowsShot) {
      saveLocalBale0Progress({
        level: lvl,
        streak,
        arrows,
        bestLevel: getBestLevel(),
        hasTried: activeHasTried,
        unlockedReward: hasUnlockedReward
      });
    }

    function startLevel(lvl, { streak = 0, arrows = 0 } = {}) {
      currentLevel = Math.max(1, lvl);
      levelCfg = getLevelConfig(currentLevel);
      tenHits = Math.max(0, Math.min(BALE0_REQUIRED_TEN_HITS - 1, Math.floor(Number(streak) || 0)));
      arrowsShot = Math.max(0, Math.floor(Number(arrows) || 0));
      levelCleared = false;
      isDragging = false;
      flyingArrow = null;
      stuckArrows = [];
      particles = [];
      pullX = BOW_X;
      pullY = BOW_Y;
      rollRoundConditions();
      updateHud();
      renderLevelStrip();
      persistLocalState(currentLevel, tenHits, arrowsShot);
      browsingLeaderboard = false;
      lbToggleBtn.textContent = '🏆 Top Scores';
      lbBackBtn.classList.add('hidden');
      canvasWrap.classList.remove('hidden');
      passedPanel.classList.add('hidden');
      footerRow.classList.remove('hidden');
      lbFeedback.classList.add('hidden');
      syncRewardsUi();
      if (tenHits > 0) {
        msgEl.innerHTML = `<span class="text-amber-600 font-bold">↻ Resumed Level ${levelCfg.level} (${levelCfg.distanceMeters}m) — Streak ${tenHits}/${BALE0_REQUIRED_TEN_HITS}!</span>`;
      } else {
        msgEl.textContent = currentLevel === 1
          ? 'Grab the bow on the left, pull back to aim, and release!'
          : `Level ${levelCfg.level} (${levelCfg.distanceMeters}m) — target moved farther back!`;
      }
    }

    function spawnGoldBurst(x, y) {
      const palette = ['#facc15', '#f59e0b', '#fef08a', '#22c55e', '#ffffff'];
      for (let i = 0; i < 24; i++) {
        const ang = Math.random() * Math.PI * 2;
        const spd = 1.4 + Math.random() * 3.8;
        particles.push({
          x, y,
          vx: Math.cos(ang) * spd,
          vy: Math.sin(ang) * spd - 1.2,
          life: 1,
          color: palette[i % palette.length]
        });
      }
    }

    function getCanvasPos(e) {
      const rect = canvas.getBoundingClientRect();
      return {
        x: ((e.clientX - rect.left) / rect.width) * W,
        y: ((e.clientY - rect.top) / rect.height) * H
      };
    }

    function clampPull(px, py) {
      let dx = px - BOW_X;
      let dy = py - BOW_Y;
      if (dx > 8) dx = 8;
      const dist = Math.hypot(dx, dy);
      if (dist > MAX_PULL) {
        dx = (dx / dist) * MAX_PULL;
        dy = (dy / dist) * MAX_PULL;
      }
      return { x: BOW_X + dx, y: BOW_Y + dy };
    }

    canvas.addEventListener('pointerdown', (e) => {
      if (levelCleared || flyingArrow) return;
      const p = getCanvasPos(e);
      if (p.x > W * 0.55) return;
      canvas.setPointerCapture(e.pointerId);
      isDragging = true;
      const c = clampPull(p.x, p.y);
      pullX = c.x;
      pullY = c.y;
    });

    canvas.addEventListener('pointermove', (e) => {
      if (!isDragging) return;
      const p = getCanvasPos(e);
      const c = clampPull(p.x, p.y);
      pullX = c.x;
      pullY = c.y;
    });

    canvas.addEventListener('pointerup', () => {
      if (!isDragging) return;
      isDragging = false;
      const dx = BOW_X - pullX;
      const dy = BOW_Y - pullY;
      if (Math.hypot(dx, dy) < 12) {
        pullX = BOW_X;
        pullY = BOW_Y;
        return;
      }
      arrowsShot++;
      updateHud();
      if (!activeHasTried) {
        activeHasTried = true;
        hasUnlockedReward = true;
        persistLocalState(currentLevel, tenHits, arrowsShot);
        syncCloudMilestone(currentLevel);
        syncRewardsUi();
        msgEl.innerHTML = `<span class="text-amber-600 font-bold">🎁 First Try Reward Unlocked! Click 🎁 Rewards above to claim 1 of 3 Initiate avatars!</span>`;
      }
      flyingArrow = {
        x: BOW_X,
        y: BOW_Y,
        vx: dx * LAUNCH_POWER,
        vy: dy * LAUNCH_POWER,
        trail: []
      };
      pullX = BOW_X;
      pullY = BOW_Y;
    });

    function drawArrow(x, y, angle, highlight = false) {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(angle);
      ctx.beginPath();
      ctx.moveTo(-24, 0);
      ctx.lineTo(6, 0);
      ctx.strokeStyle = highlight ? '#facc15' : '#cbd5e1';
      ctx.lineWidth = 2.2;
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(10, 0);
      ctx.lineTo(3, -3.2);
      ctx.lineTo(3, 3.2);
      ctx.closePath();
      ctx.fillStyle = highlight ? '#d97706' : '#64748b';
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(-20, 0);
      ctx.lineTo(-26, -4.2);
      ctx.moveTo(-20, 0);
      ctx.lineTo(-26, 4.2);
      ctx.strokeStyle = '#ef4444';
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.restore();
    }

    function stepAndDraw() {
      if (currentView !== 'game' || !overlay) {
        rafId = null;
        return;
      }

      const targetX = levelCfg.targetX;
      const targetHalfH = levelCfg.targetHalfH;
      const goldHalfH = levelCfg.goldHalfH;

      // Physics
      windStreaks.forEach((s) => {
        s.x += (windAccel * 42) * s.speed;
        if (s.x > W + 30) s.x = -30;
        if (s.x < -30) s.x = W + 30;
      });

      for (let i = particles.length - 1; i >= 0; i--) {
        const pt = particles[i];
        pt.x += pt.vx;
        pt.y += pt.vy;
        pt.vy += 0.1;
        pt.life -= 0.025;
        if (pt.life <= 0) particles.splice(i, 1);
      }

      if (flyingArrow) {
        const a = flyingArrow;
        const prevX = a.x;
        const prevY = a.y;
        a.vx += windAccel;
        a.vy += GRAVITY;
        a.x += a.vx;
        a.y += a.vy;
        a.trail.push({ x: a.x, y: a.y });
        if (a.trail.length > 26) a.trail.shift();

        if (prevX < targetX && a.x >= targetX) {
          const t = (targetX - prevX) / Math.max(0.001, a.x - prevX);
          const hitY = prevY + (a.vy * t);
          const offset = Math.abs(hitY - targetY);
          if (offset <= targetHalfH) {
            const angle = Math.atan2(a.vy, a.vx);
            const isTen = offset <= goldHalfH;
            stuckArrows.push({ x: targetX, y: hitY, angle, isTen });
            if (stuckArrows.length > 8) stuckArrows.shift();
            flyingArrow = null;

            const shot = applyShotToStreak(tenHits, isTen);
            tenHits = shot.streak;
            updateHud();

            if (isTen) {
              spawnGoldBurst(targetX, hitY);
              if (shot.cleared) {
                levelCleared = true;
                activeHasTried = true;
                hasUnlockedReward = true;
                const newBest = recordClearedLevel(currentLevel);
                activeBestLevel = Math.max(activeBestLevel, newBest);
                if (bestBadge) {
                  bestBadge.textContent = `Best: Lv ${activeBestLevel}`;
                  bestBadge.classList.remove('hidden');
                }
                const nextCfg = getLevelConfig(currentLevel + 1);
                // Save next level locally & sync milestone to Firestore so reopening resumes at the next level.
                persistLocalState(nextCfg.level, 0, 0);
                syncCloudMilestone(nextCfg.level);
                renderLevelStrip();
                syncRewardsUi();
                const unlockedTier = BALE0_REWARD_TIERS.find((t) => t.minLevel === currentLevel && !activeClaimedTiers[t.id]);
                passedTitle.textContent = `🎉 Level ${currentLevel} (${levelCfg.distanceMeters}m) Cleared!`;
                passedSub.textContent = unlockedTier
                  ? `${BALE0_REQUIRED_TEN_HITS} consecutive Gold 10-rings in ${arrowsShot} arrows · 🎁 ${unlockedTier.rarity} (${unlockedTier.label}) Reward Unlocked!`
                  : `${BALE0_REQUIRED_TEN_HITS} consecutive Gold 10-rings in ${arrowsShot} arrows`;
                nextLevelBtn.textContent = `Level ${nextCfg.level} (${nextCfg.distanceMeters}m) →`;
                browsingLeaderboard = false;
                lbToggleBtn.textContent = '🏆 Top Scores';
                clearedBanner.classList.remove('hidden');
                lbBackBtn.classList.add('hidden');
                canvasWrap.classList.add('hidden');
                footerRow.classList.add('hidden');
                passedPanel.classList.remove('hidden');
                autoSaveClearedScore(currentLevel, levelCfg.distanceMeters, arrowsShot);
              } else {
                persistLocalState(currentLevel, tenHits, arrowsShot);
                msgEl.innerHTML = `<span class="text-amber-600 font-bold">🔥 10-RING STREAK: ${tenHits}/${BALE0_REQUIRED_TEN_HITS}! Target &amp; wind shifted!</span>`;
                setTimeout(() => {
                  if (!levelCleared && currentView === 'game') {
                    stuckArrows = [];
                    rollRoundConditions();
                  }
                }, 700);
              }
            } else {
              persistLocalState(currentLevel, tenHits, arrowsShot);
              const ratio = offset / targetHalfH;
              const ringPts = ratio <= 0.42 ? 8 : (ratio <= 0.62 ? 6 : (ratio <= 0.82 ? 4 : 2));
              msgEl.innerHTML = shot.broken
                ? `<span class="text-rose-600 font-bold">Hit the ${ringPts}-ring — streak reset (was ${shot.previousStreak}/${BALE0_REQUIRED_TEN_HITS})! Back to 0/${BALE0_REQUIRED_TEN_HITS}.</span>`
                : `Hit the ${ringPts}-ring! Need ${BALE0_REQUIRED_TEN_HITS} consecutive Gold 10-rings (0/${BALE0_REQUIRED_TEN_HITS}).`;
            }
          }
        } else if (a.y >= GROUND_Y || a.x > W + 40 || a.x < -40) {
          if (a.y >= GROUND_Y) {
            stuckArrows.push({ x: a.x, y: GROUND_Y, angle: Math.atan2(a.vy, a.vx), isTen: false });
            if (stuckArrows.length > 8) stuckArrows.shift();
          }
          flyingArrow = null;
          const shot = applyShotToStreak(tenHits, false);
          tenHits = shot.streak;
          updateHud();
          persistLocalState(currentLevel, tenHits, arrowsShot);
          msgEl.innerHTML = shot.broken
            ? `<span class="text-rose-600 font-bold">Missed — streak reset (was ${shot.previousStreak}/${BALE0_REQUIRED_TEN_HITS})! Back to 0/${BALE0_REQUIRED_TEN_HITS}.</span>`
            : 'Missed the target — pull back and adjust for the wind!';
        }
      }

      // Render
      ctx.clearRect(0, 0, W, H);
      const skyGrad = ctx.createLinearGradient(0, 0, 0, GROUND_Y);
      skyGrad.addColorStop(0, '#e0f2fe');
      skyGrad.addColorStop(1, '#f8fafc');
      ctx.fillStyle = skyGrad;
      ctx.fillRect(0, 0, W, GROUND_Y);

      ctx.strokeStyle = 'rgba(14, 165, 233, 0.25)';
      ctx.lineWidth = 1.5;
      windStreaks.forEach((s) => {
        ctx.beginPath();
        ctx.moveTo(s.x, s.y);
        ctx.lineTo(s.x + s.len, s.y);
        ctx.stroke();
      });

      // Ground + subtle yardage distance markers
      ctx.fillStyle = '#bbf7d0';
      ctx.fillRect(0, GROUND_Y, W, H - GROUND_Y);
      ctx.fillStyle = '#22c55e';
      ctx.fillRect(0, GROUND_Y, W, 3);

      ctx.fillStyle = '#15803d';
      ctx.font = 'bold 10px monospace';
      ctx.textAlign = 'center';
      ctx.fillText(`${levelCfg.distanceMeters}m`, targetX, GROUND_Y + 18);

      // Tripod & Bale (scaled with level distance)
      const baleW = Math.max(14, Math.round(22 * levelCfg.scale));
      ctx.strokeStyle = '#92400e';
      ctx.lineWidth = Math.max(2.5, 4 * levelCfg.scale);
      ctx.beginPath();
      ctx.moveTo(targetX + baleW * 0.4, targetY + targetHalfH * 0.35);
      ctx.lineTo(targetX - 8, GROUND_Y);
      ctx.moveTo(targetX + baleW * 0.7, targetY + targetHalfH * 0.35);
      ctx.lineTo(targetX + baleW + 8, GROUND_Y);
      ctx.stroke();

      ctx.fillStyle = '#d97706';
      ctx.strokeStyle = '#92400e';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.roundRect(targetX + 2, targetY - targetHalfH - 5, baleW, (targetHalfH + 5) * 2, 4);
      ctx.fill();
      ctx.stroke();

      const faceW = Math.max(7, Math.round(9 * levelCfg.scale));
      const bands = [
        { halfH: targetHalfH, color: '#f8fafc', stroke: '#94a3b8' },
        { halfH: targetHalfH * 0.80, color: '#1e293b', stroke: '#475569' },
        { halfH: targetHalfH * 0.61, color: '#2563eb', stroke: '#1d4ed8' },
        { halfH: targetHalfH * 0.41, color: '#dc2626', stroke: '#991b1b' },
        { halfH: goldHalfH, color: '#facc15', stroke: '#ca8a04' }
      ];
      bands.forEach((b) => {
        ctx.fillStyle = b.color;
        ctx.strokeStyle = b.stroke;
        ctx.lineWidth = 1;
        ctx.fillRect(targetX - faceW * 0.55, targetY - b.halfH, faceW, b.halfH * 2);
        ctx.strokeRect(targetX - faceW * 0.55, targetY - b.halfH, faceW, b.halfH * 2);
      });

      ctx.fillStyle = '#a16207';
      ctx.font = 'bold 11px sans-serif';
      ctx.textAlign = 'left';
      ctx.fillText('10', targetX + baleW + 6, targetY + 4);

      // Bow post
      ctx.strokeStyle = '#64748b';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(BOW_X, BOW_Y + 34);
      ctx.lineTo(BOW_X, GROUND_Y);
      ctx.stroke();

      const stringX = isDragging ? pullX : BOW_X - 6;
      const stringY = isDragging ? pullY : BOW_Y;

      ctx.strokeStyle = '#334155';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(BOW_X - 2, BOW_Y - 34);
      ctx.lineTo(stringX, stringY);
      ctx.lineTo(BOW_X - 2, BOW_Y + 34);
      ctx.stroke();

      ctx.strokeStyle = '#f59e0b';
      ctx.lineWidth = 4.5;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(BOW_X - 2, BOW_Y - 34);
      ctx.quadraticCurveTo(BOW_X + 18, BOW_Y, BOW_X - 2, BOW_Y + 34);
      ctx.stroke();

      if (isDragging) {
        const dx = BOW_X - pullX;
        const dy = BOW_Y - pullY;
        if (Math.hypot(dx, dy) > 12) {
          let simX = BOW_X;
          let simY = BOW_Y;
          let simVx = dx * LAUNCH_POWER;
          let simVy = dy * LAUNCH_POWER;
          for (let i = 1; i <= 14; i++) {
            simVx += windAccel;
            simVy += GRAVITY;
            simX += simVx;
            simY += simVy;
            if (i % 2 === 0) {
              ctx.beginPath();
              ctx.arc(simX, simY, Math.max(1.8, 4 - i * 0.16), 0, Math.PI * 2);
              ctx.fillStyle = 'rgba(15, 23, 42, 0.35)';
              ctx.fill();
            }
          }
          const ang = Math.atan2(dy, dx);
          drawArrow(stringX + 24 * Math.cos(ang), stringY + 24 * Math.sin(ang), ang, true);
        }
      } else if (!flyingArrow && !levelCleared) {
        drawArrow(BOW_X + 14, BOW_Y, 0, true);
      }

      stuckArrows.forEach((sa) => drawArrow(sa.x, sa.y, sa.angle, sa.isTen));

      if (flyingArrow) {
        if (flyingArrow.trail.length > 1) {
          ctx.beginPath();
          ctx.moveTo(flyingArrow.trail[0].x, flyingArrow.trail[0].y);
          flyingArrow.trail.forEach((pt) => ctx.lineTo(pt.x, pt.y));
          ctx.strokeStyle = 'rgba(245, 158, 11, 0.35)';
          ctx.lineWidth = 2;
          ctx.stroke();
        }
        drawArrow(flyingArrow.x, flyingArrow.y, Math.atan2(flyingArrow.vy, flyingArrow.vx), true);
      }

      particles.forEach((pt) => {
        ctx.globalAlpha = Math.max(0, pt.life);
        ctx.fillStyle = pt.color;
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, 3, 0, Math.PI * 2);
        ctx.fill();
      });
      ctx.globalAlpha = 1;

      rafId = requestAnimationFrame(stepAndDraw);
    }

    overlay.querySelector('#bale0-reset-btn').addEventListener('click', () => startLevel(currentLevel));
    nextLevelBtn.addEventListener('click', () => startLevel(currentLevel + 1));
    const openClaimView = () => {
      if (isFullscreen) exitFullscreen();
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
      claimFeedbackMsg = '';
      renderClaimView(levelCleared ? currentLevel + 1 : currentLevel);
    };
    if (rewardsBtn) rewardsBtn.addEventListener('click', openClaimView);
    claimBtn.addEventListener('click', openClaimView);
    claimInlineBtn.addEventListener('click', openClaimView);

    startLevel(currentLevel, { streak: initialStreak, arrows: initialArrows });
    rafId = requestAnimationFrame(stepAndDraw);
  }

  // =========================================================================
  // VIEW 2: 7-TIER MILESTONE REWARDS VAULT (1-of-3 per tier, up to Lv 30 Crown)
  // =========================================================================
  function buildTcgVaultCardHtml(tier, av, {
    isSelected = false,
    isClaimedCard = false,
    isLockedOut = false,
    isReveal = false
  } = {}) {
    const styleKey = tier.tcgStyle || 'starlight';
    const distanceMeters = getLevelConfig(tier.minLevel).distanceMeters;
    const foilClass = getSecretAvatarFoilClass(av.id);
    const pipHtml = styleKey === 'divine' ? '' : getSecretAvatarPipHtml(av.id);
    const glareBg = styleKey === 'starlight'
      ? 'radial-gradient(circle at var(--mx, 50%) var(--my, 50%), rgba(255,255,255,0.72), rgba(125,211,252,0.38) 34%, rgba(232,121,249,0.2) 60%, transparent 80%)'
      : (styleKey === 'obsidian'
          ? 'radial-gradient(circle at var(--mx, 50%) var(--my, 50%), rgba(254,240,138,0.72), rgba(245,158,11,0.36) 36%, rgba(180,83,9,0.16) 62%, transparent 80%)'
          : 'radial-gradient(circle at var(--mx, 50%) var(--my, 50%), rgba(255,255,255,0.8), rgba(250,204,21,0.44) 30%, rgba(192,132,252,0.32) 56%, rgba(56,189,248,0.22) 72%, transparent 86%)');
    const watermarkHtml = styleKey === 'obsidian'
      ? '<div class="pointer-events-none select-none absolute inset-0 flex items-center justify-center z-0 font-black text-[88px] leading-none tracking-tighter bale0-tcg-wm-gold">25</div>'
      : (styleKey === 'divine'
          ? '<div class="pointer-events-none select-none absolute inset-0 flex items-center justify-center z-0 font-black text-[88px] leading-none tracking-tighter bale0-tcg-wm-gold">♛</div>'
          : '');
    const cornerBracketsHtml = styleKey === 'obsidian'
      ? `<span class="pointer-events-none absolute top-2 left-2 w-2.5 h-2.5 border-t-2 border-l-2 border-amber-400/75 rounded-tl-sm z-10"></span>
         <span class="pointer-events-none absolute top-2 right-2 w-2.5 h-2.5 border-t-2 border-r-2 border-amber-400/75 rounded-tr-sm z-10"></span>
         <span class="pointer-events-none absolute bottom-2 left-2 w-2.5 h-2.5 border-b-2 border-l-2 border-amber-400/75 rounded-bl-sm z-10"></span>
         <span class="pointer-events-none absolute bottom-2 right-2 w-2.5 h-2.5 border-b-2 border-r-2 border-amber-400/75 rounded-br-sm z-10"></span>`
      : '';
    const subColorClass = styleKey === 'starlight'
      ? 'bale0-tcg-txt-sky'
      : (styleKey === 'obsidian' ? 'bale0-tcg-txt-gold' : 'bale0-tcg-txt-fuchsia');
    const stateClasses = isReveal
      ? 'w-60 mx-auto cursor-default'
      : (isClaimedCard
          ? 'ring-2 ring-emerald-400 ring-offset-2 ring-offset-white cursor-default'
          : (isLockedOut
              ? 'opacity-40 grayscale-[35%] cursor-not-allowed'
              : (isSelected
                  ? 'ring-2 ring-amber-400 ring-offset-2 ring-offset-white cursor-pointer'
                  : 'cursor-pointer hover:brightness-105')));
    const tag = isReveal ? 'div' : 'button';
    const btnAttrs = isReveal
      ? ''
      : `type="button" data-tier-id="${tier.id}" data-secret-id="${av.id}" ${isLockedOut ? 'disabled' : ''}`;
    const footerStatus = isReveal
      ? `<span class="font-extrabold bale0-tcg-txt-gold">${tier.symbol || '★'} CLAIMED</span>`
      : (isClaimedCard
          ? '<span class="font-sans font-extrabold text-[10px] bale0-tcg-txt-emerald">✓ Claimed</span>'
          : (isLockedOut
              ? '<span class="font-sans font-bold text-[10px] bale0-tcg-txt-dim">🔒 Locked</span>'
              : (isSelected
                  ? '<span class="font-sans font-extrabold text-[10px] bale0-tcg-txt-gold">✓ Selected</span>'
                  : '<span class="font-sans font-bold text-[10px] bale0-tcg-txt-dim">Pick</span>')));

    return `
      <${tag} ${btnAttrs}
        class="bale0-avatar-choice bale0-tcg-shell bale0-tcg-shell-${styleKey} ${stateClasses}">
        ${styleKey === 'divine' ? '<span class="bale0-crown-ribbon">♛ <span>CROWN</span></span>' : ''}
        <div class="bale0-tcg-body bale0-tcg-body-${styleKey} p-2.5 sm:p-3">
          ${watermarkHtml}
          ${cornerBracketsHtml}
          <div class="bale0-tcg-sweep bale0-tcg-sweep-${styleKey}"></div>
          <div class="bale0-tcg-glare" style="background: ${glareBg};"></div>

          <div class="relative z-10 flex items-center justify-between gap-1.5 pb-1.5 border-b ${styleKey === 'obsidian' ? 'border-amber-400/30' : 'border-white/15'}">
            <div class="min-w-0">
              <div class="text-[9px] font-mono font-bold uppercase tracking-wider truncate ${subColorClass}">
                ${escapeHtml(av.attribute || 'LEGEND')} · ${escapeHtml(tier.foilCode || tier.rarity)}
              </div>
              <div class="text-xs font-black leading-tight truncate bale0-foil-text-${styleKey}">
                ${escapeHtml(av.shortLabel)}
              </div>
            </div>
            <div class="flex flex-col items-end shrink-0">
              <span class="text-[11px] font-black bale0-tcg-txt-gold leading-none">${tier.symbol || '★'}</span>
              <span class="text-[9px] font-mono font-bold bale0-tcg-txt-dim mt-0.5">${distanceMeters}m</span>
            </div>
          </div>

          <div class="relative z-10 my-2.5 flex items-center justify-center">
            <div class="relative ${isReveal ? 'w-32 h-32' : 'w-20 h-20 sm:w-24 sm:h-24'} rounded-2xl p-[3px] ${tier.frameClass}">
              ${pipHtml}
              <div class="bale0-foil-inner ${foilClass} bale0-tcg-art-bg w-full h-full rounded-[13px] p-1 flex items-center justify-center">
                ${uniqueAvatarSvg(av.svg)}
              </div>
            </div>
          </div>

          <div class="relative z-10 rounded-lg px-2 py-1.5 space-y-0.5 ${styleKey === 'obsidian' ? 'bg-black/65 border border-amber-400/35' : 'bg-black/40 border border-white/15'}">
            <div class="flex items-center justify-between gap-1 text-[10px] font-extrabold bale0-tcg-txt-white">
              <span class="truncate">${av.emoji} ${escapeHtml(av.bowSpec || av.traits.split(' • ')[0])}</span>
              <span class="text-[9px] font-mono bale0-tcg-txt-gold shrink-0">LV ${tier.minLevel}</span>
            </div>
            <div class="text-[9.5px] bale0-tcg-txt-muted leading-snug line-clamp-2">
              ${escapeHtml(av.tagline || av.traits)}
            </div>
          </div>

          <div class="relative z-10 mt-auto pt-2 flex items-center justify-between gap-1 text-[9px] font-mono bale0-tcg-txt-dim">
            <span class="font-bold tracking-wider truncate">${escapeHtml(av.serial || `B0-LV${tier.minLevel}`)}</span>
            ${footerStatus}
          </div>
        </div>
      </${tag}>
    `;
  }

  function renderClaimView(continueLevel = currentLevel + 1) {
    currentView = 'claim';
    if (!overlay) return;

    const bestLevel = Math.max(activeBestLevel, getBestLevel());
    const claimedTiers = { ...getClaimedTiers(), ...activeClaimedTiers };
    activeClaimedTiers = claimedTiers;
    const unclaimedCount = countUnclaimedRewardTiers({
      hasTried: activeHasTried,
      bestLevel,
      claimedTiers
    });
    const nextCfg = getLevelConfig(continueLevel);
    const legacyDragon = getClaimedSecretAvatar() === 'golden_dragon' ? SECRET_AVATARS.golden_dragon : null;

    const tiersHtml = BALE0_REWARD_TIERS.map((tier) => {
      const unlocked = isRewardTierUnlocked(tier, { hasTried: activeHasTried, bestLevel });
      const claimedId = claimedTiers[tier.id] || null;
      if (!selectedTierChoices[tier.id] || !tier.options.includes(selectedTierChoices[tier.id])) {
        selectedTierChoices[tier.id] = claimedId || tier.options[0];
      }
      const chosenId = claimedId || selectedTierChoices[tier.id];
      const chosenAv = SECRET_AVATARS[chosenId];
      const isTcgTier = Boolean(tier.tcgStyle);

      let statusHtml = '';
      if (claimedId) {
        statusHtml = `<span class="text-[11px] font-extrabold px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-300">✓ Claimed</span>`;
      } else if (unlocked) {
        statusHtml = `<span class="text-[11px] font-extrabold px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-800 border border-amber-300">🎁 Unlocked · Pick 1 of 3</span>`;
      } else {
        const reqText = tier.minLevel === 0 ? 'Take 1 shot to unlock' : `Clear Level ${tier.minLevel} to unlock`;
        statusHtml = `<span class="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-500 border border-slate-200">🔒 ${reqText}</span>`;
      }

      const cardsHtml = tier.options.map((id) => {
        const av = SECRET_AVATARS[id];
        if (!av) return '';
        const isClaimedCard = claimedId === id;
        const isLockedOut = !unlocked || Boolean(claimedId && !isClaimedCard);
        const isSelected = unlocked && !claimedId && chosenId === id;

        if (!unlocked) {
          const lockedBorder = tier.tcgStyle === 'divine'
            ? 'border-amber-200 bg-gradient-to-b from-slate-50 to-amber-50/40'
            : (tier.tcgStyle === 'obsidian'
                ? 'border-amber-200/70 bg-slate-100/80'
                : (tier.tcgStyle === 'starlight'
                    ? 'border-sky-200/80 bg-sky-50/35'
                    : 'border-slate-200 bg-slate-50/90'));
          return `
            <button type="button" data-tier-id="${tier.id}" disabled
              class="bale0-avatar-choice text-center p-3 rounded-2xl border-2 ${lockedBorder} cursor-not-allowed space-y-2">
              <div class="w-16 h-16 sm:w-20 sm:h-20 mx-auto rounded-2xl p-[3px] bg-slate-200">
                <div class="bale0-silhouette w-full h-full rounded-[13px] bg-slate-100 p-1 flex items-center justify-center overflow-hidden">
                  ${buildSilhouetteSvg(av.svg)}
                </div>
              </div>
              <div>
                <div class="text-xs font-extrabold text-slate-400 tracking-widest leading-tight">???</div>
                <div class="text-[10px] text-slate-400 mt-0.5 leading-tight">🔒 ${tier.symbol ? `${tier.symbol} Sealed` : 'Locked'}</div>
              </div>
            </button>
          `;
        }

        if (isTcgTier) {
          return buildTcgVaultCardHtml(tier, av, { isSelected, isClaimedCard, isLockedOut });
        }

        return `
          <button type="button" data-tier-id="${tier.id}" data-secret-id="${id}" ${isLockedOut ? 'disabled' : ''}
            class="bale0-avatar-choice text-center p-3 rounded-2xl border-2 transition space-y-2 ${
              isClaimedCard
                ? 'border-emerald-500 bg-emerald-50/60 shadow-sm cursor-default'
                : (isLockedOut
                    ? 'border-slate-200 bg-slate-50 opacity-40 cursor-not-allowed'
                    : (isSelected
                        ? 'border-amber-500 bg-amber-50/80 shadow-sm ring-1 ring-amber-400 cursor-pointer'
                        : 'border-slate-200 bg-white hover:border-amber-300 cursor-pointer'))
            }">
            <div class="w-16 h-16 sm:w-20 sm:h-20 mx-auto rounded-2xl p-[3px] ${tier.frameClass}">
              <div class="w-full h-full rounded-[13px] ${av.bgClass} p-1 flex items-center justify-center overflow-hidden">
                ${uniqueAvatarSvg(av.svg)}
              </div>
            </div>
            <div>
              <div class="text-xs font-extrabold text-slate-900 leading-tight">${av.emoji} ${av.shortLabel}</div>
              <div class="text-[10px] text-slate-500 mt-0.5 leading-tight">
                ${isClaimedCard ? '✓ Claimed' : (isLockedOut ? '🔒 Locked' : av.traits.split(' • ')[0])}
              </div>
            </div>
          </button>
        `;
      }).join('');

      let tierActionHtml = '';
      if (claimedId && chosenAv) {
        tierActionHtml = `
          <button type="button" data-equip-avatar="${claimedId}"
            class="bale0-equip-btn px-3.5 py-1.5 rounded-xl border border-emerald-300 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 text-xs font-extrabold cursor-pointer transition">
            Equip ${chosenAv.emoji} ${chosenAv.shortLabel}
          </button>
        `;
      } else if (unlocked && chosenAv) {
        tierActionHtml = `
          <button type="button" data-claim-tier="${tier.id}"
            class="bale0-claim-tier-btn px-4 py-1.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-extrabold shadow-sm cursor-pointer transition">
            ${isTcgTier ? '🃏 ' : ''}Claim &amp; Equip ${chosenAv.emoji} ${chosenAv.shortLabel} (1 of 3)
          </button>
        `;
      }

      const gridClass = (isTcgTier && unlocked) ? 'grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1' : 'grid grid-cols-3 gap-2';
      const tierDistanceTag = tier.minLevel > 0 ? `<span class="text-[11px] font-mono font-bold text-slate-400">${getLevelConfig(tier.minLevel).distanceMeters}m</span>` : '';

      return `
        <div class="rounded-2xl border ${unlocked && !claimedId ? 'border-amber-300 bg-amber-50/25' : 'border-slate-200 bg-slate-50/50'} p-3.5 space-y-3">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div class="flex items-center gap-2 flex-wrap">
              <span class="text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-0.5 rounded-full border ${tier.pillClass}">${tier.symbol ? `${tier.symbol} ` : ''}${tier.rarity}</span>
              <span class="text-sm font-black text-slate-900">${tier.label}</span>
              ${tierDistanceTag}
            </div>
            ${statusHtml}
          </div>
          <div class="${gridClass}">
            ${cardsHtml}
          </div>
          ${tierActionHtml ? `<div class="flex justify-end">${tierActionHtml}</div>` : ''}
        </div>
      `;
    }).join('');

    const legacyBannerHtml = legacyDragon ? `
      <div class="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-amber-300 bg-amber-50/70 px-3 py-2">
        <div class="flex items-center gap-2.5 min-w-0">
          <div class="w-10 h-10 rounded-xl p-[2px] bale0-frame-mythic shrink-0">
            <div class="w-full h-full rounded-[10px] ${legacyDragon.bgClass} p-0.5 flex items-center justify-center overflow-hidden">${uniqueAvatarSvg(legacyDragon.svg)}</div>
          </div>
          <div class="min-w-0">
            <div class="text-xs font-extrabold text-amber-900">${legacyDragon.emoji} ${legacyDragon.shortLabel} · Legacy Founder Badge</div>
            <div class="text-[11px] text-amber-700">Preserved in your collection forever.</div>
          </div>
        </div>
        <button type="button" data-equip-avatar="golden_dragon"
          class="bale0-equip-btn px-3 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-extrabold cursor-pointer shrink-0">
          Equip
        </button>
      </div>
    ` : '';

    let revealOverlayHtml = '';
    if (pendingReveal) {
      const rTier = BALE0_REWARD_TIERS.find((t) => t.id === pendingReveal.tierId);
      const rAv = SECRET_AVATARS[pendingReveal.avatarId];
      if (rTier && rTier.tcgStyle && rAv) {
        const rayColor = rTier.tcgStyle === 'starlight'
          ? '#38bdf8'
          : (rTier.tcgStyle === 'obsidian' ? '#f59e0b' : '#facc15');
        revealOverlayHtml = `
          <div id="bale0-pack-reveal" class="fixed inset-0 z-[10000] bale0-reveal-backdrop backdrop-blur-sm flex items-center justify-center p-4">
            <div class="relative w-full max-w-sm rounded-2xl bale0-reveal-box p-5 text-center space-y-4 overflow-hidden shadow-2xl">
              <div class="pointer-events-none absolute -inset-16 opacity-35 bale0-reveal-rays"
                style="background: repeating-conic-gradient(from 0deg, ${rayColor} 0deg 10deg, transparent 10deg 24deg);">
              </div>
              <div class="relative z-10 space-y-3.5">
                <div class="flex items-center justify-between">
                  <span class="text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-0.5 rounded-full border ${rTier.pillClass}">
                    ${rTier.symbol || '★'} ${rTier.rarity} · Unlocked
                  </span>
                  <button type="button" id="bale0-reveal-close" aria-label="Close reveal"
                    class="w-7 h-7 rounded-lg bale0-reveal-close text-xs font-bold cursor-pointer">
                    ✕
                  </button>
                </div>
                <div class="bale0-reveal-card py-1">
                  ${buildTcgVaultCardHtml(rTier, rAv, { isReveal: true })}
                </div>
                <p class="text-xs font-semibold bale0-tcg-txt-gold">
                  Equipped on your league badge &amp; roster!
                </p>
                <div class="flex items-center justify-center gap-2 pt-1">
                  <button type="button" id="bale0-reveal-done"
                    class="px-5 py-1.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-extrabold shadow-sm cursor-pointer transition">
                    Awesome!
                  </button>
                </div>
              </div>
            </div>
          </div>
        `;
      }
    }

    overlay.innerHTML = `
      <div class="bale0-pop relative w-full max-w-2xl max-h-[92vh] overflow-y-auto rounded-2xl bg-white border border-slate-200 shadow-2xl p-4 sm:p-5 space-y-3.5">
        <div class="flex items-start justify-between gap-2">
          <div class="space-y-0.5">
            <div class="flex items-center gap-2 flex-wrap">
              <span class="text-[11px] font-extrabold uppercase tracking-wider text-amber-600">🎁 Bale 0 · Milestone Rewards Vault</span>
              ${unclaimedCount > 0 ? `<span class="text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-amber-400 text-slate-950">${unclaimedCount} Unclaimed</span>` : ''}
              ${bestLevel > 0 ? `<span class="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-100 text-slate-700 border border-slate-200">Best: Lv ${bestLevel}</span>` : ''}
            </div>
            <h2 class="text-base sm:text-lg font-black text-slate-900">Unlock Rarer Badges as You Climb</h2>
            <p class="text-xs text-slate-500">Pick <strong>1 of 3</strong> secret avatars at each milestone (First Try, Lv 5, Lv 10, Lv 15, Lv 20, Lv 25, Lv 30). Claimed badges stay in your RSVP avatar picker &amp; roster.</p>
          </div>
          <button type="button" id="bale0-close" aria-label="Close"
            class="w-8 h-8 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 flex items-center justify-center text-sm font-bold cursor-pointer shrink-0">
            ✕
          </button>
        </div>

        ${claimFeedbackMsg ? `<div id="bale0-claim-feedback" class="text-xs font-bold text-emerald-800 bg-emerald-50 border border-emerald-200 rounded-xl px-3 py-2 text-center">${escapeHtml(claimFeedbackMsg)}</div>` : ''}

        ${legacyBannerHtml}

        <div class="space-y-3">
          ${tiersHtml}
        </div>

        <div class="flex items-center justify-between gap-2 pt-2 border-t border-slate-100 flex-wrap">
          <button type="button" id="bale0-keep-playing"
            class="px-3.5 py-2 rounded-xl border border-emerald-300 bg-emerald-50 hover:bg-emerald-100 text-xs font-bold text-emerald-800 cursor-pointer">
            🎯 Back to Level ${nextCfg.level} (${nextCfg.distanceMeters}m)
          </button>
          <button type="button" id="bale0-vault-done"
            class="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-extrabold cursor-pointer transition">
            Done
          </button>
        </div>
      </div>
      ${revealOverlayHtml}
    `;

    overlay.querySelector('#bale0-close').addEventListener('click', () => {
      pendingReveal = null;
      closeModal();
    });
    overlay.querySelector('#bale0-vault-done').addEventListener('click', () => {
      pendingReveal = null;
      closeModal();
    });
    overlay.querySelector('#bale0-keep-playing').addEventListener('click', () => {
      pendingReveal = null;
      renderGameView(continueLevel);
    });

    const revealEl = overlay.querySelector('#bale0-pack-reveal');
    if (revealEl) {
      const dismissReveal = () => {
        pendingReveal = null;
        renderClaimView(continueLevel);
      };
      revealEl.querySelector('#bale0-reveal-close')?.addEventListener('click', dismissReveal);
      revealEl.querySelector('#bale0-reveal-done')?.addEventListener('click', dismissReveal);
      revealEl.addEventListener('click', (e) => {
        if (e.target === revealEl) dismissReveal();
      });
    }

    overlay.querySelectorAll('.bale0-tcg-shell:not([disabled])').forEach((card) => {
      card.addEventListener('pointermove', (e) => {
        const rect = card.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        const x = (e.clientX - rect.left) / rect.width;
        const y = (e.clientY - rect.top) / rect.height;
        const rotY = (x - 0.5) * 14;
        const rotX = (0.5 - y) * 14;
        card.style.transform = `perspective(700px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) scale(1.02)`;
        card.style.setProperty('--mx', `${(x * 100).toFixed(1)}%`);
        card.style.setProperty('--my', `${(y * 100).toFixed(1)}%`);
      });
      card.addEventListener('pointerleave', () => {
        card.style.transform = '';
      });
    });

    overlay.querySelectorAll('.bale0-avatar-choice:not([disabled])').forEach((btn) => {
      btn.addEventListener('click', () => {
        const tId = btn.dataset.tierId;
        const avId = btn.dataset.secretId;
        if (tId && avId && !activeClaimedTiers[tId]) {
          selectedTierChoices[tId] = avId;
          renderClaimView(continueLevel);
        }
      });
    });

    overlay.querySelectorAll('.bale0-claim-tier-btn').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const tId = btn.dataset.claimTier;
        const chosenId = selectedTierChoices[tId];
        if (!tId || !chosenId) return;
        const tierObj = BALE0_REWARD_TIERS.find((t) => t.id === tId);
        const res = claimTierAvatar(tId, chosenId);
        const finalId = res.avatarId || chosenId;
        activeClaimedTiers = getClaimedTiers();
        syncCloudMilestone(continueLevel);
        let savedToProfile = false;
        if (typeof onClaimAvatar === 'function' && finalId) {
          try {
            savedToProfile = Boolean(await onClaimAvatar(finalId, activeArcherName));
          } catch (e) {
            savedToProfile = false;
          }
        }
        const av = SECRET_AVATARS[finalId];
        claimFeedbackMsg = av
          ? (savedToProfile
            ? `✅ Claimed & saved ${av.emoji} ${av.shortLabel} to your league profile!`
            : `✅ Claimed & equipped ${av.emoji} ${av.shortLabel}! Enter your name and click Save Badge to save it.`)
          : '✅ Reward claimed & equipped!';
        if (res.claimed && tierObj && tierObj.tcgStyle && av) {
          pendingReveal = { tierId: tierObj.id, avatarId: finalId };
        }
        renderClaimView(continueLevel);
      });
    });

    overlay.querySelectorAll('.bale0-equip-btn').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const avId = btn.dataset.equipAvatar;
        if (!avId) return;
        let savedToProfile = false;
        if (typeof onClaimAvatar === 'function') {
          try {
            savedToProfile = Boolean(await onClaimAvatar(avId, activeArcherName));
          } catch (e) {
            savedToProfile = false;
          }
        }
        const av = SECRET_AVATARS[avId];
        claimFeedbackMsg = av
          ? (savedToProfile
            ? `✅ Equipped & saved ${av.emoji} ${av.shortLabel} to your league profile!`
            : `✅ Equipped ${av.emoji} ${av.shortLabel}! Enter your name and click Save Badge to save it.`)
          : '✅ Avatar equipped!';
        renderClaimView(continueLevel);
      });
    });
  }

  triggerEl.addEventListener('click', (e) => {
    e.preventDefault();
    openModal();
  });

  return {
    open: openModal,
    close: closeModal
  };
}
