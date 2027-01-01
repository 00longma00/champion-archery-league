// Extensible seasonal website theme engine (browser ES module, shared by
// index.html and scoring.html).
//
// Synced with ACTIVE_AVATAR_THEME in archer-avatars.js so changing one flag
// switches or reverts both the website theme and all archer avatars together.
//
// To add a future seasonal theme (e.g. 'lunar_new_year', 'halloween'), add an
// entry to SITE_THEMES and point ACTIVE_AVATAR_THEME (or ACTIVE_SITE_THEME) at
// its key—no layout edits are required in index.html or scoring.html.

import { ACTIVE_AVATAR_THEME } from './archer-avatars.js?v=20261226';

export const ACTIVE_SITE_THEME = ACTIVE_AVATAR_THEME;

// Pacific Standard Time (PST, UTC-8) timeline for the NYC 2027 Times Square ball drop.
export const NYC2027_TIMELINE = {
  WEEK_START: Date.UTC(2026, 11, 26, 8, 0, 0),   // Dec 26, 2026 00:00 PST
  NYE_RAISE: Date.UTC(2027, 0, 1, 2, 0, 0),      // Dec 31, 2026 18:00 PST (ball raised)
  FINAL_MINUTE: Date.UTC(2027, 0, 1, 7, 59, 0),  // Dec 31, 2026 23:59:00 PST
  FINAL_TEN: Date.UTC(2027, 0, 1, 7, 59, 50),    // Dec 31, 2026 23:59:50 PST
  MIDNIGHT: Date.UTC(2027, 0, 1, 8, 0, 0),       // Jan 1, 2027 00:00:00 PST
  REPLAY_DURATION_SEC: 10,
  DROP_SEEN_STORAGE_KEY: 'cal_nyc2027_drop_seen_pst'
};

const CORNER_DECORATIONS = {
  pine_holly: (transform = 'none') => `
    <svg viewBox="0 0 56 56" class="site-theme-corner" style="transform:${transform};" aria-hidden="true">
      <path d="M4 6 Q20 10 38 6" stroke="#166534" stroke-width="4" stroke-linecap="round" fill="none"/>
      <path d="M6 4 Q10 20 6 38" stroke="#15803d" stroke-width="4" stroke-linecap="round" fill="none"/>
      <path d="M6 6 Q18 18 28 24" stroke="#16a34a" stroke-width="3.2" stroke-linecap="round" fill="none"/>
      <path d="M16 7 L20 2 M24 8 L29 3 M7 16 L2 20 M8 24 L3 29" stroke="#15803d" stroke-width="2" stroke-linecap="round"/>
      <circle cx="13" cy="13" r="4.2" fill="#dc2626"/>
      <circle cx="19" cy="11" r="3.4" fill="#ef4444"/>
      <circle cx="11" cy="19" r="3.4" fill="#b91c1c"/>
      <circle cx="12" cy="12" r="1.1" fill="#fecaca"/>
      <circle cx="18" cy="10" r="0.9" fill="#fecaca"/>
      <circle cx="26" cy="22" r="2.6" fill="#facc15" stroke="#b45309" stroke-width="0.6"/>
    </svg>`
};

export const SITE_THEMES = {
  default: {
    id: 'default',
    label: 'Classic Daylight',
    headerPillText: '',
    rsvpIcon: '🏹',
    perimeterLights: null,
    particles: null
  },
  christmas: {
    id: 'christmas',
    label: 'Holiday Edition',
    headerPillText: '🎄 Holiday Edition',
    headerPillBg: '#fef2f2',
    headerPillTextColor: '#b91c1c',
    headerPillBorder: '#fecaca',
    rsvpIcon: '🎄',
    bodyBackground:
      'radial-gradient(circle at 12% 0%, rgba(220, 38, 38, 0.08), transparent 36%), ' +
      'radial-gradient(circle at 88% 0%, rgba(22, 163, 74, 0.08), transparent 38%), ' +
      'radial-gradient(circle at 50% 100%, rgba(250, 204, 21, 0.06), transparent 42%), ' +
      '#f6f8f7',
    bannerBackground: 'linear-gradient(135deg, #fffafa 0%, #ffffff 55%, #f2fbf5 100%)',
    bannerBorderColor: '#fecaca',
    bannerStripes: ['#dc2626', '#16a34a', '#facc15', '#dc2626', '#16a34a'],
    crestRingGradient: 'linear-gradient(45deg, #dc2626, #fbbf24, #16a34a)',
    ctaBackground: 'linear-gradient(90deg, #dc2626 0%, #b91c1c 100%)',
    ctaHoverBackground: 'linear-gradient(90deg, #ef4444 0%, #dc2626 100%)',
    ctaTextColor: '#ffffff',
    perimeterLights: {
      spacingPx: 46,
      wireColor: '#14532d',
      corners: 'pine_holly',
      palette: [
        { body: '#ef4444', core: '#fee2e2', halo: '#ef4444', stroke: '#b91c1c' }, // ruby red
        { body: '#facc15', core: '#fefce8', halo: '#f59e0b', stroke: '#ca8a04' }, // warm gold
        { body: '#22c55e', core: '#dcfce7', halo: '#16a34a', stroke: '#15803d' }, // emerald green
        { body: '#38bdf8', core: '#e0f2fe', halo: '#0284c7', stroke: '#0369a1' }, // winter blue
        { body: '#fb923c', core: '#ffedd5', halo: '#f97316', stroke: '#c2410c' }  // warm amber
      ]
    },
    particles: {
      chars: ['❄', '❅', '✦'],
      color: '#93c5fd',
      count: 14
    }
  },
  nyc_2027: {
    id: 'nyc_2027',
    label: 'NYC 2027',
    isDark: true,
    nycScene: true,
    headerPillText: '🗽 NYC 2027',
    headerPillBg: 'rgba(255, 210, 63, 0.14)',
    headerPillTextColor: '#ffd23f',
    headerPillBorder: 'rgba(255, 210, 63, 0.42)',
    rsvpIcon: '🪩',
    bodyBackground: 'linear-gradient(180deg, #040714 0%, #10163c 38%, #161036 72%, #070514 100%)',
    bannerBackground:
      'radial-gradient(circle at 92% 20%, rgba(255, 210, 63, 0.22) 0%, rgba(255, 210, 63, 0.22) 28px, ' +
      'rgba(255, 59, 79, 0.14) 29px, rgba(255, 59, 79, 0.14) 56px, ' +
      'rgba(54, 169, 255, 0.14) 57px, rgba(54, 169, 255, 0.14) 84px, transparent 85px), ' +
      'linear-gradient(135deg, rgba(16, 21, 56, 0.88) 0%, rgba(12, 14, 40, 0.84) 60%, rgba(26, 16, 58, 0.88) 100%)',
    bannerBorderColor: 'rgba(255, 210, 63, 0.34)',
    bannerStripes: ['#ffd23f', '#ff3b4f', '#36a9ff', '#111827', '#f4f4ff'],
    crestRingGradient: 'linear-gradient(45deg, #ffd23f, #ff3b4f, #36a9ff)',
    ctaStyle: 'mirror',
    ctaTextColor: '#0f172a',
    perimeterLights: null,
    particles: null
  }
};

export function getSiteTheme(themeName = ACTIVE_SITE_THEME) {
  return SITE_THEMES[themeName] || SITE_THEMES.default;
}

// Compute real-clock NYC ball drop progress in [0, 1] along the mast.
export function computeNycDropProgress(nowMs, timeline = NYC2027_TIMELINE) {
  if (nowMs <= timeline.WEEK_START) return 0;
  if (nowMs < timeline.NYE_RAISE) {
    return 0.2 * (nowMs - timeline.WEEK_START) / (timeline.NYE_RAISE - timeline.WEEK_START);
  }
  if (nowMs < timeline.FINAL_MINUTE) {
    return 0.2 + 0.2 * (nowMs - timeline.NYE_RAISE) / (timeline.FINAL_MINUTE - timeline.NYE_RAISE);
  }
  if (nowMs < timeline.FINAL_TEN) {
    return 0.4 + 0.15 * (nowMs - timeline.FINAL_MINUTE) / (timeline.FINAL_TEN - timeline.FINAL_MINUTE);
  }
  if (nowMs < timeline.MIDNIGHT) {
    return 0.55 + 0.45 * (nowMs - timeline.FINAL_TEN) / (timeline.MIDNIGHT - timeline.FINAL_TEN);
  }
  return 1;
}

// Format time remaining until Midnight PST, or null once New Year 2027 has arrived.
export function formatNycCountdown(nowMs, timeline = NYC2027_TIMELINE) {
  const left = timeline.MIDNIGHT - nowMs;
  if (left <= 0) return null;
  const totalSec = Math.floor(left / 1000);
  const d = Math.floor(totalSec / 86400);
  const h = Math.floor((totalSec % 86400) / 3600);
  const m = Math.floor((totalSec % 3600) / 60);
  const s = totalSec % 60;
  const hh = String(h).padStart(2, '0');
  const mm = String(m).padStart(2, '0');
  const ss = String(s).padStart(2, '0');
  return (d ? `${d}d ` : '') + `${hh}:${mm}:${ss}`;
}

