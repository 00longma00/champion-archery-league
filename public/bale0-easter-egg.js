// Bale 0 Secret Easter Egg:
//   1. Triggered by a hidden punctuation dot in the top Event Banner on index.html.
//   2. Opens a completely wordless 6-color sum PIN vault (Red=8, Blue=6, Black=4, White=2; no Gold).
//   3. Unlocks an Angry Birds–style pull-back archery mini-game (goal: 3 Gold 10-ring hits).
//   4. Winning lets the archer claim ONE out of 3 secret legend avatars (permanent choice).

import { SECRET_AVATAR_IDS, isSecretAvatar } from './archer-avatars.js?v=20261212';
import { SECRET_AVATARS } from './avatar-themes.js?v=20261212';

export const BALE0_CLAIMED_STORAGE_KEY = 'cal_bale0_claimed_avatar_v1';
export const BALE0_PUZZLE_LENGTH = 6;
export const BALE0_REQUIRED_TEN_HITS = 3;

// Non-gold World Archery target colors only (avoids 9-vs-10 ambiguity on Gold).
export const BALE0_COLOR_DEFS = [
  { id: 'red',   name: 'Red',   value: 8, bg: '#dc2626', border: '#991b1b' },
  { id: 'blue',  name: 'Blue',  value: 6, bg: '#2563eb', border: '#1d4ed8' },
  { id: 'black', name: 'Black', value: 4, bg: '#1e293b', border: '#64748b' },
  { id: 'white', name: 'White', value: 2, bg: '#f8fafc', border: '#94a3b8' }
];

export function computeColorSumPin(colors = []) {
  const total = colors.reduce((sum, item) => sum + (Number(item?.value) || 0), 0);
  return String(total).padStart(2, '0');
}

