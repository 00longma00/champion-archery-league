// Shared modern loading transition UI (Shimmer Skeletons, WA-colored Top
// Progress Bar, smooth content reveal, and localStorage Stale-While-Revalidate
// cache) for Champion Archery League (index.html, scoring.html, message-board.js).

export const CACHE_PREFIX = 'cal_swr_v1:';
export const DEFAULT_CACHE_TTL_MS = 24 * 60 * 60 * 1000; // 24 hours

function getStorage(customStorage) {
  if (customStorage) return customStorage;
  try {
    return typeof globalThis !== 'undefined' && globalThis.localStorage ? globalThis.localStorage : null;
  } catch {
    return null;
  }
}

export function readCache(key, { maxAgeMs = DEFAULT_CACHE_TTL_MS, nowMs = Date.now(), storage = null } = {}) {
  const store = getStorage(storage);
  if (!store || !key) return null;
  try {
    const raw = store.getItem(CACHE_PREFIX + key);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object' || !('data' in parsed)) return null;
    const savedAt = Number(parsed.savedAt) || 0;
    if (maxAgeMs > 0 && nowMs - savedAt > maxAgeMs) {
      store.removeItem(CACHE_PREFIX + key);
      return null;
    }
    return parsed.data;
  } catch {
    return null;
  }
}

export function writeCache(key, data, { nowMs = Date.now(), storage = null } = {}) {
  const store = getStorage(storage);
  if (!store || !key) return false;
  try {
    store.setItem(CACHE_PREFIX + key, JSON.stringify({ savedAt: nowMs, data }));
    return true;
  } catch {
    // Ignore quota exceeded / private browsing errors
    return false;
  }
}

export function clearCache(key, { storage = null } = {}) {
  const store = getStorage(storage);
  if (!store || !key) return;
  try {
    store.removeItem(CACHE_PREFIX + key);
  } catch {
    // Ignore storage errors
  }
}

// ============================================================================
// SKELETON MARKUP BUILDERS (Pure HTML strings, matching site daylight theme)
// ============================================================================

export function buildRosterSkeletonHtml(count = 4) {
  const n = Math.max(1, Math.min(12, Math.floor(Number(count) || 4)));
  const rows = [];
  for (let i = 0; i < n; i++) {
    const nameWidth = i % 2 === 0 ? 'w-28' : 'w-24';
    const subWidth = i % 2 === 0 ? 'w-20' : 'w-16';
    rows.push(`
      <div class="flex items-center justify-between py-2.5 px-1" aria-hidden="true">
        <div class="flex items-center gap-3 min-w-0">
          <div class="w-9 h-9 rounded-full cal-skel shrink-0"></div>
          <div class="space-y-1.5 min-w-0">
            <div class="h-3.5 ${nameWidth} rounded cal-skel"></div>
            <div class="h-2.5 ${subWidth} rounded cal-skel"></div>
          </div>
        </div>
        <div class="h-5 w-16 rounded-full cal-skel shrink-0"></div>
      </div>
    `);
  }
  return `<div class="divide-y divide-slate-200/80" role="status" aria-label="Loading roster">${rows.join('')}</div>`;
}

export function buildMessageBoardSkeletonHtml(count = 2) {
  const n = Math.max(1, Math.min(6, Math.floor(Number(count) || 2)));
  const rows = [];
  for (let i = 0; i < n; i++) {
    const line2 = i % 2 === 0 ? 'w-4/5' : 'w-3/5';
    rows.push(`
      <div class="rounded-xl border border-slate-200 bg-slate-50/70 p-3 flex items-start gap-2.5" aria-hidden="true">
        <div class="w-7 h-7 rounded-full cal-skel shrink-0 mt-0.5"></div>
        <div class="flex-1 space-y-2 min-w-0">
          <div class="flex items-center justify-between gap-2">
            <div class="h-3 w-24 rounded cal-skel"></div>
            <div class="h-2.5 w-12 rounded cal-skel"></div>
          </div>
          <div class="h-3 w-full rounded cal-skel"></div>
          <div class="h-3 ${line2} rounded cal-skel"></div>
        </div>
      </div>
    `);
  }
  return `<div class="space-y-2" role="status" aria-label="Loading messages">${rows.join('')}</div>`;
}