// Pure state machine for both live countdown before New Year and automatic
// 10-second first-visit drop replay when revisiting after New Year.
export function computeNycDropState({
  nowMs,
  prevMs = null,
  seenDrop = false,
  reduceMotion = false,
  replayElapsedSec = 0,
  timeline = NYC2027_TIMELINE
} = {}) {
  const replayDur = timeline.REPLAY_DURATION_SEC || 10;

  if (nowMs < timeline.MIDNIGHT) {
    const progress = computeNycDropProgress(nowMs, timeline);
    const secsLeft = Math.ceil((timeline.MIDNIGHT - nowMs) / 1000);
    const countingDown = secsLeft >= 1 && secsLeft <= 10;
    const cd = formatNycCountdown(nowMs, timeline) || '00:00:00';
    return {
      mode: 'pre_midnight',
      progress,
      landed: false,
      secsLeft,
      countingDown,
      chipText: `🪩 Ball drops in ${cd}`,
      shouldStartReplay: false,
      shouldPersistSeen: false
    };
  }

  // Live midnight crossing while page was already open
  if (prevMs !== null && prevMs < timeline.MIDNIGHT) {
    return {
      mode: 'landed',
      progress: 1,
      landed: true,
      secsLeft: 0,
      countingDown: false,
      chipText: '🎆 Happy New Year 2027!',
      shouldStartReplay: false,
      shouldPersistSeen: true
    };
  }

  // First visit after New Year: play the full 10-second drop down the mast
  if (!seenDrop && !reduceMotion) {
    const elapsed = Math.max(0, replayElapsedSec);
    if (elapsed < replayDur) {
      const progress = 0.06 + 0.94 * (elapsed / replayDur);
      const secsLeft = Math.max(1, Math.ceil(replayDur - elapsed));
      return {
        mode: 'replay',
        progress,
        landed: false,
        secsLeft,
        countingDown: true,
        chipText: `🪩 Ball drops in 00:00:${String(secsLeft).padStart(2, '0')}`,
        shouldStartReplay: true,
        shouldPersistSeen: false
      };
    }
    return {
      mode: 'landed',
      progress: 1,
      landed: true,
      secsLeft: 0,
      countingDown: false,
      chipText: '🎆 Happy New Year 2027!',
      shouldStartReplay: false,
      shouldPersistSeen: true
    };
  }

  // Returning visitor after New Year (or reduced motion)
  return {
    mode: 'landed',
    progress: 1,
    landed: true,
    secsLeft: 0,
    countingDown: false,
    chipText: '🎆 Happy New Year 2027!',
    shouldStartReplay: false,
    shouldPersistSeen: false
  };
}

function buildFairyStripHorizontal(width, config, flipY, phase = 0) {
  const safeW = Math.max(240, Math.round(width));
  const margin = 16;
  const usable = Math.max(120, safeW - margin * 2);
  const count = Math.max(6, Math.round(usable / (config.spacingPx || 46)));
  const step = usable / count;
  const yWire = flipY ? 18 : 6;
  const ySag = 12;
  const yLight = flipY ? 14 : 10;
  let wire = `M ${margin} ${yWire}`;
  const groups = ['', '', ''];

  for (let i = 0; i < count; i++) {
    const x1 = margin + i * step;
    const x2 = margin + (i + 1) * step;
    const xm = (x1 + x2) / 2;
    wire += ` Q ${xm.toFixed(1)} ${ySag} ${x2.toFixed(1)} ${yWire}`;
    const c = config.palette[(i + phase) % config.palette.length];
    const gIdx = (i + phase) % 3;
    const xStr = xm.toFixed(1);
    groups[gIdx] +=
      `<circle cx="${xStr}" cy="${yLight}" r="10.5" fill="${c.halo}" fill-opacity="0.24"/>` +
      `<circle cx="${xStr}" cy="${yLight}" r="5.2" fill="${c.body}" fill-opacity="0.42"/>` +
      `<circle cx="${xStr}" cy="${yLight}" r="3.1" fill="${c.body}" stroke="${c.stroke}" stroke-width="0.6"/>` +
      `<circle cx="${(xm - 0.8).toFixed(1)}" cy="${(yLight - 0.8).toFixed(1)}" r="1.2" fill="${c.core}" fill-opacity="0.9"/>`;
  }

  const wireSvg =
    `<svg viewBox="0 0 ${safeW} 24" width="${safeW}" height="24" class="site-strand-svg-h" aria-hidden="true">` +
      `<path d="${wire}" fill="none" stroke="${config.wireColor || '#14532d'}" stroke-width="1.4" stroke-opacity="0.65"/>` +
    `</svg>`;
  const bulbLayers = groups
    .map((markup, idx) => markup
      ? `<svg viewBox="0 0 ${safeW} 24" width="${safeW}" height="24" class="site-strand-svg-h site-strand-layer site-twinkle-group site-twinkle-${idx}" aria-hidden="true">${markup}</svg>`
      : '')
    .join('');

  return wireSvg + bulbLayers;
}

function buildFairyStripVertical(height, config, side, phase = 0) {
  const safeH = Math.max(240, Math.round(height));
  const margin = 20;
  const usable = Math.max(120, safeH - margin * 2);
  const count = Math.max(6, Math.round(usable / (config.spacingPx || 46)));
  const step = usable / count;
  const isLeft = side === 'left';
  const xWire = isLeft ? 6 : 18;
  const xSag = 12;
  const xLight = isLeft ? 10 : 14;
  let wire = `M ${xWire} ${margin}`;
  const groups = ['', '', ''];

  for (let i = 0; i < count; i++) {
    const y1 = margin + i * step;
    const y2 = margin + (i + 1) * step;
    const ym = (y1 + y2) / 2;
    wire += ` Q ${xSag} ${ym.toFixed(1)} ${xWire} ${y2.toFixed(1)}`;
    const c = config.palette[(i + phase) % config.palette.length];
    const gIdx = (i + phase) % 3;
    const yStr = ym.toFixed(1);
    groups[gIdx] +=
      `<circle cx="${xLight}" cy="${yStr}" r="10.5" fill="${c.halo}" fill-opacity="0.24"/>` +
      `<circle cx="${xLight}" cy="${yStr}" r="5.2" fill="${c.body}" fill-opacity="0.42"/>` +
      `<circle cx="${xLight}" cy="${yStr}" r="3.1" fill="${c.body}" stroke="${c.stroke}" stroke-width="0.6"/>` +
      `<circle cx="${(xLight - 0.8).toFixed(1)}" cy="${(ym - 0.8).toFixed(1)}" r="1.2" fill="${c.core}" fill-opacity="0.9"/>`;
  }

  const wireSvg =
    `<svg viewBox="0 0 24 ${safeH}" width="24" height="${safeH}" class="site-strand-svg-v" aria-hidden="true">` +
      `<path d="${wire}" fill="none" stroke="${config.wireColor || '#14532d'}" stroke-width="1.4" stroke-opacity="0.65"/>` +
    `</svg>`;
  const bulbLayers = groups
    .map((markup, idx) => markup
      ? `<svg viewBox="0 0 24 ${safeH}" width="24" height="${safeH}" class="site-strand-svg-v site-strand-layer site-twinkle-group site-twinkle-${idx}" aria-hidden="true">${markup}</svg>`
      : '')
    .join('');

  return wireSvg + bulbLayers;
}

// Build full 4-sided perimeter lights + corner garlands sized to exact viewport pixels
// so circular bulbs never stretch or distort across phone/tablet/desktop screens.
export function buildPerimeterLightsMarkup(theme, width = 1024, height = 768) {
  if (!theme || !theme.perimeterLights) return '';
  const cfg = theme.perimeterLights;
  const cornerFn = cfg.corners ? CORNER_DECORATIONS[cfg.corners] : null;
  const cornersHtml = cornerFn
    ? `<div class="site-corner-pos site-corner-tl">${cornerFn('none')}</div>` +
      `<div class="site-corner-pos site-corner-tr">${cornerFn('scaleX(-1)')}</div>` +
      `<div class="site-corner-pos site-corner-bl">${cornerFn('scaleY(-1)')}</div>` +
      `<div class="site-corner-pos site-corner-br">${cornerFn('scale(-1, -1)')}</div>`
    : '';

  return (
    `<div class="site-strand-pos site-strand-top">${buildFairyStripHorizontal(width, cfg, false, 0)}</div>` +
    `<div class="site-strand-pos site-strand-bottom">${buildFairyStripHorizontal(width, cfg, true, 3)}</div>` +
    `<div class="site-strand-pos site-strand-left">${buildFairyStripVertical(height, cfg, 'left', 1)}</div>` +
    `<div class="site-strand-pos site-strand-right">${buildFairyStripVertical(height, cfg, 'right', 2)}</div>` +
    cornersHtml
  );
}

export function buildParticlesMarkup(theme) {
  if (!theme || !theme.particles) return '';
  const { chars, color, count } = theme.particles;
  return Array.from({ length: count }, (_, i) => {
    const left = ((i * 7.1 + 5) % 90).toFixed(1);
    const delay = ((i * 0.85) % 8).toFixed(1);
    const dur = (8.5 + (i % 5) * 1.6).toFixed(1);
    const size = 10 + (i % 3) * 3;
    const ch = chars[i % chars.length];
    return `<span class="site-theme-particle" style="left:${left}%;font-size:${size}px;color:${color};animation-delay:-${delay}s;animation-duration:${dur}s;">${ch}</span>`;
  }).join('');
}

