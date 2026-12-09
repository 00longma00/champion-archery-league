import test from 'node:test';
import assert from 'node:assert/strict';
import { ACTIVE_AVATAR_THEME } from '../archer-avatars.js';
import {
  ACTIVE_SITE_THEME,
  SITE_THEMES,
  getSiteTheme,
  buildPerimeterLightsMarkup,
  buildParticlesMarkup
} from '../site-themes.js';

test('ACTIVE_SITE_THEME stays synced with ACTIVE_AVATAR_THEME', () => {
  assert.equal(ACTIVE_SITE_THEME, ACTIVE_AVATAR_THEME);
  assert.equal(ACTIVE_SITE_THEME, 'christmas');
});

test('getSiteTheme resolves christmas and safely falls back to default', () => {
  const xmas = getSiteTheme('christmas');
  assert.equal(xmas.id, 'christmas');
  assert.ok(xmas.perimeterLights);
  assert.equal(xmas.perimeterLights.palette.length, 5);
  assert.equal(xmas.bannerStripes.length, 5);
  assert.ok(xmas.headerPillText.includes('Holiday'));

  const def = getSiteTheme('default');
  assert.equal(def.id, 'default');
  assert.equal(def.perimeterLights, null);
  assert.equal(def.particles, null);
  assert.equal(def.rsvpIcon, '🏹');

  assert.equal(getSiteTheme('nonexistent_theme'), SITE_THEMES.default);
});

test('buildPerimeterLightsMarkup wraps all four edges with multi-color bulbs and 4 corners', () => {
  const xmas = getSiteTheme('christmas');
  const html = buildPerimeterLightsMarkup(xmas, 1280, 720);

  for (const cls of [
    'site-strand-top',
    'site-strand-bottom',
    'site-strand-left',
    'site-strand-right',
    'site-corner-tl',
    'site-corner-tr',
    'site-corner-bl',
    'site-corner-br'
  ]) {
    assert.ok(html.includes(cls), `includes ${cls}`);
  }

  assert.ok(html.includes('viewBox="0 0 1280 24"'), 'horizontal strand matches viewport width 1:1');
  assert.ok(html.includes('viewBox="0 0 24 720"'), 'vertical strand matches viewport height 1:1');
  for (const color of xmas.perimeterLights.palette) {
    assert.ok(html.includes(color.body), `includes multi-color bulb ${color.body}`);
  }
  assert.ok(html.includes('site-twinkle-group'), 'groups bulbs into lightweight twinkle layers');
  assert.ok(!html.includes('site-halo-twinkle'), 'avoids per-circle SVG transform animations');

  assert.equal(buildPerimeterLightsMarkup(getSiteTheme('default'), 1280, 720), '');
});

test('buildParticlesMarkup emits ambient flakes for christmas and nothing for default', () => {
  const flakes = buildParticlesMarkup(getSiteTheme('christmas'));
  assert.ok(flakes.includes('site-theme-particle'));
  assert.equal(buildParticlesMarkup(getSiteTheme('default')), '');
});