export function buildHubEventsSkeletonHtml(count = 4) {
  const n = Math.max(1, Math.min(10, Math.floor(Number(count) || 4)));
  const cards = [];
  for (let i = 0; i < n; i++) {
    const titleWidth = i % 2 === 0 ? 'w-48' : 'w-40';
    cards.push(`
      <div class="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm space-y-3" aria-hidden="true">
        <div class="flex items-start justify-between gap-3">
          <div class="space-y-2 flex-1 min-w-0">
            <div class="h-4 ${titleWidth} max-w-full rounded cal-skel"></div>
            <div class="flex items-center gap-2">
              <div class="h-3.5 w-20 rounded cal-skel"></div>
              <div class="h-3.5 w-24 rounded cal-skel"></div>
            </div>
          </div>
          <div class="h-6 w-16 rounded-full cal-skel shrink-0"></div>
        </div>
        <div class="flex items-center justify-between pt-2 border-t border-slate-100">
          <div class="flex items-center gap-2">
            <div class="h-3 w-16 rounded cal-skel"></div>
            <div class="h-3 w-20 rounded cal-skel"></div>
          </div>
          <div class="h-7 w-20 rounded-lg cal-skel"></div>
        </div>
      </div>
    `);
  }
  return `<div class="space-y-3" role="status" aria-label="Loading events">${cards.join('')}</div>`;
}

export function buildAnalyticsSkeletonHtml() {
  return `
    <div class="space-y-4" role="status" aria-label="Loading analytics" aria-hidden="true">
      <div class="grid grid-cols-2 sm:grid-cols-4 gap-3">
        ${[1, 2, 3, 4].map(() => `
          <div class="rounded-xl border border-slate-200 bg-white p-3.5 space-y-2 shadow-sm">
            <div class="h-2.5 w-16 rounded cal-skel"></div>
            <div class="h-6 w-20 rounded cal-skel"></div>
            <div class="h-2.5 w-14 rounded cal-skel"></div>
          </div>
        `).join('')}
      </div>
      <div class="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm space-y-3">
        <div class="flex items-center justify-between">
          <div class="h-4 w-36 rounded cal-skel"></div>
          <div class="h-6 w-24 rounded-lg cal-skel"></div>
        </div>
        <div class="h-44 w-full rounded-xl cal-skel"></div>
      </div>
    </div>
  `;
}

// ============================================================================
// BROWSER STYLES, TOP PROGRESS BAR, SYNC PILL & REVEAL ANIMATION
// ============================================================================

const STYLE_ID = 'cal-loading-ui-styles';
const TOP_BAR_ID = 'cal-top-progress-wrap';
const SYNC_PILL_ID = 'cal-global-sync-pill';

export function injectLoadingStyles(doc = typeof document !== 'undefined' ? document : null) {
  if (!doc || !doc.head) return;
  if (doc.getElementById(STYLE_ID)) return;
  const style = doc.createElement('style');
  style.id = STYLE_ID;
  style.textContent = `
    @keyframes calShimmer {
      0% { background-position: -200% 0; }
      100% { background-position: 200% 0; }
    }
    .cal-skel {
      background: linear-gradient(90deg, #e2e8f0 25%, #f1f5f9 50%, #e2e8f0 75%);
      background-size: 200% 100%;
      animation: calShimmer 1.35s ease-in-out infinite;
    }
    @keyframes calRevealIn {
      from { opacity: 0; transform: translateY(5px); }
      to { opacity: 1; transform: translateY(0); }
    }
    .cal-reveal {
      animation: calRevealIn 0.28s cubic-bezier(0.16, 1, 0.3, 1) both;
    }
    @keyframes calSwrFlash {
      0% { box-shadow: 0 0 0 2px rgba(245, 158, 11, 0.45); }
      100% { box-shadow: 0 0 0 0 rgba(245, 158, 11, 0); }
    }
    .cal-swr-flash {
      animation: calSwrFlash 1.1s ease-out;
    }
    #${TOP_BAR_ID} {
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      height: 3px;
      z-index: 9999;
      pointer-events: none;
      opacity: 0;
      transition: opacity 0.25s ease;
    }
    #${TOP_BAR_ID}.cal-active {
      opacity: 1;
    }
    #${TOP_BAR_ID} .cal-top-bar-fill {
      height: 100%;
      width: 0%;
      border-radius: 0 9999px 9999px 0;
      background: linear-gradient(90deg, #facc15 0%, #ef4444 50%, #0ea5e9 100%);
      box-shadow: 0 0 8px rgba(245, 158, 11, 0.45);
      transition: width 0.22s cubic-bezier(0.22, 1, 0.36, 1);
    }
    #${SYNC_PILL_ID} {
      position: fixed;
      bottom: 14px;
      right: 14px;
      z-index: 9990;
      display: inline-flex;
      align-items: center;
      gap: 7px;
      padding: 6px 12px;
      border-radius: 9999px;
      font-size: 11px;
      font-weight: 700;
      color: #92400e;
      background: rgba(255, 251, 235, 0.96);
      border: 1px solid #fcd34d;
      box-shadow: 0 6px 18px -4px rgba(15, 23, 42, 0.14);
      backdrop-filter: blur(6px);
      pointer-events: none;
      opacity: 0;
      transform: translateY(8px);
      transition: opacity 0.2s ease, transform 0.2s ease;
    }
    #${SYNC_PILL_ID}.cal-visible {
      opacity: 1;
      transform: translateY(0);
    }
    #${SYNC_PILL_ID} .cal-sync-dot {
      width: 7px;
      height: 7px;
      border-radius: 9999px;
      background: #f59e0b;
      animation: calDotPulse 1.1s ease-in-out infinite;
    }
    @keyframes calDotPulse {
      0%, 100% { transform: scale(1); opacity: 1; }
      50% { transform: scale(0.65); opacity: 0.45; }
    }
    .cal-view-loading {
      opacity: 0.55;
      pointer-events: none;
      transition: opacity 0.18s ease;
    }
    @media (prefers-reduced-motion: reduce) {
      .cal-skel, .cal-reveal, .cal-swr-flash, #${SYNC_PILL_ID} .cal-sync-dot {
        animation: none !important;
      }
      #${TOP_BAR_ID}, #${TOP_BAR_ID} .cal-top-bar-fill, #${SYNC_PILL_ID} {
        transition: none !important;
      }
    }
  `;
  doc.head.appendChild(style);
}