function buildDarkThemeCss(id) {
  const s = `html[data-site-theme="${id}"]`;
  return `
    ${s} body {
      color: #f1f5f9 !important;
      background-attachment: fixed !important;
    }
    ${s} body.nyc-has-hero {
      padding: 0 !important;
    }
    ${s} body.nyc-has-hero > .relative.z-10 {
      padding: 16px 16px 32px;
      max-width: calc(36rem + 32px);
    }
    @media (min-width: 640px) {
      ${s} body.nyc-has-hero > .relative.z-10 {
        padding: 20px 24px 36px;
        max-width: calc(36rem + 48px);
      }
    }

    /* Midnight Glass Surfaces (restoring dark classes over light-theme defaults) */
    ${s} .bg-slate-900\\/95, ${s} .bg-slate-900\\/90, ${s} .bg-slate-900\\/85,
    ${s} .bg-slate-900\\/80, ${s} .bg-slate-900\\/70, ${s} .bg-slate-900\\/60,
    ${s} .bg-slate-900\\/50, ${s} .bg-slate-900\\/40, ${s} .bg-slate-900 {
      background-color: rgba(12, 16, 44, 0.78) !important;
      backdrop-filter: blur(8px);
      -webkit-backdrop-filter: blur(8px);
    }
    ${s} .from-slate-900\\/95.to-slate-950\\/95 {
      --tw-gradient-from: rgba(15, 20, 56, 0.86) !important;
      --tw-gradient-to: rgba(9, 12, 34, 0.88) !important;
      --tw-gradient-stops: var(--tw-gradient-from), var(--tw-gradient-to) !important;
    }
    ${s} .via-slate-900.to-slate-950 {
      --tw-gradient-to: rgba(9, 12, 34, 0.9) !important;
      --tw-gradient-stops: var(--tw-gradient-from), rgba(14, 18, 48, 0.86), var(--tw-gradient-to) !important;
    }
    ${s} .bg-slate-950\\/90, ${s} .bg-slate-950\\/80, ${s} .bg-slate-950\\/70,
    ${s} .bg-slate-950\\/60, ${s} .bg-slate-950 {
      background-color: rgba(7, 10, 28, 0.82) !important;
    }
    ${s} .bg-slate-800\\/90, ${s} .bg-slate-800 {
      background-color: rgba(26, 33, 74, 0.84) !important;
    }
    ${s} .hover\\:bg-slate-900\\/70:hover, ${s} .hover\\:bg-slate-900\\/40:hover,
    ${s} .hover\\:bg-slate-900:hover, ${s} .hover\\:bg-slate-800:hover, ${s} .hover\\:bg-slate-700:hover {
      background-color: rgba(42, 51, 106, 0.9) !important;
    }
    ${s} .border-slate-800\\/90, ${s} .border-slate-800\\/80, ${s} .border-slate-800\\/70, ${s} .border-slate-800 {
      border-color: rgba(148, 163, 255, 0.22) !important;
    }
    ${s} .border-slate-700\\/80, ${s} .border-slate-700 {
      border-color: rgba(148, 163, 255, 0.30) !important;
    }
    ${s} .divide-slate-800\\/80 > :not([hidden]) ~ :not([hidden]),
    ${s} .divide-slate-800\\/70 > :not([hidden]) ~ :not([hidden]) {
      border-color: rgba(148, 163, 255, 0.16) !important;
    }

    /* Typography on Dark Midnight Glass */
    ${s} .text-white { color: #f8fafc !important; }
    ${s} .text-slate-200 { color: #e2e8f0 !important; }
    ${s} .text-slate-300 { color: #cbd5e1 !important; }
    ${s} .text-slate-400 { color: #a5b4fc !important; }
    ${s} .text-slate-500, ${s} .text-slate-600 { color: #94a3b8 !important; }
    ${s} footer .text-slate-700, ${s} footer .text-slate-600 { color: #94a3b8 !important; }
    ${s} .placeholder-slate-500::placeholder { color: #64748b !important; }

    /* Luminous Accents on Dark */
    ${s} .text-amber-400, ${s} .text-amber-300 { color: #ffd23f !important; }
    ${s} .text-yellow-300, ${s} .text-yellow-200 { color: #fde047 !important; }
    ${s} .text-emerald-400, ${s} .text-emerald-300 { color: #6ee7b7 !important; }
    ${s} .text-rose-400, ${s} .text-rose-300 { color: #fda4af !important; }
    ${s} .text-sky-400, ${s} .text-sky-300 { color: #7dd3fc !important; }
    ${s} .text-purple-400, ${s} .text-purple-300 { color: #d8b4fe !important; }
    ${s} .text-pink-400, ${s} .text-pink-300 { color: #f9a8d4 !important; }
    ${s} .text-indigo-400, ${s} .text-indigo-300 { color: #a5b4fc !important; }
    ${s} .text-orange-400, ${s} .text-orange-300 { color: #fdba74 !important; }
    ${s} .text-cyan-400, ${s} .text-cyan-300 { color: #67e8f9 !important; }
    ${s} .text-teal-400, ${s} .text-teal-300 { color: #5eead4 !important; }
    ${s} .text-blue-400, ${s} .text-blue-300 { color: #93c5fd !important; }
    ${s} .text-violet-400, ${s} .text-violet-300 { color: #c4b5fd !important; }
    ${s} .text-fuchsia-400, ${s} .text-fuchsia-300 { color: #f0abfc !important; }
    ${s} .text-lime-400, ${s} .text-lime-300 { color: #bef264 !important; }
    ${s} .text-red-400, ${s} .text-red-300 { color: #fca5a5 !important; }

    /* Tinted Counters & Cards */
    ${s} .bg-emerald-950\\/70, ${s} .bg-emerald-950\\/60, ${s} .bg-emerald-950\\/40,
    ${s} .bg-emerald-950\\/30, ${s} .bg-emerald-950 {
      background-color: rgba(16, 185, 129, 0.14) !important;
      border-color: rgba(16, 185, 129, 0.36) !important;
    }
    ${s} .bg-rose-950\\/60, ${s} .bg-rose-950\\/40, ${s} .bg-rose-950\\/30, ${s} .bg-rose-950 {
      background-color: rgba(244, 63, 94, 0.14) !important;
      border-color: rgba(244, 63, 94, 0.36) !important;
    }
    ${s} .bg-purple-950\\/60, ${s} .bg-purple-950\\/40, ${s} .bg-purple-950\\/30, ${s} .bg-purple-950 {
      background-color: rgba(168, 85, 247, 0.16) !important;
      border-color: rgba(168, 85, 247, 0.36) !important;
    }
    ${s} .bg-amber-950 {
      background-color: rgba(245, 158, 11, 0.16) !important;
      border-color: rgba(251, 191, 36, 0.36) !important;
    }
    ${s} .shadow-2xl, ${s} .shadow-xl, ${s} .shadow-lg {
      box-shadow: 0 12px 32px -6px rgba(0, 0, 0, 0.5), 0 0 0 1px rgba(148, 163, 255, 0.08) !important;
    }
    ${s} select option {
      background-color: #0e1334;
      color: #f8fafc;
    }
    ${s} .cal-skel {
      background: linear-gradient(90deg, rgba(148, 163, 255, 0.12) 25%, rgba(148, 163, 255, 0.24) 50%, rgba(148, 163, 255, 0.12) 75%) !important;
      background-size: 200% 100% !important;
    }
    ${s} #status-badge.bg-slate-100 {
      background-color: rgba(26, 33, 74, 0.72) !important;
      border-color: rgba(148, 163, 255, 0.28) !important;
    }

    /* Avatar Preview & Picker Card (convert light card to midnight glass) */
    ${s} #avatar-preview-card {
      background-color: rgba(15, 20, 54, 0.78) !important;
      border-color: rgba(148, 163, 255, 0.26) !important;
    }
    ${s} #avatar-preview-card .border-slate-200 {
      border-color: rgba(148, 163, 255, 0.2) !important;
    }
    ${s} #live-avatar-name {
      color: #f8fafc !important;
    }
    ${s} #live-avatar-traits {
      color: #a5b4fc !important;
    }
    ${s} #live-avatar-species {
      background-color: rgba(255, 210, 63, 0.16) !important;
      color: #ffd23f !important;
      border-color: rgba(255, 210, 63, 0.4) !important;
    }
    ${s} #avatar-saved-indicator, ${s} #badge-save-status.text-emerald-700 {
      color: #6ee7b7 !important;
    }
    ${s} #badge-save-status {
      color: #cbd5e1 !important;
    }
    ${s} #btn-toggle-avatar-picker {
      background-color: rgba(255, 210, 63, 0.16) !important;
      color: #ffd23f !important;
      border-color: rgba(255, 210, 63, 0.42) !important;
    }
    ${s} #btn-toggle-avatar-picker:hover {
      background-color: rgba(255, 210, 63, 0.26) !important;
      color: #fff3b0 !important;
    }
    ${s} #btn-toggle-avatar-picker #avatar-toggle-icon {
      color: #ffd23f !important;
    }
    ${s} #archer-bow-category {
      background-color: rgba(7, 10, 28, 0.85) !important;
      border-color: rgba(148, 163, 255, 0.3) !important;
      color: #ffd23f !important;
    }
    ${s} #avatar-picker-tabs {
      background-color: rgba(7, 10, 28, 0.72) !important;
      border-color: rgba(148, 163, 255, 0.22) !important;
    }
    ${s} #avatar-picker-tabs button {
      color: #cbd5e1 !important;
    }
    ${s} #avatar-picker-tabs button.bg-white {
      background-color: rgba(255, 210, 63, 0.18) !important;
      color: #ffd23f !important;
      border-color: rgba(255, 210, 63, 0.48) !important;
    }
    ${s} #avatar-picker-buttons button {
      background-color: rgba(18, 24, 62, 0.78) !important;
      border-color: rgba(148, 163, 255, 0.24) !important;
    }
    ${s} #avatar-picker-buttons button:hover {
      background-color: rgba(30, 39, 92, 0.88) !important;
      border-color: rgba(255, 210, 63, 0.45) !important;
    }
    ${s} #avatar-picker-buttons button.bg-amber-50 {
      background-color: rgba(255, 210, 63, 0.18) !important;
      border-color: #ffd23f !important;
    }
    ${s} #avatar-picker-buttons button .text-slate-900 {
      color: #f8fafc !important;
    }
    ${s} #avatar-picker-buttons button .text-amber-700 {
      color: #ffd23f !important;
    }
    ${s} .holiday-new-badge {
      background-color: #ffd23f !important;
      color: #1f1300 !important;
      box-shadow: 0 1px 6px rgba(255, 210, 63, 0.45);
    }

    /* Preserve crisp legibility inside explicitly white modals (Bale 0, Feedback, Backup) */
    ${s} #bale0-card .text-slate-400, ${s} #feature-request-modal .text-slate-400, ${s} #backup-status-modal .text-slate-400 {
      color: #64748b !important;
    }
    ${s} #bale0-card .text-slate-500, ${s} #feature-request-modal .text-slate-500, ${s} #backup-status-modal .text-slate-500 {
      color: #475569 !important;
    }
    ${s} #bale0-card .text-amber-400, ${s} #feature-request-modal .text-amber-400, ${s} #backup-status-modal .text-amber-400 {
      color: #b45309 !important;
    }
    ${s} #bale0-card .text-emerald-400, ${s} #feature-request-modal .text-emerald-400, ${s} #backup-status-modal .text-emerald-400 {
      color: #047857 !important;
    }
    ${s} #bale0-card .text-sky-400, ${s} #feature-request-modal .text-sky-400, ${s} #backup-status-modal .text-sky-400 {
      color: #0369a1 !important;
    }

    /* NYC 2027 Canvas & Manhattan Ball Drop Hero */
    @keyframes nycMirrorSheen {
      0% { background-position: 0 0, 0 0, 0% 0; }
      100% { background-position: 0 0, 0 0, 220% 0; }
    }
    @keyframes nycMsgGlow {
      0%, 100% { box-shadow: 0 0 0 0 rgba(255, 210, 63, 0); }
      50% { box-shadow: 0 0 16px 2px rgba(255, 210, 63, 0.45); }
    }
    @keyframes nycCountPop {
      0% { transform: translateX(-50%) scale(1.38); opacity: 0.45; }
      100% { transform: translateX(-50%) scale(1); opacity: 1; }
    }
    #site-theme-nyc-bg {
      position: fixed;
      inset: 0;
      width: 100%;
      height: 100%;
      z-index: 0;
      pointer-events: none;
      display: block;
    }
    #site-theme-nyc-fx {
      position: fixed;
      inset: 0;
      width: 100%;
      height: 100%;
      z-index: 35;
      pointer-events: none;
      display: block;
    }
    #site-theme-nyc-hero {
      position: relative;
      z-index: 15;
      width: 100%;
      height: 264px;
      overflow: hidden;
      user-select: none;
      -webkit-user-select: none;
      touch-action: manipulation;
      cursor: crosshair;
      border-bottom: 1px solid rgba(148, 163, 255, 0.2);
      background: linear-gradient(180deg, rgba(4, 7, 20, 0.85) 0%, rgba(18, 26, 72, 0.72) 86%, rgba(29, 18, 64, 0.4) 100%);
    }
    @media (min-width: 640px) {
      #site-theme-nyc-hero { height: 292px; }
    }
    #site-theme-nyc-hero-canvas {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      display: block;
      pointer-events: none;
    }
    .nyc-hud-chip {
      position: absolute;
      top: 10px;
      font-size: 11px;
      font-weight: 800;
      letter-spacing: 0.04em;
      padding: 4px 10px;
      border-radius: 9999px;
      pointer-events: none;
      z-index: 3;
      backdrop-filter: blur(6px);
      -webkit-backdrop-filter: blur(6px);
    }
    #nyc-cd-chip {
      left: 10px;
      text-transform: uppercase;
      background: rgba(4, 7, 20, 0.62);
      color: #ffd23f;
      border: 1px solid rgba(255, 210, 63, 0.42);
    }
    #nyc-loc-chip {
      right: 10px;
      background: rgba(4, 7, 20, 0.62);
      color: #e2e8f0;
      border: 1px solid rgba(255, 255, 255, 0.22);
    }
    #nyc-bigcount {
      position: absolute;
      left: 50%;
      top: 72px;
      transform: translateX(-50%);
      font-weight: 900;
      font-size: 56px;
      line-height: 1;
      color: #ffffff;
      pointer-events: none;
      z-index: 4;
      text-shadow: 0 3px 18px rgba(4, 7, 20, 0.92), 0 0 14px rgba(255, 210, 63, 0.95), 0 0 34px rgba(255, 59, 79, 0.65);
    }
    #nyc-bigcount.nyc-hidden { display: none; }
    #nyc-bigcount.nyc-pop { animation: nycCountPop 0.32s cubic-bezier(0.2, 1.3, 0.4, 1); }
    #nyc-tap-msg {
      position: absolute;
      left: 50%;
      bottom: 8px;
      transform: translateX(-50%);
      font-size: 12px;
      font-weight: 800;
      white-space: nowrap;
      pointer-events: none;
      z-index: 4;
      padding: 5px 12px;
      border-radius: 9999px;
      background: rgba(5, 8, 22, 0.76);
      color: #fde68a;
      border: 1px solid rgba(253, 230, 138, 0.5);
      animation: nycMsgGlow 2.2s ease-in-out infinite;
      transition: background 0.25s ease, color 0.25s ease, border-color 0.25s ease, opacity 0.3s ease;
    }
    #nyc-tap-msg.nyc-calm {
      animation: none;
      opacity: 0.85;
      border-color: rgba(253, 230, 138, 0.3);
    }
    #nyc-tap-msg.nyc-hit {
      background: #ffd23f;
      color: #1f1300;
      border-color: #ffd23f;
      opacity: 1;
      animation: none;
    }
    @media (prefers-reduced-motion: reduce) {
      #nyc-tap-msg, #nyc-bigcount { animation: none !important; }
      ${s} [data-theme-submit-btn] { animation: none !important; }
    }
  `;
}

