// Extensible seasonal website theme engine (browser ES module, shared by
// index.html and scoring.html).
//
// Synced with ACTIVE_AVATAR_THEME in archer-avatars.js so changing one flag
// switches or reverts both the website theme and all archer avatars together.
//
// To add a future seasonal theme (e.g. 'lunar_new_year', 'halloween'), add an
// entry to SITE_THEMES and point ACTIVE_AVATAR_THEME (or ACTIVE_SITE_THEME) at
// its key—no layout edits are required in index.html or scoring.html.

import { ACTIVE_AVATAR_THEME } from './archer-avatars.js?v=20261130';

export const ACTIVE_SITE_THEME = ACTIVE_AVATAR_THEME;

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
  }
};

export function getSiteTheme(themeName = ACTIVE_SITE_THEME) {
  return SITE_THEMES[themeName] || SITE_THEMES.default;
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

function buildThemeCss(theme) {
  const id = theme.id;
  const stripesCss = (theme.bannerStripes || []).map((color, idx) =>
    `html[data-site-theme="${id}"] .wa-target-bg > .flex.top-0 > div:nth-child(${idx + 1}) { background-color: ${color} !important; }`
  ).join('\n');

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
    }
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
    ${theme.ctaBackground ? `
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
    }` : ''}
    @media (prefers-reduced-motion: reduce) {
      .site-twinkle-group, .site-theme-particle { animation: none !important; }
    }
  `;
}

let resizeHandler = null;
let pendingMountRaf = null;

export function applySiteTheme(themeName = ACTIVE_SITE_THEME) {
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

  // Defer decorative SVG lights & snow particles until after first paint so they
  // don't block initial HTML/data rendering.
  const mountDecorations = () => {
    pendingMountRaf = null;
    if (document.documentElement.dataset.siteTheme !== theme.id) return;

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