export function generateColorSumPuzzle(random = Math.random) {
  let colors = [];
  for (let attempt = 0; attempt < 25; attempt++) {
    colors = [];
    for (let i = 0; i < BALE0_PUZZLE_LENGTH; i++) {
      const idx = Math.min(BALE0_COLOR_DEFS.length - 1, Math.floor(random() * BALE0_COLOR_DEFS.length));
      colors.push(BALE0_COLOR_DEFS[idx]);
    }
    const distinct = new Set(colors.map((c) => c.id)).size;
    // Always 6 items from 4 colors => guaranteed repeated colors; prefer 3+ distinct colors for variety.
    if (distinct >= 3) break;
  }
  return {
    colors,
    answer: computeColorSumPin(colors)
  };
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
    @keyframes bale0-shake {
      0%, 100% { transform: translateX(0); }
      20% { transform: translateX(-6px); }
      40% { transform: translateX(6px); }
      60% { transform: translateX(-4px); }
      80% { transform: translateX(4px); }
    }
    @keyframes bale0-pop {
      0% { transform: scale(0.95); opacity: 0; }
      100% { transform: scale(1); opacity: 1; }
    }
    .bale0-shake { animation: bale0-shake 0.36s ease-in-out; }
    .bale0-pop { animation: bale0-pop 0.22s ease-out forwards; }
  `;
  document.head.appendChild(style);
}

export function initBale0EasterEgg({ triggerEl, onClaimAvatar } = {}) {
  if (typeof document === 'undefined' || !triggerEl) return null;
  ensureStyles();

  let overlay = null;
  let currentView = 'vault'; // 'vault' | 'game' | 'claim'
  let puzzle = generateColorSumPuzzle();
  let enteredPin = '';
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
      return;
    }
    if (currentView !== 'vault') return;
    if (e.key >= '0' && e.key <= '9') {
      e.preventDefault();
      pushPinDigit(e.key);
    } else if (e.key === 'Backspace') {
      e.preventDefault();
      enteredPin = enteredPin.slice(0, -1);
      renderVaultPin();
    }
  }

  document.addEventListener('keydown', handleKeyDown);

  function openModal() {
    if (overlay) closeModal();
    puzzle = generateColorSumPuzzle();
    enteredPin = '';
    currentView = 'vault';

    overlay = document.createElement('div');
    overlay.id = 'bale0-modal-overlay';
    overlay.className = 'fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-4 bg-slate-950/75 backdrop-blur-sm';
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) closeModal();
    });

    document.body.appendChild(overlay);
    renderVaultView();
  }

  // =========================================================================
  // VIEW 1: COMPLETELY WORDLESS / HINTLESS 6-COLOR SUM PIN VAULT
  // =========================================================================
  function renderVaultView() {
    currentView = 'vault';
    if (!overlay) return;
    overlay.innerHTML = `
      <div class="bale0-pop relative w-full max-w-sm rounded-2xl bg-white border border-slate-200 shadow-2xl p-6 space-y-5">
        <button type="button" id="bale0-close" aria-label="Close"
          class="absolute top-3 right-3 w-8 h-8 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 flex items-center justify-center text-sm font-bold cursor-pointer transition">
          ✕
        </button>

        <div class="flex items-center justify-center pt-1">
          <div id="bale0-lock-icon" class="w-11 h-11 rounded-full bg-slate-100 border border-slate-200 flex items-center justify-center text-lg">
            🔒
          </div>
        </div>

        <div id="bale0-color-grid" class="grid grid-cols-3 gap-3.5 max-w-[200px] mx-auto justify-items-center py-1">
          ${puzzle.colors.map((c) => `
            <div class="w-11 h-11 rounded-full shadow-sm" style="background:${c.bg}; border: 2px solid ${c.border};"></div>
          `).join('')}
        </div>

        <div id="bale0-pin-boxes" class="grid grid-cols-2 gap-3 max-w-[156px] mx-auto">
          <div class="bale0-pin-slot h-14 rounded-xl border-2 border-slate-300 bg-slate-50 flex items-center justify-center text-2xl font-mono font-extrabold text-slate-900 transition"></div>
          <div class="bale0-pin-slot h-14 rounded-xl border-2 border-slate-300 bg-slate-50 flex items-center justify-center text-2xl font-mono font-extrabold text-slate-900 transition"></div>
        </div>

        <div class="grid grid-cols-3 gap-2 max-w-[250px] mx-auto">
          ${['1','2','3','4','5','6','7','8','9'].map((d) => `
            <button type="button" data-digit="${d}"
              class="bale0-key py-2.5 rounded-xl border border-slate-200 bg-slate-50 hover:bg-amber-50 hover:border-amber-400 font-mono font-bold text-sm text-slate-900 cursor-pointer transition">${d}</button>
          `).join('')}
          <button type="button" id="bale0-pin-clear"
            class="py-2.5 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 text-xs font-bold text-slate-500 cursor-pointer transition">✕</button>
          <button type="button" data-digit="0"
            class="bale0-key py-2.5 rounded-xl border border-slate-200 bg-slate-50 hover:bg-amber-50 hover:border-amber-400 font-mono font-bold text-sm text-slate-900 cursor-pointer transition">0</button>
          <button type="button" id="bale0-pin-back"
            class="py-2.5 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 text-xs font-bold text-slate-500 cursor-pointer transition">⌫</button>
        </div>
      </div>
    `;

    overlay.querySelector('#bale0-close').addEventListener('click', closeModal);
    overlay.querySelectorAll('.bale0-key').forEach((btn) => {
      btn.addEventListener('click', () => pushPinDigit(btn.dataset.digit));
    });
    overlay.querySelector('#bale0-pin-clear').addEventListener('click', () => {
      enteredPin = '';
      renderVaultPin();
    });
    overlay.querySelector('#bale0-pin-back').addEventListener('click', () => {
      enteredPin = enteredPin.slice(0, -1);
      renderVaultPin();
    });
  }

  function renderVaultPin(flashColor = '') {
    if (!overlay) return;
    const slots = overlay.querySelectorAll('.bale0-pin-slot');
    slots.forEach((slot, i) => {
      slot.textContent = enteredPin[i] || '';
      slot.style.borderColor = flashColor || (enteredPin[i] ? '#f59e0b' : '');
    });
  }

  function pushPinDigit(d) {
    if (enteredPin.length >= 2) return;
    enteredPin += d;
    renderVaultPin();
    if (enteredPin.length === 2) {
      if (enteredPin === puzzle.answer) {
        const lockEl = overlay?.querySelector('#bale0-lock-icon');
        if (lockEl) lockEl.textContent = '🔓';
        renderVaultPin('#22c55e');
        setTimeout(() => {
          enteredPin = '';
          renderGameView();
        }, 480);
      } else {
        renderVaultPin('#ef4444');
        const boxes = overlay?.querySelector('#bale0-pin-boxes');
        if (boxes) {
          boxes.classList.remove('bale0-shake');
          void boxes.offsetWidth;
          boxes.classList.add('bale0-shake');
        }
        setTimeout(() => {
          enteredPin = '';
          renderVaultPin();
        }, 450);
      }
    }
  }

  // =========================================================================
  // VIEW 2: ANGRY BIRDS–STYLE PULL-BACK ARCHERY MINI-GAME
  // Goal: Land in the Gold 10-Ring 3 times
  // =========================================================================
  function renderGameView() {
    currentView = 'game';
    if (!overlay) return;
    overlay.innerHTML = `
      <div class="bale0-pop relative w-full max-w-2xl rounded-2xl bg-white border border-slate-200 shadow-2xl p-4 sm:p-5 space-y-3">
        <div class="flex items-start justify-between gap-2">
          <div>
            <div class="text-[11px] font-extrabold uppercase tracking-wider text-emerald-600">🎯 Bale 0 · Secret Range</div>
            <h2 class="text-base font-black text-slate-900">Pull-Back Archery Challenge</h2>
            <p class="text-xs text-slate-500">Drag back from the bow and release! Hit the <strong>Gold 10-Ring ${BALE0_REQUIRED_TEN_HITS} times</strong> to claim a secret avatar.</p>
          </div>
          <div class="flex items-center gap-1.5 shrink-0">
            <button type="button" id="bale0-reset-btn"
              class="text-xs font-bold px-2.5 py-1.5 rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-700 cursor-pointer">
              ↻ Reset
            </button>
            <button type="button" id="bale0-close" aria-label="Close"
              class="w-8 h-8 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 flex items-center justify-center text-sm font-bold cursor-pointer">
              ✕
            </button>
          </div>
        </div>

        <div class="grid grid-cols-3 gap-2 text-xs">
          <div class="flex items-center justify-between px-3 py-2 rounded-xl bg-slate-50 border border-slate-200">
            <span class="text-slate-500 font-semibold">10-Rings</span>
            <div id="bale0-ten-pips" class="flex items-center gap-1">
              <span class="w-5 h-5 rounded-full border border-slate-300 bg-white text-slate-400 inline-flex items-center justify-center text-[10px] font-black">10</span>
              <span class="w-5 h-5 rounded-full border border-slate-300 bg-white text-slate-400 inline-flex items-center justify-center text-[10px] font-black">10</span>
              <span class="w-5 h-5 rounded-full border border-slate-300 bg-white text-slate-400 inline-flex items-center justify-center text-[10px] font-black">10</span>
            </div>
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

        <div class="rounded-2xl border border-slate-200 bg-slate-50 p-1.5 overflow-hidden">
          <canvas id="bale0-canvas" width="600" height="310" class="w-full h-auto block rounded-xl cursor-grab active:cursor-grabbing touch-none"></canvas>
        </div>

        <div class="flex flex-wrap items-center justify-between gap-2">
          <div id="bale0-game-msg" class="text-xs font-semibold text-slate-500 min-h-[20px]">
            Grab the bow on the left, pull back to aim, and release!
          </div>
          <button type="button" id="bale0-claim-btn"
            class="hidden px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-extrabold shadow-sm cursor-pointer transition">
            🏆 Claim Your Secret Avatar →
          </button>
        </div>
      </div>
    `;

    overlay.querySelector('#bale0-close').addEventListener('click', closeModal);
    const canvas = overlay.querySelector('#bale0-canvas');
    const ctx = canvas.getContext('2d');
    const windReadout = overlay.querySelector('#bale0-wind-readout');
    const arrowsReadout = overlay.querySelector('#bale0-arrows-readout');
    const tenPips = overlay.querySelector('#bale0-ten-pips');
    const msgEl = overlay.querySelector('#bale0-game-msg');
    const claimBtn = overlay.querySelector('#bale0-claim-btn');

    const W = canvas.width;
    const H = canvas.height;
    const GROUND_Y = H - 34;
    const BOW_X = 95;
    const BOW_Y = 205;
    const MAX_PULL = 78;
    const LAUNCH_POWER = 0.215;
    const GRAVITY = 0.26;
    const TARGET_X = 528;
    const TARGET_HALF_H = 56;
    const GOLD_HALF_H = 12;

    let targetY = 178;
    let windAccel = 0;
    let tenHits = 0;
    let arrowsShot = 0;
    let gameWon = false;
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
      windAccel = (Math.random() * 2 - 1) * 0.05;
      if (Math.abs(windAccel) < 0.01) windAccel = windAccel < 0 ? -0.015 : 0.015;
      targetY = 135 + Math.random() * 75;
      const mph = (Math.abs(windAccel) * 95).toFixed(1);
      windReadout.textContent = `${windAccel >= 0 ? '→' : '←'} ${mph} mph`;
    }

    function updateHud() {
      arrowsReadout.textContent = String(arrowsShot);
      const pips = tenPips.children;
      for (let i = 0; i < BALE0_REQUIRED_TEN_HITS; i++) {
        pips[i].className = i < tenHits
          ? 'w-5 h-5 rounded-full bg-yellow-400 border border-amber-600 text-slate-950 inline-flex items-center justify-center text-[10px] font-black shadow-sm'
          : 'w-5 h-5 rounded-full border border-slate-300 bg-white text-slate-400 inline-flex items-center justify-center text-[10px] font-black';
      }
    }

    function resetGame() {
      tenHits = 0;
      arrowsShot = 0;
      gameWon = false;
      isDragging = false;
      flyingArrow = null;
      stuckArrows = [];
      particles = [];
      pullX = BOW_X;
      pullY = BOW_Y;
      rollRoundConditions();
      updateHud();
      claimBtn.classList.add('hidden');
      msgEl.textContent = 'Grab the bow on the left, pull back to aim, and release!';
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
      if (gameWon || flyingArrow) return;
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
      ctx.moveTo(-26, 0);
      ctx.lineTo(6, 0);
      ctx.strokeStyle = highlight ? '#facc15' : '#cbd5e1';
      ctx.lineWidth = 2.4;
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(10, 0);
      ctx.lineTo(3, -3.5);
      ctx.lineTo(3, 3.5);
      ctx.closePath();
      ctx.fillStyle = highlight ? '#d97706' : '#64748b';
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(-22, 0);
      ctx.lineTo(-28, -4.5);
      ctx.moveTo(-22, 0);
      ctx.lineTo(-28, 4.5);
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

        if (prevX < TARGET_X && a.x >= TARGET_X) {
          const t = (TARGET_X - prevX) / Math.max(0.001, a.x - prevX);
          const hitY = prevY + (a.vy * t);
          const offset = Math.abs(hitY - targetY);
          if (offset <= TARGET_HALF_H) {
            const angle = Math.atan2(a.vy, a.vx);
            const isTen = offset <= GOLD_HALF_H;
            stuckArrows.push({ x: TARGET_X, y: hitY, angle, isTen });
            if (stuckArrows.length > 8) stuckArrows.shift();
            flyingArrow = null;

            if (isTen) {
              tenHits++;
              spawnGoldBurst(TARGET_X, hitY);
              updateHud();
              if (tenHits >= BALE0_REQUIRED_TEN_HITS) {
                gameWon = true;
                msgEl.innerHTML = `<span class="text-emerald-600 font-bold">🎉 3× Gold 10-Rings landed in ${arrowsShot} arrows!</span>`;
                claimBtn.classList.remove('hidden');
              } else {
                msgEl.innerHTML = `<span class="text-amber-600 font-bold">🎯 10-RING! (${tenHits}/${BALE0_REQUIRED_TEN_HITS}) — Target &amp; wind shifted!</span>`;
                setTimeout(() => {
                  if (!gameWon && currentView === 'game') {
                    stuckArrows = [];
                    rollRoundConditions();
                  }
                }, 700);
              }
            } else {
              const ringPts = offset <= 23 ? 8 : (offset <= 34 ? 6 : (offset <= 45 ? 4 : 2));
              msgEl.textContent = `Hit the ${ringPts}-ring! Aim for the center Gold 10-ring (${tenHits}/${BALE0_REQUIRED_TEN_HITS}).`;
            }
          }
        } else if (a.y >= GROUND_Y || a.x > W + 40 || a.x < -40) {
          if (a.y >= GROUND_Y) {
            stuckArrows.push({ x: a.x, y: GROUND_Y, angle: Math.atan2(a.vy, a.vx), isTen: false });
            if (stuckArrows.length > 8) stuckArrows.shift();
          }
          flyingArrow = null;
          msgEl.textContent = 'Missed the target — pull back and adjust for the wind!';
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

      ctx.fillStyle = '#bbf7d0';
      ctx.fillRect(0, GROUND_Y, W, H - GROUND_Y);
      ctx.fillStyle = '#22c55e';
      ctx.fillRect(0, GROUND_Y, W, 3);

      // Tripod & Bale
      ctx.strokeStyle = '#92400e';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(TARGET_X + 10, targetY + 20);
      ctx.lineTo(TARGET_X - 8, GROUND_Y);
      ctx.moveTo(TARGET_X + 16, targetY + 20);
      ctx.lineTo(TARGET_X + 34, GROUND_Y);
      ctx.stroke();

      ctx.fillStyle = '#d97706';
      ctx.strokeStyle = '#92400e';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(TARGET_X + 2, targetY - TARGET_HALF_H - 6, 22, (TARGET_HALF_H + 6) * 2, 5);
      ctx.fill();
      ctx.stroke();

      const bands = [
        { halfH: 56, color: '#f8fafc', stroke: '#94a3b8' },
        { halfH: 45, color: '#1e293b', stroke: '#475569' },
        { halfH: 34, color: '#2563eb', stroke: '#1d4ed8' },
        { halfH: 23, color: '#dc2626', stroke: '#991b1b' },
        { halfH: 12, color: '#facc15', stroke: '#ca8a04' }
      ];
      bands.forEach((b) => {
        ctx.fillStyle = b.color;
        ctx.strokeStyle = b.stroke;
        ctx.lineWidth = 1;
        ctx.fillRect(TARGET_X - 5, targetY - b.halfH, 9, b.halfH * 2);
        ctx.strokeRect(TARGET_X - 5, targetY - b.halfH, 9, b.halfH * 2);
      });

      ctx.fillStyle = '#a16207';
      ctx.font = 'bold 12px sans-serif';
      ctx.textAlign = 'left';
      ctx.fillText('10', TARGET_X + 28, targetY + 4);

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
      } else if (!flyingArrow && !gameWon) {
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

    overlay.querySelector('#bale0-reset-btn').addEventListener('click', resetGame);
    claimBtn.addEventListener('click', () => {
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
      renderClaimView();
    });

    resetGame();
    rafId = requestAnimationFrame(stepAndDraw);
  }

  // =========================================================================
  // VIEW 3: 1-OF-3 SECRET AVATAR CLAIM SCREEN
  // =========================================================================
  function renderClaimView() {
    currentView = 'claim';
    if (!overlay) return;

    const alreadyClaimedId = getClaimedSecretAvatar();
    if (alreadyClaimedId) {
      selectedConceptId = alreadyClaimedId;
    }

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
              ? 'You already claimed your 1-of-3 secret avatar. Equip it below and submit your RSVP to show it on the roster!'
              : 'Choose carefully — each archer can only claim <strong>one</strong> of the 3 secret legends!'}
          </p>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          ${cardsHtml}
        </div>

        <div id="bale0-claim-feedback" class="hidden text-xs font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-xl px-3 py-2 text-center"></div>

        <div class="flex items-center justify-end gap-2 pt-1">
          <button type="button" id="bale0-play-again"
            class="px-3.5 py-2 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 text-xs font-bold text-slate-700 cursor-pointer">
            🎯 Play Again
          </button>
          <button type="button" id="bale0-confirm-claim"
            class="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-extrabold shadow-sm cursor-pointer transition">
            ${actionLabel}
          </button>
        </div>
      </div>
    `;

    overlay.querySelector('#bale0-close').addEventListener('click', closeModal);
    overlay.querySelector('#bale0-play-again').addEventListener('click', renderGameView);

    const confirmBtn = overlay.querySelector('#bale0-confirm-claim');
    const feedbackEl = overlay.querySelector('#bale0-claim-feedback');

    if (!alreadyClaimedId) {
      overlay.querySelectorAll('.bale0-avatar-choice').forEach((btn) => {
        btn.addEventListener('click', () => {
          selectedConceptId = btn.dataset.secretId;
          renderClaimView();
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

      // Re-lock the other 2 cards immediately if this was the first claim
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