function buildThemeCss(theme) {
  const id = theme.id;
  const stripesCss = (theme.bannerStripes || []).map((color, idx) =>
    `html[data-site-theme="${id}"] .wa-target-bg > .flex.top-0 > div:nth-child(${idx + 1}) { background-color: ${color} !important; }`
  ).join('\n');

  const perimeterPaddingCss = theme.perimeterLights ? `
    html[data-site-theme="${id}"] body {
      padding-left: max(22px, env(safe-area-inset-left));
      padding-right: max(22px, env(safe-area-inset-right));
      padding-top: max(24px, env(safe-area-inset-top));
    }
    @media (min-width: 640px) {
      html[data-site-theme="${id}"] body {
        padding-left: 34px;
        padding-right: 34px;
        padding-top: 32px;
      }
    }` : '';

  const ctaCss = theme.ctaStyle === 'mirror' ? `
    html[data-site-theme="${id}"] [data-theme-submit-btn] {
      background-image:
        repeating-linear-gradient(90deg, rgba(15, 23, 42, 0.16) 0 1px, transparent 1px 10px),
        repeating-linear-gradient(0deg, rgba(15, 23, 42, 0.16) 0 1px, transparent 1px 10px),
        linear-gradient(120deg, #f8fafc 0%, #94a3b8 28%, #ffffff 45%, #cbd5e1 60%, #64748b 80%, #e2e8f0 100%) !important;
      background-size: auto, auto, 220% 100% !important;
      animation: nycMirrorSheen 3.5s linear infinite;
      color: #0f172a !important;
      box-shadow: 0 10px 24px -6px rgba(255, 210, 63, 0.35), 0 0 0 1px rgba(255, 255, 255, 0.45) inset !important;
    }
    html[data-site-theme="${id}"] [data-theme-submit-btn]:hover {
      filter: brightness(1.06);
    }
    html[data-site-theme="${id}"] [data-theme-submit-btn] * {
      color: #0f172a !important;
    }` : (theme.ctaBackground ? `
    html[data-site-theme="${id}"] [data-theme-submit-btn] {
      background-image: ${theme.ctaBackground} !important;
      color: ${theme.ctaTextColor || '#ffffff'} !important;
      box-shadow: 0 8px 18px -4px rgba(220, 38, 38, 0.3) !important;
    }
    html[data-site-theme="${id}"] [data-theme-submit-btn]:hover {
      background-image: ${theme.ctaHoverBackground || theme.ctaBackground} !important;
    }
    html[data-site-theme="${id}"] [data-theme-submit-btn] * {
      color: ${theme.ctaTextColor || '#ffffff'} !important;
    }` : '');

  return `
    @keyframes siteSnowFall {
      0% { transform: translate3d(0, -16px, 0); opacity: 0; }
      12% { opacity: 0.65; }
      88% { opacity: 0.5; }
      100% { transform: translate3d(18px, 104vh, 0); opacity: 0; }
    }
    @keyframes siteGroupTwinkle {
      0%, 100% { opacity: 0.55; }
      50% { opacity: 1; }
    }
    .site-twinkle-group {
      animation: siteGroupTwinkle 2.8s ease-in-out infinite;
      will-change: opacity;
    }
    .site-twinkle-0 { animation-delay: 0s; }
    .site-twinkle-1 { animation-delay: -0.93s; }
    .site-twinkle-2 { animation-delay: -1.86s; }
    #site-theme-lights {
      position: fixed;
      inset: 0;
      pointer-events: none;
      z-index: 40;
      overflow: hidden;
      contain: strict;
    }
    .site-strand-pos { position: absolute; pointer-events: none; }
    .site-strand-top { top: 0; left: 0; right: 0; height: 24px; }
    .site-strand-bottom { bottom: 0; left: 0; right: 0; height: 24px; }
    .site-strand-left { top: 0; bottom: 0; left: 0; width: 24px; }
    .site-strand-right { top: 0; bottom: 0; right: 0; width: 24px; }
    .site-strand-svg-h { display: block; width: 100%; height: 24px; overflow: visible; }
    .site-strand-svg-v { display: block; width: 24px; height: 100%; overflow: visible; }
    .site-strand-layer { position: absolute; inset: 0; pointer-events: none; }
    .site-corner-pos { position: absolute; pointer-events: none; }
    .site-corner-tl { top: 0; left: 0; }
    .site-corner-tr { top: 0; right: 0; }
    .site-corner-bl { bottom: 0; left: 0; }
    .site-corner-br { bottom: 0; right: 0; }
    .site-theme-corner { width: 38px; height: 38px; overflow: visible; display: block; }
    @media (min-width: 640px) {
      .site-theme-corner { width: 48px; height: 48px; }
    }
    #site-theme-particles {
      position: fixed;
      inset: 0;
      pointer-events: none;
      z-index: 0;
      overflow: hidden;
      contain: strict;
    }
    .site-theme-particle {
      position: absolute;
      top: -16px;
      pointer-events: none;
      user-select: none;
      will-change: transform, opacity;
      animation-name: siteSnowFall;
      animation-timing-function: linear;
      animation-iteration-count: infinite;
    }
    html[data-site-theme="${id}"] body {
      ${theme.bodyBackground ? `background: ${theme.bodyBackground} !important;` : ''}
    }
    ${perimeterPaddingCss}
    ${theme.bannerBackground ? `
    html[data-site-theme="${id}"] .wa-target-bg {
      background-image: ${theme.bannerBackground} !important;
      ${theme.bannerBorderColor ? `border-color: ${theme.bannerBorderColor} !important;` : ''}
    }` : ''}
    ${stripesCss}
    ${theme.crestRingGradient ? `
    html[data-site-theme="${id}"] [data-theme-crest-ring] {
      background-image: ${theme.crestRingGradient} !important;
    }` : ''}
    ${ctaCss}
    ${theme.isDark ? buildDarkThemeCss(id) : ''}
    @media (prefers-reduced-motion: reduce) {
      .site-twinkle-group, .site-theme-particle { animation: none !important; }
    }
  `;
}