export function createProgressController({ doc = typeof document !== 'undefined' ? document : null } = {}) {
  let activeCount = 0;
  let trickleTimer = null;
  let hideTimer = null;
  let currentWidth = 0;

  function ensureElements() {
    if (!doc || !doc.body) return { wrap: null, fill: null };
    injectLoadingStyles(doc);
    let wrap = doc.getElementById(TOP_BAR_ID);
    if (!wrap) {
      wrap = doc.createElement('div');
      wrap.id = TOP_BAR_ID;
      wrap.setAttribute('aria-hidden', 'true');
      wrap.innerHTML = '<div class="cal-top-bar-fill"></div>';
      doc.body.appendChild(wrap);
    }
    return { wrap, fill: wrap.querySelector('.cal-top-bar-fill') };
  }

  function start() {
    activeCount += 1;
    const { wrap, fill } = ensureElements();
    if (!wrap || !fill) return activeCount;

    if (hideTimer) {
      clearTimeout(hideTimer);
      hideTimer = null;
    }

    if (activeCount === 1) {
      currentWidth = 14;
      fill.style.width = `${currentWidth}%`;
      wrap.classList.add('cal-active');

      if (trickleTimer) clearInterval(trickleTimer);
      trickleTimer = setInterval(() => {
        if (currentWidth < 88) {
          const step = currentWidth < 50 ? 9 : currentWidth < 75 ? 4 : 1.5;
          currentWidth = Math.min(88, currentWidth + step);
          fill.style.width = `${currentWidth}%`;
        }
      }, 220);
    }
    return activeCount;
  }

  function done() {
    activeCount = Math.max(0, activeCount - 1);
    if (activeCount > 0) return activeCount;

    if (trickleTimer) {
      clearInterval(trickleTimer);
      trickleTimer = null;
    }

    const { wrap, fill } = ensureElements();
    if (!wrap || !fill) return activeCount;

    currentWidth = 100;
    fill.style.width = '100%';
    hideTimer = setTimeout(() => {
      wrap.classList.remove('cal-active');
      setTimeout(() => {
        if (activeCount === 0) {
          currentWidth = 0;
          fill.style.width = '0%';
        }
      }, 260);
    }, 140);
    return activeCount;
  }

  async function track(promiseOrFn) {
    start();
    try {
      return typeof promiseOrFn === 'function' ? await promiseOrFn() : await promiseOrFn;
    } finally {
      done();
    }
  }

  function getActiveCount() {
    return activeCount;
  }

  return { start, done, track, getActiveCount };
}

export const topProgress = createProgressController();

export function setSyncPill(visible, label = 'Syncing latest...', doc = typeof document !== 'undefined' ? document : null) {
  if (!doc || !doc.body) return;
  injectLoadingStyles(doc);
  let pill = doc.getElementById(SYNC_PILL_ID);
  if (!pill) {
    pill = doc.createElement('div');
    pill.id = SYNC_PILL_ID;
    pill.setAttribute('role', 'status');
    pill.setAttribute('aria-live', 'polite');
    pill.innerHTML = '<span class="cal-sync-dot"></span><span class="cal-sync-text"></span>';
    doc.body.appendChild(pill);
  }
  const textEl = pill.querySelector('.cal-sync-text');
  if (textEl && label) textEl.textContent = label;
  if (visible) {
    pill.classList.add('cal-visible');
  } else {
    pill.classList.remove('cal-visible');
  }
}

export function animateReveal(el) {
  if (!el || !el.classList) return;
  el.classList.remove('cal-reveal');
  // Force reflow so repeated reveals re-trigger smoothly
  void el.offsetWidth;
  el.classList.add('cal-reveal');
}

export function flashUpdated(el) {
  if (!el || !el.classList) return;
  el.classList.remove('cal-swr-flash');
  void el.offsetWidth;
  el.classList.add('cal-swr-flash');
}
