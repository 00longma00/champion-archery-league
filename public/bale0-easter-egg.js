// Bale 0 Secret Easter Egg:
//   1. Triggered by a subtle muted ring (◎) in the top Event Banner on index.html.
//   2. Opens directly into an Angry Birds–style pull-back archery mini-game (goal: 10 consecutive Gold 10-ring hits per level).
//   3. Clearing Level 1 unlocks the 1-of-3 secret legend avatar claim, and players can keep advancing through
//      increasingly distant levels (18m → 25m → 30m → 40m → 50m → ...) where the target moves farther away.

import { SECRET_AVATAR_IDS, isSecretAvatar } from './archer-avatars.js?v=20261212';
import { SECRET_AVATARS } from './avatar-themes.js?v=20261212';

export const BALE0_CLAIMED_STORAGE_KEY = 'cal_bale0_claimed_avatar_v1';
export const BALE0_BEST_LEVEL_STORAGE_KEY = 'cal_bale0_best_level_v1';
export const BALE0_REQUIRED_TEN_HITS = 10;

export function applyShotToStreak(currentStreak, isTen, required = BALE0_REQUIRED_TEN_HITS) {
  const prev = Math.max(0, Math.floor(Number(currentStreak) || 0));
  if (isTen) {
    const next = prev + 1;
    return { streak: next, cleared: next >= required, broken: false, previousStreak: prev };
  }
  return { streak: 0, cleared: false, broken: prev > 0, previousStreak: prev };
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

function ensureStyles() {
  if (typeof document === 'undefined' || document.getElementById('bale0-styles')) return;
  const style = document.createElement('style');
  style.id = 'bale0-styles';
  style.textContent = `
    @keyframes bale0-pop {
      0% { transform: scale(0.95); opacity: 0; }
      100% { transform: scale(1); opacity: 1; }
    }
    .bale0-pop { animation: bale0-pop 0.22s ease-out forwards; }
  `;
  document.head.appendChild(style);
}

export function initBale0EasterEgg({ triggerEl, onClaimAvatar } = {}) {
  if (typeof document === 'undefined' || !triggerEl) return null;
  ensureStyles();

  let overlay = null;
  let currentView = 'game'; // 'game' | 'claim'
  let currentLevel = 1;
  let hasUnlockedReward = Boolean(getClaimedSecretAvatar());
  let selectedConceptId = SECRET_AVATAR_IDS[0];
  let rafId = null;

  function closeModal() {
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
      closeModal();
    }
  }

  document.addEventListener('keydown', handleKeyDown);

  function openModal() {
    if (overlay) closeModal();
    currentView = 'game';
    currentLevel = 1;

    overlay = document.createElement('div');
    overlay.id = 'bale0-modal-overlay';
    overlay.className = 'fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-4 bg-slate-950/75 backdrop-blur-sm';
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) closeModal();
    });

    document.body.appendChild(overlay);
    renderGameView(1);
  }

  // =========================================================================
  // VIEW 1: ANGRY BIRDS–STYLE PULL-BACK ARCHERY MINI-GAME WITH LEVELS
  // Goal: Land in the Gold 10-Ring 3 times per level; each level is farther!
  // =========================================================================
  function renderGameView(startLevel = currentLevel) {
    currentView = 'game';
    currentLevel = Math.max(1, Math.floor(Number(startLevel) || 1));
    if (!overlay) return;

    const bestLvl = getBestLevel();

    overlay.innerHTML = `
      <div class="bale0-pop relative w-full max-w-2xl rounded-2xl bg-white border border-slate-200 shadow-2xl p-4 sm:p-5 space-y-3">
        <div class="flex items-start justify-between gap-2">
          <div>
            <div class="flex items-center gap-2 flex-wrap">
              <span class="text-[11px] font-extrabold uppercase tracking-wider text-emerald-600">🎯 Bale 0 · Secret Range</span>
              <span id="bale0-best-badge" class="${bestLvl > 0 ? '' : 'hidden '}text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 border border-amber-300">Best: Lv ${bestLvl}</span>
            </div>
            <h2 class="text-base font-black text-slate-900">Pull-Back Archery Challenge</h2>
            <p class="text-xs text-slate-500">Drag back from the bow and release! Hit <strong>${BALE0_REQUIRED_TEN_HITS} consecutive Gold 10-Rings</strong> to clear each level.</p>
          </div>
          <div class="flex items-center gap-1.5 shrink-0">
            <button type="button" id="bale0-reset-btn"
              class="text-xs font-bold px-2.5 py-1.5 rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-700 cursor-pointer">
              ↻ Restart Lv 1
            </button>
            <button type="button" id="bale0-close" aria-label="Close"
              class="w-8 h-8 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 flex items-center justify-center text-sm font-bold cursor-pointer">
              ✕
            </button>
          </div>
        </div>

        <div class="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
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

        <div class="rounded-2xl border border-slate-200 bg-slate-50 p-1.5 overflow-hidden">
          <canvas id="bale0-canvas" width="600" height="310" class="w-full h-auto block rounded-xl cursor-grab active:cursor-grabbing touch-none"></canvas>
        </div>

        <div class="flex flex-wrap items-center justify-between gap-2">
          <div id="bale0-game-msg" class="text-xs font-semibold text-slate-500 min-h-[20px]">
            Grab the bow on the left, pull back to aim, and release!
          </div>
          <div class="flex items-center gap-2 ml-auto">
            <button type="button" id="bale0-claim-btn"
              class="${hasUnlockedReward ? '' : 'hidden '}px-3.5 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-extrabold shadow-sm cursor-pointer transition">
              🏆 ${getClaimedSecretAvatar() ? 'Secret Avatar' : 'Claim Secret Avatar'}
            </button>
            <button type="button" id="bale0-next-level-btn"
              class="hidden px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-extrabold shadow-sm cursor-pointer transition">
              Next Level →
            </button>
          </div>
        </div>
      </div>
    `;

    overlay.querySelector('#bale0-close').addEventListener('click', closeModal);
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
    const nextLevelBtn = overlay.querySelector('#bale0-next-level-btn');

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

    function startLevel(lvl) {
      currentLevel = Math.max(1, lvl);
      levelCfg = getLevelConfig(currentLevel);
      tenHits = 0;
      arrowsShot = 0;
      levelCleared = false;
      isDragging = false;
      flyingArrow = null;
      stuckArrows = [];
      particles = [];
      pullX = BOW_X;
      pullY = BOW_Y;
      rollRoundConditions();
      updateHud();
      nextLevelBtn.classList.add('hidden');
      if (hasUnlockedReward) claimBtn.classList.remove('hidden');
      msgEl.textContent = currentLevel === 1
        ? 'Grab the bow on the left, pull back to aim, and release!'
        : `Level ${levelCfg.level} (${levelCfg.distanceMeters}m) — target moved farther back!`;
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
                hasUnlockedReward = true;
                const newBest = recordClearedLevel(currentLevel);
                if (bestBadge) {
                  bestBadge.textContent = `Best: Lv ${newBest}`;
                  bestBadge.classList.remove('hidden');
                }
                const nextCfg = getLevelConfig(currentLevel + 1);
                msgEl.innerHTML = `<span class="text-emerald-600 font-bold">🎉 ${BALE0_REQUIRED_TEN_HITS} consecutive 10s! Level ${currentLevel} (${levelCfg.distanceMeters}m) cleared in ${arrowsShot} arrows!</span>`;
                claimBtn.classList.remove('hidden');
                nextLevelBtn.textContent = `Level ${nextCfg.level} (${nextCfg.distanceMeters}m) →`;
                nextLevelBtn.classList.remove('hidden');
              } else {
                msgEl.innerHTML = `<span class="text-amber-600 font-bold">🔥 10-RING STREAK: ${tenHits}/${BALE0_REQUIRED_TEN_HITS}! Target &amp; wind shifted!</span>`;
                setTimeout(() => {
                  if (!levelCleared && currentView === 'game') {
                    stuckArrows = [];
                    rollRoundConditions();
                  }
                }, 700);
              }
            } else {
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

    overlay.querySelector('#bale0-reset-btn').addEventListener('click', () => startLevel(1));
    nextLevelBtn.addEventListener('click', () => startLevel(currentLevel + 1));
    claimBtn.addEventListener('click', () => {
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
      renderClaimView(levelCleared ? currentLevel + 1 : currentLevel);
    });

    startLevel(currentLevel);
    rafId = requestAnimationFrame(stepAndDraw);
  }

  // =========================================================================
  // VIEW 2: 1-OF-3 SECRET AVATAR CLAIM SCREEN
  // =========================================================================
  function renderClaimView(continueLevel = currentLevel + 1) {
    currentView = 'claim';
    if (!overlay) return;

    const alreadyClaimedId = getClaimedSecretAvatar();
    if (alreadyClaimedId) {
      selectedConceptId = alreadyClaimedId;
    }

    const nextCfg = getLevelConfig(continueLevel);

    const cardsHtml = SECRET_AVATAR_IDS.map((id) => {
      const av = SECRET_AVATARS[id];
      const isClaimedCard = alreadyClaimedId === id;
      const isLockedOut = Boolean(alreadyClaimedId && !isClaimedCard);
      const isSelected = selectedConceptId === id;

      return `
        <button type="button" data-secret-id="${id}" ${isLockedOut ? 'disabled' : ''}
          class="bale0-avatar-choice text-center p-3.5 rounded-2xl border-2 transition space-y-2 ${
            isLockedOut
              ? 'border-slate-200 bg-slate-50 opacity-45 cursor-not-allowed'
              : (isSelected
                  ? 'border-amber-500 bg-amber-50/70 shadow-sm cursor-pointer'
                  : 'border-slate-200 bg-white hover:border-amber-300 cursor-pointer')
          }">
          <div class="w-20 h-20 mx-auto rounded-2xl border-2 ${av.borderClass} ${av.bgClass} p-1">
            ${av.svg}
          </div>
          <div>
            <div class="text-xs font-extrabold text-slate-900">${av.emoji} ${av.shortLabel}</div>
            <div class="text-[11px] text-slate-500 mt-0.5">${isClaimedCard ? '✓ Claimed' : (isLockedOut ? '🔒 Locked' : av.traits.split(' • ')[0])}</div>
          </div>
        </button>
      `;
    }).join('');

    const actionLabel = alreadyClaimedId
      ? `Equip ${SECRET_AVATARS[alreadyClaimedId].emoji} ${SECRET_AVATARS[alreadyClaimedId].shortLabel}`
      : `Claim ${SECRET_AVATARS[selectedConceptId].emoji} ${SECRET_AVATARS[selectedConceptId].shortLabel} (1 of 3)`;

    overlay.innerHTML = `
      <div class="bale0-pop relative w-full max-w-lg rounded-2xl bg-white border border-slate-200 shadow-2xl p-5 sm:p-6 space-y-4">
        <button type="button" id="bale0-close" aria-label="Close"
          class="absolute top-3 right-3 w-8 h-8 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 flex items-center justify-center text-sm font-bold cursor-pointer">
          ✕
        </button>

        <div class="text-center space-y-1">
          <div class="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider px-3 py-1 rounded-full bg-amber-100 text-amber-800 border border-amber-300">
            ✨ Bale 0 Champion
          </div>
          <h2 class="text-lg font-black text-slate-900">
            ${alreadyClaimedId ? 'Your Secret Legend Badge' : 'Claim 1 of 3 Secret Avatars'}
          </h2>
          <p class="text-xs text-slate-500">
            ${alreadyClaimedId
              ? 'You already claimed your 1-of-3 secret avatar. Equip it below or keep pushing to farther distances!'
              : 'Choose carefully — each archer can only claim <strong>one</strong> of the 3 secret legends!'}
          </p>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          ${cardsHtml}
        </div>

        <div id="bale0-claim-feedback" class="hidden text-xs font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-xl px-3 py-2 text-center"></div>

        <div class="flex items-center justify-end gap-2 pt-1 flex-wrap">
          <button type="button" id="bale0-keep-playing"
            class="px-3.5 py-2 rounded-xl border border-emerald-300 bg-emerald-50 hover:bg-emerald-100 text-xs font-bold text-emerald-800 cursor-pointer">
            🎯 Play Level ${nextCfg.level} (${nextCfg.distanceMeters}m)
          </button>
          <button type="button" id="bale0-confirm-claim"
            class="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-extrabold shadow-sm cursor-pointer transition">
            ${actionLabel}
          </button>
        </div>
      </div>
    `;

    overlay.querySelector('#bale0-close').addEventListener('click', closeModal);
    overlay.querySelector('#bale0-keep-playing').addEventListener('click', () => renderGameView(continueLevel));

    const confirmBtn = overlay.querySelector('#bale0-confirm-claim');
    const feedbackEl = overlay.querySelector('#bale0-claim-feedback');

    if (!alreadyClaimedId) {
      overlay.querySelectorAll('.bale0-avatar-choice').forEach((btn) => {
        btn.addEventListener('click', () => {
          selectedConceptId = btn.dataset.secretId;
          renderClaimView(continueLevel);
        });
      });
    }

    confirmBtn.addEventListener('click', () => {
      const chosenId = alreadyClaimedId || selectedConceptId;
      const res = alreadyClaimedId
        ? { claimed: false, avatarId: alreadyClaimedId, alreadyClaimed: true }
        : claimSecretAvatar(chosenId);

      const finalId = res.avatarId || chosenId;
      if (typeof onClaimAvatar === 'function' && finalId) {
        onClaimAvatar(finalId);
      }

      const av = SECRET_AVATARS[finalId];
      feedbackEl.textContent = `${av.emoji} ${av.shortLabel} equipped! Submit or update your RSVP to save it to the league roster.`;
      feedbackEl.classList.remove('hidden');
      confirmBtn.textContent = 'Done';
      confirmBtn.onclick = closeModal;

      if (res.claimed) {
        overlay.querySelectorAll('.bale0-avatar-choice').forEach((btn) => {
          if (btn.dataset.secretId !== finalId) {
            btn.disabled = true;
            btn.className = 'bale0-avatar-choice text-center p-3.5 rounded-2xl border-2 border-slate-200 bg-slate-50 opacity-45 cursor-not-allowed space-y-2';
          }
        });
      }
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