// ============================================================================
// NYC 2027 Interactive Manhattan Ball Drop + Tap-to-Fire Arrow Fireworks Scene
// ============================================================================
let nycController = null;

function teardownNycScene() {
  if (nycController) {
    nycController.destroy();
    nycController = null;
  }
  if (typeof document !== 'undefined') {
    document.body?.classList.remove('nyc-has-hero');
    for (const id of ['site-theme-nyc-bg', 'site-theme-nyc-hero', 'site-theme-nyc-fx']) {
      const el = document.getElementById(id);
      if (el) el.remove();
    }
  }
}

function mountNycScene({ showHero = true, interactiveFireworks = true } = {}) {
  teardownNycScene();
  if (typeof document === 'undefined' || typeof window === 'undefined') return;

  const TARGET = ['#ffd23f', '#ff3b4f', '#36a9ff', '#f4f4ff'];
  const rgbCache = {};
  const rgb = (hex) => {
    if (rgbCache[hex]) return rgbCache[hex];
    const n = parseInt(hex.slice(1), 16);
    return (rgbCache[hex] = [(n >> 16) & 255, (n >> 8) & 255, n & 255]);
  };
  const hexA = (hex, a) => {
    const [r, g, b] = rgb(hex);
    return `rgba(${r},${g},${b},${a})`;
  };
  const hash = (n) => {
    n |= 0;
    n = Math.imul(n ^ (n >>> 16), 0x45d9f3b);
    n = Math.imul(n ^ (n >>> 16), 0x45d9f3b);
    n ^= n >>> 16;
    return (n >>> 0) / 4294967296;
  };
  const seeded = (seed) => () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  const rand = (a, b) => a + Math.random() * (b - a);

  // Optional URL query override for testing (?nyc2027=drop | midnight | 2027)
  let previewMode = null;
  try {
    const param = new URLSearchParams(window.location.search).get('nyc2027');
    if (param === 'drop' || param === 'midnight' || param === '2027') previewMode = param;
  } catch (_) {}

  const readSeenDrop = () => {
    if (previewMode === 'drop' || previewMode === 'midnight') return false;
    if (previewMode === '2027') return true;
    try {
      return localStorage.getItem(NYC2027_TIMELINE.DROP_SEEN_STORAGE_KEY) === '1';
    } catch (_) {
      return false;
    }
  };
  const persistSeenDrop = () => {
    if (previewMode) return;
    try {
      localStorage.setItem(NYC2027_TIMELINE.DROP_SEEN_STORAGE_KEY, '1');
    } catch (_) {}
  };

  let seenDrop = readSeenDrop();
  const simStartWall = performance.now();
  const currentNowMs = () => {
    if (previewMode === 'drop' || previewMode === '2027') {
      return Date.UTC(2027, 0, 1, 15, 0, 0) + (performance.now() - simStartWall);
    }
    if (previewMode === 'midnight') {
      return NYC2027_TIMELINE.MIDNIGHT - 10500 + (performance.now() - simStartWall);
    }
    return Date.now();
  };

  // 1. Background fixed canvas (stars + drifting mirror flecks)
  const bgCanvas = document.createElement('canvas');
  bgCanvas.id = 'site-theme-nyc-bg';
  bgCanvas.setAttribute('aria-hidden', 'true');
  document.body.prepend(bgCanvas);
  const bgCtx = bgCanvas.getContext('2d');

  // 2. Foreground fixed fireworks canvas (only needed when hero or interactive fireworks are active)
  let fxCanvas = null;
  let fxCtx = null;
  if (showHero || interactiveFireworks) {
    fxCanvas = document.createElement('canvas');
    fxCanvas.id = 'site-theme-nyc-fx';
    fxCanvas.setAttribute('aria-hidden', 'true');
    document.body.appendChild(fxCanvas);
    fxCtx = fxCanvas.getContext('2d');
  }

  // 3. Optional top Manhattan Ball Drop hero (RSVP page)
  let heroEl = null;
  let heroCanvas = null;
  let heroCtx = null;
  let cdChipEl = null;
  let bigCountEl = null;
  let tapMsgEl = null;

  if (showHero) {
    document.body.classList.add('nyc-has-hero');
    heroEl = document.createElement('section');
    heroEl.id = 'site-theme-nyc-hero';
    heroEl.setAttribute('aria-label', 'NYC 2027 Times Square Ball Drop');
    heroEl.innerHTML =
      `<canvas id="site-theme-nyc-hero-canvas" aria-hidden="true"></canvas>` +
      `<span id="nyc-cd-chip" class="nyc-hud-chip"></span>` +
      `<span id="nyc-loc-chip" class="nyc-hud-chip">🗽 NYC 2027</span>` +
      `<div id="nyc-bigcount" class="nyc-hidden" aria-live="off"></div>` +
      `<div id="nyc-tap-msg" role="status" aria-live="polite">🏹 Tap the sky to fire an arrow</div>`;
    // Insert right after bgCanvas (first visible element in body)
    bgCanvas.insertAdjacentElement('afterend', heroEl);
    heroCanvas = heroEl.querySelector('#site-theme-nyc-hero-canvas');
    heroCtx = heroCanvas.getContext('2d');
    cdChipEl = heroEl.querySelector('#nyc-cd-chip');
    bigCountEl = heroEl.querySelector('#nyc-bigcount');
    tapMsgEl = heroEl.querySelector('#nyc-tap-msg');
  }

  let vW = 0;
  let vH = 0;
  let hW = 0;
  let hH = 0;
  let bgStars = [];
  let skyline = [];
  let oneTimes = { x: 0, w: 48, h: 74 };

  const rebuildScene = () => {
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    vW = window.innerWidth || 390;
    vH = window.innerHeight || 720;

    bgCanvas.width = Math.round(vW * dpr);
    bgCanvas.height = Math.round(vH * dpr);
    bgCtx.setTransform(dpr, 0, 0, dpr, 0, 0);

    if (fxCanvas && fxCtx) {
      fxCanvas.width = Math.round(vW * dpr);
      fxCanvas.height = Math.round(vH * dpr);
      fxCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    const r = seeded(7);
    const starCount = Math.min(110, Math.max(36, Math.round((vW * vH) / 9000)));
    bgStars = Array.from({ length: starCount }, () => ({
      x: r() * vW,
      y: r() * vH * 0.72,
      s: r() * 1.4 + 0.35,
      p: r() * 6.3
    }));

    if (heroEl && heroCanvas && heroCtx) {
      const rect = heroEl.getBoundingClientRect();
      hW = Math.max(240, rect.width || vW);
      hH = Math.max(220, rect.height || 264);
      heroCanvas.width = Math.round(hW * dpr);
      heroCanvas.height = Math.round(hH * dpr);
      heroCtx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const k = seeded(42);
      skyline = [];
      let x = -8;
      while (x < hW + 20) {
        const w = 14 + k() * 26;
        const h = 24 + k() * 52;
        skyline.push({ x, w, h, seed: Math.floor(k() * 1e9) });
        x += w + 1;
      }
      const cx = Math.round(hW / 2);
      const scenicSpan = Math.min(hW, 760);
      oneTimes = { x: cx, w: 48, h: 74 };
      skyline.push({ special: 'chrysler', x: cx - scenicSpan * 0.31, parts: [[26, 102]], seed: 11 });
      skyline.push({ special: 'empire', x: cx + scenicSpan * 0.31, parts: [[40, 90], [26, 118], [14, 138]], seed: 23 });
    }
  };

  // Fireworks particle & arrow engine
  const parts = [];
  const rockets = [];
  const timers = new Set();
  const schedule = (fn, ms) => {
    const id = setTimeout(() => {
      timers.delete(id);
      fn();
    }, ms);
    timers.add(id);
    return id;
  };

  const addFlash = (x, y, r) => {
    parts.push({ flash: true, x, y, r, life: 1, decay: 0.07 });
  };
  const burstTarget = (x, y, scale = 1) => {
    if (!fxCtx || parts.length > 1800) return;
    TARGET.forEach((col, k) => {
      const n = 16 + k * 8;
      const sp = (0.9 + k * 0.85) * scale;
      for (let i = 0; i < n; i++) {
        const a = (i / n) * Math.PI * 2 + k * 0.13;
        const s = sp * (0.97 + Math.random() * 0.06);
        parts.push({
          x, y,
          vx: Math.cos(a) * s,
          vy: Math.sin(a) * s,
          life: 1,
          decay: 0.0105 + Math.random() * 0.004,
          col,
          size: 1.7
        });
      }
    });
    addFlash(x, y, 34 * scale);
  };
  const burstPeony = (x, y, scale = 1) => {
    if (!fxCtx || parts.length > 1800) return;
    const pal = ['#ffd23f', '#fff3b0', '#ff3b4f', '#36a9ff', '#f4f4ff'];
    for (let i = 0; i < 66; i++) {
      const a = Math.random() * Math.PI * 2;
      const s = (0.5 + Math.random() * 2.6) * scale;
      parts.push({
        x, y,
        vx: Math.cos(a) * s,
        vy: Math.sin(a) * s,
        life: 1,
        decay: 0.01 + Math.random() * 0.009,
        col: pal[i % pal.length],
        size: 1.5,
        tw: true
      });
    }
    addFlash(x, y, 26 * scale);
  };
  const launchArrow = (tx, ty, opts = {}) => {
    if (!fxCtx) return;
    const heroRect = heroEl ? heroEl.getBoundingClientRect() : null;
    const inHero = heroRect && heroRect.bottom > 50 && ty < heroRect.bottom - 24;
    const sx = opts.sx ?? (tx + rand(-48, 48));
    const sy = opts.sy ?? (inHero ? heroRect.bottom - 20 : vH + 18);
    const dist = Math.hypot(tx - sx, ty - sy);
    rockets.push({
      sx, sy, tx, ty,
      u: 0,
      dur: Math.max(22, Math.min(56, dist / 6.2)),
      kind: opts.kind || (Math.random() < 0.65 ? 'target' : 'peony'),
      scale: opts.scale || rand(0.82, 1.12),
      fl: TARGET[Math.floor(Math.random() * 3)]
    });
  };

  const drawArrow = (c, x, y, ang, len, fletch) => {
    c.save();
    c.translate(x, y);
    c.rotate(ang);
    c.strokeStyle = '#f1f5f9';
    c.lineWidth = 2;
    c.beginPath();
    c.moveTo(-len, 0);
    c.lineTo(0, 0);
    c.stroke();
    c.fillStyle = '#e2e8f0';
    c.beginPath();
    c.moveTo(7, 0);
    c.lineTo(-2, -4);
    c.lineTo(-2, 4);
    c.closePath();
    c.fill();
    c.fillStyle = fletch;
    c.beginPath();
    c.moveTo(-len + 10, 0);
    c.lineTo(-len - 1, -6);
    c.lineTo(-len - 4, 0);
    c.closePath();
    c.fill();
    c.beginPath();
    c.moveTo(-len + 10, 0);
    c.lineTo(-len - 1, 6);
    c.lineTo(-len - 4, 0);
    c.closePath();
    c.fill();
    c.restore();
  };

  const drawWindows = (c, bx, bw, bh, seed) => {
    const r = seeded(seed);
    for (let wy = hH - bh + 5; wy < hH - 4; wy += 6) {
      for (let wx = bx + 3; wx < bx + bw - 3; wx += 5) {
        if (r() < 0.24) {
          c.fillStyle = r() < 0.8 ? 'rgba(255,214,140,0.55)' : 'rgba(160,200,255,0.5)';
          c.fillRect(wx, wy, 1.6, 2);
        }
      }
    }
  };

  const drawSkyline = (c, t, lit) => {
    const body = '#060914';
    for (const b of skyline) {
      if (b.special) continue;
      c.fillStyle = body;
      c.fillRect(b.x, hH - b.h, b.w, b.h);
      drawWindows(c, b.x, b.w, b.h, b.seed);
    }
    for (const b of skyline) {
      if (!b.special) continue;
      let top = hH;
      for (const [w, h] of b.parts) {
        c.fillStyle = body;
        c.fillRect(b.x - w / 2, hH - h, w, h);
        drawWindows(c, b.x - w / 2, w, h, b.seed + h);
        top = hH - h;
      }
      if (b.special === 'empire') {
        const col = TARGET[Math.floor(t / 1.6) % 3];
        const gl = c.createRadialGradient(b.x, top - 4, 0, b.x, top - 4, 34);
        gl.addColorStop(0, hexA(col, 0.5));
        gl.addColorStop(1, hexA(col, 0));
        c.fillStyle = gl;
        c.beginPath();
        c.arc(b.x, top - 4, 34, 0, 7);
        c.fill();
        c.fillStyle = col;
        c.fillRect(b.x - 5, top - 9, 10, 9);
        c.strokeStyle = '#cbd5e1';
        c.lineWidth = 1.4;
        c.beginPath();
        c.moveTo(b.x, top - 9);
        c.lineTo(b.x, top - 30);
        c.stroke();
      } else {
        c.fillStyle = body;
        c.beginPath();
        c.moveTo(b.x - 13, top);
        c.lineTo(b.x, top - 28);
        c.lineTo(b.x + 13, top);
        c.closePath();
        c.fill();
        c.strokeStyle = 'rgba(255,230,170,0.75)';
        c.lineWidth = 1;
        for (let i = 0; i < 4; i++) {
          c.beginPath();
          c.arc(b.x, top + 4, 7 + i * 3.5, Math.PI * 1.15, Math.PI * 1.85);
          c.stroke();
        }
        c.strokeStyle = '#cbd5e1';
        c.beginPath();
        c.moveTo(b.x, top - 28);
        c.lineTo(b.x, top - 42);
        c.stroke();
      }
    }

    // One Times Square tower
    const o = oneTimes;
    const top = hH - o.h;
    c.fillStyle = '#0a0f22';
    c.fillRect(o.x - o.w / 2, top, o.w, o.h);
    c.fillStyle = 'rgba(54,169,255,0.18)';
    c.fillRect(o.x - o.w / 2 + 4, top + 26, o.w - 8, o.h - 30);
    drawWindows(c, o.x - o.w / 2, o.w, o.h - 28, 99);

    // 2027 numerals
    c.save();
    c.font = '900 15px system-ui, -apple-system, sans-serif';
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    if (lit) {
      c.shadowColor = '#ffd23f';
      c.shadowBlur = 14;
      c.fillStyle = '#fff3b0';
    } else {
      c.fillStyle = 'rgba(255,243,176,0.2)';
    }
    c.fillText('2027', o.x, top + 13);
    c.restore();

    // Warm street glow
    const sg = c.createLinearGradient(0, hH - 12, 0, hH);
    sg.addColorStop(0, 'rgba(255,170,90,0)');
    sg.addColorStop(1, 'rgba(255,170,90,0.26)');
    c.fillStyle = sg;
    c.fillRect(0, hH - 12, hW, 12);
  };

  const drawDiscoBall = (c, cx, cy, R, rot, t) => {
    const halo = c.createRadialGradient(cx, cy, R * 0.6, cx, cy, R * 2.8);
    halo.addColorStop(0, 'rgba(255,255,255,0.22)');
    halo.addColorStop(1, 'rgba(255,255,255,0)');
    c.fillStyle = halo;
    c.beginPath();
    c.arc(cx, cy, R * 2.8, 0, 7);
    c.fill();

    c.fillStyle = '#14151f';
    c.beginPath();
    c.arc(cx, cy, R, 0, 7);
    c.fill();

    const L = [-0.45, -0.55, 0.7];
    const rows = 13;
    const dLat = Math.PI / rows;
    const glints = [];

    for (let i = 0; i < rows; i++) {
      const lat0 = -Math.PI / 2 + i * dLat;
      const lat1 = lat0 + dLat;
      const latm = (lat0 + lat1) / 2;
      const cols = Math.max(6, Math.round(rows * 2 * Math.cos(latm)));
      const dLon = (Math.PI * 2) / cols;
      for (let j = 0; j < cols; j++) {
        const lon0 = j * dLon + rot;
        const lon1 = lon0 + dLon;
        const lonm = (lon0 + lon1) / 2;
        const nz = Math.cos(latm) * Math.cos(lonm);
        if (nz <= 0.03) continue;
        const nx = Math.cos(latm) * Math.sin(lonm);
        const ny = Math.sin(latm);
        const P = (la, lo) => [cx + R * Math.cos(la) * Math.sin(lo), cy + R * Math.sin(la)];
        const g = 0.09;
        const a = P(lat0 + dLat * g, lon0 + dLon * g);
        const b = P(lat0 + dLat * g, lon1 - dLon * g);
        const pt = P(lat1 - dLat * g, lon1 - dLon * g);
        const d = P(lat1 - dLat * g, lon0 + dLon * g);
        const lum = Math.max(0, nx * L[0] + ny * L[1] + nz * L[2]);
        const id = i * 131 + j * 17;
        const flick = hash(id + Math.floor(t * 5 + (id % 7)));
        const k = Math.min(1.25, 0.28 + lum * 0.95 + flick * 0.22) * (0.55 + nz * 0.45);
        if (hash(id * 3) < 0.2) {
          const [r0, g0, b0] = rgb(TARGET[id % 4]);
          c.fillStyle = `rgb(${Math.min(255, r0 * k) | 0},${Math.min(255, g0 * k) | 0},${Math.min(255, b0 * k) | 0})`;
        } else {
          const v = Math.min(255, 70 + 175 * k) | 0;
          c.fillStyle = `rgb(${v},${v},${Math.min(255, v + 12)})`;
        }
        c.beginPath();
        c.moveTo(a[0], a[1]);
        c.lineTo(b[0], b[1]);
        c.lineTo(pt[0], pt[1]);
        c.lineTo(d[0], d[1]);
        c.closePath();
        c.fill();
        if (flick > 0.965 && lum > 0.35) glints.push([(a[0] + pt[0]) / 2, (a[1] + pt[1]) / 2]);
      }
    }

    const rim = c.createRadialGradient(cx - R * 0.3, cy - R * 0.35, R * 0.2, cx, cy, R);
    rim.addColorStop(0, 'rgba(255,255,255,0.1)');
    rim.addColorStop(0.75, 'rgba(0,0,0,0)');
    rim.addColorStop(1, 'rgba(0,0,0,0.45)');
    c.fillStyle = rim;
    c.beginPath();
    c.arc(cx, cy, R, 0, 7);
    c.fill();

    c.save();
    c.globalCompositeOperation = 'lighter';
    for (const [x, y] of glints) {
      const s = R * 0.16;
      const gg = c.createRadialGradient(x, y, 0, x, y, s * 1.6);
      gg.addColorStop(0, 'rgba(255,255,255,0.95)');
      gg.addColorStop(1, 'rgba(255,255,255,0)');
      c.fillStyle = gg;
      c.beginPath();
      c.arc(x, y, s * 1.6, 0, 7);
      c.fill();
      c.strokeStyle = 'rgba(255,255,255,0.9)';
      c.lineWidth = 1;
      c.beginPath();
      c.moveTo(x - s * 2.4, y);
      c.lineTo(x + s * 2.4, y);
      c.moveTo(x, y - s * 2.4);
      c.lineTo(x, y + s * 2.4);
      c.stroke();
    }
    c.restore();
  };

  const drawFlecks = (c, cx, cy, rot, count, spread, t) => {
    c.save();
    c.globalCompositeOperation = 'lighter';
    const pal = ['#ffffff', ...TARGET];
    for (let k = 0; k < count; k++) {
      const a = hash(k * 7 + 1) * Math.PI * 2 + rot * (0.6 + hash(k * 5) * 0.5);
      const rr = (0.15 + hash(k * 13 + 2) * 0.9) * spread;
      const x = cx + Math.cos(a) * rr * 1.3;
      const y = cy + Math.sin(a) * rr * 0.7 + rr * 0.25;
      if (x < -10 || x > vW + 10 || y < -10 || y > vH + 10) continue;
      const s = 1.3 + hash(k * 3 + 9) * 2.8;
      c.fillStyle = hexA(pal[k % pal.length], 0.32 * (0.5 + 0.5 * Math.sin(t * 2 + k)));
      c.beginPath();
      c.ellipse(x, y, s * 1.7, s, a, 0, 7);
      c.fill();
    }
    c.restore();
  };

  // Single on-screen tap message state
  let tappedOnce = false;
  const onFirstSkyTap = () => {
    if (tappedOnce || !tapMsgEl) return;
    tappedOnce = true;
    tapMsgEl.textContent = '🎯 Nice shot! Keep tapping';
    tapMsgEl.classList.remove('nyc-calm');
    tapMsgEl.classList.add('nyc-hit');
    schedule(() => {
      if (!tapMsgEl) return;
      tapMsgEl.textContent = '🏹 Tap the sky to fire an arrow';
      tapMsgEl.classList.remove('nyc-hit');
      tapMsgEl.classList.add('nyc-calm');
    }, 1500);
  };

  // Animation loop state
  let T = 0;
  let prevP = null;
  let prevMs = null;
  let replayStartT = -1;
  let landedAt = -1;
  let nextAuto = 2.2;
  let prevBigText = '';
  let lastBallLocal = { x: 0, y: 0 };
  let rafId = null;
  let lastFrameMs = performance.now();
  let destroyed = false;

  const getBallViewportPos = () => {
    if (heroEl) {
      const rect = heroEl.getBoundingClientRect();
      if (rect.bottom > 40 && rect.top < vH) {
        return { x: rect.left + lastBallLocal.x, y: rect.top + lastBallLocal.y };
      }
    }
    return { x: vW * 0.5, y: Math.min(200, vH * 0.28) };
  };

  const celebrateLanding = () => {
    landedAt = T;
    const pos = getBallViewportPos();
    burstTarget(pos.x, pos.y, 1.45);
    const xs = [0.14, 0.3, 0.7, 0.86, 0.22, 0.78];
    const heroRect = heroEl ? heroEl.getBoundingClientRect() : null;
    const topY = heroRect ? Math.max(46, heroRect.top + 48) : 60;
    const botY = heroRect ? Math.max(topY + 40, heroRect.bottom - 115) : 160;
    xs.forEach((fx, i) => {
      schedule(() => launchArrow(vW * fx, rand(topY, botY), { kind: 'target', scale: rand(0.9, 1.2) }), 150 + i * 180);
    });
  };

  const celebrateRsvp = () => {
    if (!fxCtx) return;
    const pos = getBallViewportPos();
    burstTarget(pos.x, pos.y, 1.3);
    const yBase = Math.max(70, Math.min(pos.y, vH * 0.35));
    launchArrow(vW * 0.24, yBase, { kind: 'target', scale: 1.05 });
    launchArrow(vW * 0.76, yBase + 10, { kind: 'target', scale: 1.05 });
    ensureRunning();
  };

  const stepAndDrawFx = () => {
    if (!fxCtx) return;
    fxCtx.clearRect(0, 0, vW, vH);
    if (rockets.length === 0 && parts.length === 0) return;

    for (let i = rockets.length - 1; i >= 0; i--) {
      const r = rockets[i];
      r.u += 1 / r.dur;
      const e = 1 - Math.pow(1 - Math.min(1, r.u), 2);
      const x = r.sx + (r.tx - r.sx) * e;
      const y = r.sy + (r.ty - r.sy) * e;
      const ang = Math.atan2(r.ty - r.sy, r.tx - r.sx);
      parts.push({
        x: x - Math.cos(ang) * 28,
        y: y - Math.sin(ang) * 28,
        vx: rand(-0.3, 0.3),
        vy: rand(0, 0.4),
        life: 0.55,
        decay: 0.03,
        col: '#ffcf7a',
        size: 1.3
      });
      drawArrow(fxCtx, x, y, ang, 28, r.fl);
      if (r.u >= 1) {
        rockets.splice(i, 1);
        if (r.kind === 'target') burstTarget(x, y, r.scale);
        else burstPeony(x, y, r.scale);
      }
    }

    fxCtx.save();
    fxCtx.globalCompositeOperation = 'lighter';
    for (let i = parts.length - 1; i >= 0; i--) {
      const p = parts[i];
      if (p.flash) {
        const g = fxCtx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r);
        g.addColorStop(0, `rgba(255,250,230,${0.75 * p.life})`);
        g.addColorStop(1, 'rgba(255,250,230,0)');
        fxCtx.fillStyle = g;
        fxCtx.beginPath();
        fxCtx.arc(p.x, p.y, p.r, 0, 7);
        fxCtx.fill();
        if ((p.life -= p.decay) <= 0) parts.splice(i, 1);
        continue;
      }
      p.vx *= 0.975;
      p.vy = p.vy * 0.975 + 0.032;
      p.x += p.vx;
      p.y += p.vy;
      if ((p.life -= p.decay) <= 0) {
        parts.splice(i, 1);
        continue;
      }
      let a = Math.min(1, p.life * 1.5);
      if (p.tw && p.life < 0.45) a *= Math.random() > 0.5 ? 1 : 0.2;
      fxCtx.strokeStyle = hexA(p.col, a);
      fxCtx.lineWidth = p.size;
      fxCtx.beginPath();
      fxCtx.moveTo(p.x - p.vx * 3, p.y - p.vy * 3);
      fxCtx.lineTo(p.x, p.y);
      fxCtx.stroke();
    }
    fxCtx.restore();
  };

  const renderFrame = (reduce) => {
    const ms = currentNowMs();

    // Draw background night sky stars & mirror flecks
    bgCtx.clearRect(0, 0, vW, vH);
    for (const s of bgStars) {
      const alpha = reduce ? 0.55 : 0.24 + 0.6 * Math.abs(Math.sin(T * 1.3 + s.p));
      bgCtx.fillStyle = `rgba(255,255,255,${alpha})`;
      bgCtx.fillRect(s.x, s.y, s.s, s.s);
    }
    const rot = reduce ? 0.4 : T * 0.5;
    drawFlecks(bgCtx, vW * 0.5, Math.min(140, vH * 0.18), rot, showHero ? 64 : 42, Math.max(vW, vH) * 0.65, T);

    // Draw hero Manhattan skyline + mast + dropping disco ball
    if (heroEl && heroCtx) {
      const replayElapsedSec = replayStartT >= 0 ? T - replayStartT : 0;
      const state = computeNycDropState({
        nowMs: ms,
        prevMs,
        seenDrop,
        reduceMotion: reduce,
        replayElapsedSec
      });
      prevMs = ms;

      if (state.shouldStartReplay && replayStartT < 0) {
        replayStartT = T;
      }
      if (state.shouldPersistSeen && !seenDrop) {
        seenDrop = true;
        replayStartT = -1;
        persistSeenDrop();
      }

      const R = hW < 480 ? 22 : 26;
      const mastTop = 40;
      const landY = hH - oneTimes.h - R - 2;
      const startY = mastTop + R + 6;
      const bx = oneTimes.x;
      const by = startY + (landY - startY) * state.progress;
      lastBallLocal = { x: bx, y: by };

      if (prevP !== null && prevP < 1 && state.landed) {
        celebrateLanding();
      }
      prevP = state.progress;

      heroCtx.clearRect(0, 0, hW, hH);
      drawSkyline(heroCtx, T, state.landed);

      // Mast on One Times Square
      heroCtx.strokeStyle = 'rgba(203,213,225,0.35)';
      heroCtx.lineWidth = 3;
      heroCtx.beginPath();
      heroCtx.moveTo(bx, mastTop);
      heroCtx.lineTo(bx, hH - oneTimes.h);
      heroCtx.stroke();
      heroCtx.strokeStyle = 'rgba(203,213,225,0.14)';
      heroCtx.lineWidth = 1;
      for (let y = mastTop + 4; y < hH - oneTimes.h; y += 8) {
        heroCtx.beginPath();
        heroCtx.moveTo(bx - 5, y);
        heroCtx.lineTo(bx + 5, y);
        heroCtx.stroke();
      }
      heroCtx.fillStyle = '#ffd23f';
      heroCtx.beginPath();
      heroCtx.arc(bx, mastTop, 2.5, 0, 7);
      heroCtx.fill();

      drawDiscoBall(heroCtx, bx, by, R, rot, T);

      // Ambient auto fireworks over hero (held back during 10..1 countdown)
      if (!reduce && !state.countingDown && T > nextAuto) {
        const heroRect = heroEl.getBoundingClientRect();
        const heroVisible = heroRect.bottom > 80 && heroRect.top < vH;
        const sinceLand = landedAt >= 0 ? T - landedAt : Infinity;
        const gap = sinceLand < 20 ? rand(0.65, 1.1) : state.landed ? rand(4.5, 7.5) : rand(6.5, 10);
        nextAuto = T + gap;
        if (heroVisible) {
          const leftBound = Math.max(24, heroRect.left + hW * 0.08);
          const rightBound = Math.min(vW - 24, heroRect.right - hW * 0.08);
          const topBound = Math.max(46, heroRect.top + 46);
          const botBound = Math.max(topBound + 24, heroRect.bottom - 108);
          launchArrow(rand(leftBound, rightBound), rand(topBound, botBound));
        }
      }

      // HUD chip & big 10..1 / 2027! countdown
      if (cdChipEl && cdChipEl.textContent !== state.chipText) {
        cdChipEl.textContent = state.chipText;
      }
      if (bigCountEl) {
        let bigText = '';
        if (state.countingDown) bigText = String(state.secsLeft);
        else if (landedAt >= 0 && T - landedAt < 6) bigText = '2027!';
        if (bigText) {
          if (bigText !== prevBigText) {
            bigCountEl.textContent = bigText;
            bigCountEl.classList.remove('nyc-hidden', 'nyc-pop');
            void bigCountEl.offsetWidth;
            bigCountEl.classList.add('nyc-pop');
            prevBigText = bigText;
          }
        } else if (prevBigText !== '') {
          bigCountEl.classList.add('nyc-hidden');
          prevBigText = '';
        }
      }
    }

    stepAndDrawFx();
  };

  const isReducedMotion = () =>
    typeof window.matchMedia === 'function' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const tick = (now) => {
    rafId = null;
    if (destroyed) return;
    const dt = Math.min(0.05, Math.max(0, (now - lastFrameMs) / 1000));
    lastFrameMs = now;
    const reduce = isReducedMotion();
    if (!document.hidden) {
      T += dt;
      renderFrame(reduce);
    }
    if (!reduce || rockets.length > 0 || parts.length > 0) {
      rafId = requestAnimationFrame(tick);
    }
  };

  const ensureRunning = () => {
    if (destroyed || rafId !== null) return;
    lastFrameMs = performance.now();
    rafId = requestAnimationFrame(tick);
  };

  // Tap-to-fire arrow fireworks anywhere on non-interactive space
  const INTERACTIVE_SELECTOR =
    'button, a, input, select, textarea, label, summary, [role="button"], [role="tab"], [role="dialog"], ' +
    '[contenteditable="true"], #admin-modal, #qr-modal, #feature-request-modal, #backup-status-modal, ' +
    '#bale0-card, #bale0-modal-overlay, #bale0-pack-reveal';

  const onPointerDown = (e) => {
    if (!interactiveFireworks) return;
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    if (e.target && typeof e.target.closest === 'function' && e.target.closest(INTERACTIVE_SELECTOR)) return;
    launchArrow(e.clientX, e.clientY, { sx: e.clientX + rand(-40, 40) });
    onFirstSkyTap();
    ensureRunning();
  };

  let resizeTimer = null;
  const onResize = () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      rebuildScene();
      if (isReducedMotion()) renderFrame(true);
    }, 120);
  };

  const onVisibilityChange = () => {
    if (!document.hidden) {
      lastFrameMs = performance.now();
      ensureRunning();
    }
  };

  rebuildScene();
  if (interactiveFireworks) {
    document.addEventListener('pointerdown', onPointerDown, { passive: true });
  }
  window.addEventListener('resize', onResize, { passive: true });
  document.addEventListener('visibilitychange', onVisibilityChange);

  // Render first frame right away so there is zero blank flash
  renderFrame(isReducedMotion());
  ensureRunning();

  nycController = {
    celebrateRsvp,
    destroy: () => {
      destroyed = true;
      if (rafId !== null) cancelAnimationFrame(rafId);
      rafId = null;
      clearTimeout(resizeTimer);
      timers.forEach(clearTimeout);
      timers.clear();
      if (interactiveFireworks) {
        document.removeEventListener('pointerdown', onPointerDown);
      }
      window.removeEventListener('resize', onResize);
      document.removeEventListener('visibilitychange', onVisibilityChange);
    }
  };
}

// Optional hook for pages (e.g. RSVP submit success) to trigger a theme celebration burst.
export function triggerSiteThemeCelebration() {
  if (nycController && typeof nycController.celebrateRsvp === 'function') {
    nycController.celebrateRsvp();
  }
}

let resizeHandler = null;
let pendingMountRaf = null;

function syncChartThemeDefaults(theme) {
  if (typeof window === 'undefined') return;
  const apply = () => {
    if (!window.Chart || !window.Chart.defaults) return;
    if (theme.isDark) {
      window.Chart.defaults.color = '#cbd5e1';
      window.Chart.defaults.borderColor = 'rgba(148, 163, 255, 0.18)';
    } else {
      window.Chart.defaults.color = '#666';
      window.Chart.defaults.borderColor = 'rgba(0, 0, 0, 0.1)';
    }
  };
  apply();
  if (!window.Chart && typeof window.addEventListener === 'function') {
    window.addEventListener('load', apply, { once: true });
  }
}

export function applySiteTheme(themeName = ACTIVE_SITE_THEME, options = {}) {
  if (typeof document === 'undefined') return getSiteTheme(themeName);
  const theme = getSiteTheme(themeName);
  document.documentElement.dataset.siteTheme = theme.id;

  const removeEl = (id) => {
    const el = document.getElementById(id);
    if (el) el.remove();
  };

  if (resizeHandler && typeof window !== 'undefined') {
    window.removeEventListener('resize', resizeHandler);
    resizeHandler = null;
  }
  if (pendingMountRaf && typeof cancelAnimationFrame === 'function') {
    cancelAnimationFrame(pendingMountRaf);
    pendingMountRaf = null;
  }
  teardownNycScene();
  syncChartThemeDefaults(theme);

  // Update optional header pill & RSVP emoji hooks cleanly for both themed and default states
  document.querySelectorAll('[data-theme-header-pill]').forEach(el => {
    if (theme.headerPillText) {
      el.textContent = theme.headerPillText;
      el.style.backgroundColor = theme.headerPillBg || '';
      el.style.color = theme.headerPillTextColor || '';
      el.style.border = theme.headerPillBorder ? `1px solid ${theme.headerPillBorder}` : '';
      el.classList.remove('hidden');
    } else {
      el.textContent = '';
      el.classList.add('hidden');
    }
  });
  document.querySelectorAll('[data-theme-rsvp-icon]').forEach(el => {
    el.textContent = theme.rsvpIcon || '🏹';
  });

  if (theme.id === 'default') {
    removeEl('site-theme-style');
    removeEl('site-theme-lights');
    removeEl('site-theme-particles');
    return theme;
  }

  // Inject theme stylesheet immediately so colors/layout never flash
  let styleEl = document.getElementById('site-theme-style');
  if (!styleEl) {
    styleEl = document.createElement('style');
    styleEl.id = 'site-theme-style';
    document.head.appendChild(styleEl);
  }
  styleEl.textContent = buildThemeCss(theme);

  // Defer decorative canvases, SVG lights, and particles until after first paint
  // so they don't block initial HTML/data rendering.
  const mountDecorations = () => {
    pendingMountRaf = null;
    if (document.documentElement.dataset.siteTheme !== theme.id) return;

    if (theme.nycScene) {
      const isRsvpPage = Boolean(document.getElementById('rsvp-form'));
      const showHero = typeof options.showHero === 'boolean' ? options.showHero : isRsvpPage;
      const interactiveFireworks =
        typeof options.interactiveFireworks === 'boolean' ? options.interactiveFireworks : isRsvpPage;
      mountNycScene({ showHero, interactiveFireworks });
    }

    if (theme.perimeterLights) {
      let lightsEl = document.getElementById('site-theme-lights');
      if (!lightsEl) {
        lightsEl = document.createElement('div');
        lightsEl.id = 'site-theme-lights';
        lightsEl.setAttribute('aria-hidden', 'true');
        document.body.appendChild(lightsEl);
      }
      const renderLights = () => {
        lightsEl.innerHTML = buildPerimeterLightsMarkup(theme, window.innerWidth, window.innerHeight);
      };
      renderLights();
      let resizeTimer = null;
      resizeHandler = () => {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(renderLights, 150);
      };
      window.addEventListener('resize', resizeHandler, { passive: true });
    } else {
      removeEl('site-theme-lights');
    }

    if (theme.particles) {
      let particlesEl = document.getElementById('site-theme-particles');
      if (!particlesEl) {
        particlesEl = document.createElement('div');
        particlesEl.id = 'site-theme-particles';
        particlesEl.setAttribute('aria-hidden', 'true');
        document.body.prepend(particlesEl);
      }
      particlesEl.innerHTML = buildParticlesMarkup(theme);
    } else {
      removeEl('site-theme-particles');
    }
  };

  if (typeof requestAnimationFrame === 'function') {
    pendingMountRaf = requestAnimationFrame(mountDecorations);
  } else {
    mountDecorations();
  }

  return theme;
}
