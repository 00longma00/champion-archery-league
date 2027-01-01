import test from 'node:test';
import assert from 'node:assert/strict';
import { ACTIVE_AVATAR_THEME } from '../archer-avatars.js';
import {
  ACTIVE_SITE_THEME,
  SITE_THEMES,
  NYC2027_TIMELINE,
  getSiteTheme,
  computeNycDropProgress,
  formatNycCountdown,
  computeNycDropState,
  buildPerimeterLightsMarkup,
  buildParticlesMarkup
} from '../site-themes.js';

test('ACTIVE_SITE_THEME stays synced with ACTIVE_AVATAR_THEME', () => {
  assert.equal(ACTIVE_SITE_THEME, ACTIVE_AVATAR_THEME);
  assert.equal(ACTIVE_SITE_THEME, 'nyc_2027');
});

test('getSiteTheme resolves nyc_2027, christmas, and safely falls back to default', () => {
  const nyc = getSiteTheme('nyc_2027');
  assert.equal(nyc.id, 'nyc_2027');
  assert.equal(nyc.isDark, true);
  assert.equal(nyc.nycScene, true);
  assert.equal(nyc.rsvpIcon, '🪩');
  assert.equal(nyc.ctaStyle, 'mirror');
  assert.equal(nyc.bannerStripes.length, 5);
  assert.ok(nyc.headerPillText.includes('NYC 2027'));
  assert.equal(nyc.perimeterLights, null);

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

test('computeNycDropProgress increases monotonically toward midnight PST', () => {
  const t = NYC2027_TIMELINE;
  assert.equal(t.MIDNIGHT, Date.UTC(2027, 0, 1, 8, 0, 0));
  assert.equal(computeNycDropProgress(t.WEEK_START - 1000), 0);
  assert.equal(computeNycDropProgress(t.WEEK_START), 0);
  assert.ok(Math.abs(computeNycDropProgress(t.NYE_RAISE) - 0.2) < 1e-9);
  assert.ok(Math.abs(computeNycDropProgress(t.FINAL_MINUTE) - 0.4) < 1e-9);
  assert.ok(Math.abs(computeNycDropProgress(t.FINAL_TEN) - 0.55) < 1e-9);
  assert.ok(Math.abs(computeNycDropProgress(t.MIDNIGHT - 5000) - 0.775) < 1e-9);
  assert.equal(computeNycDropProgress(t.MIDNIGHT), 1);
  assert.equal(computeNycDropProgress(t.MIDNIGHT + 86400000), 1);

  // At 23:35:00 PST on Dec 31, 2026 (07:35:00 UTC on Jan 1, 2027), ball has not dropped yet
  const lateNyePst = Date.UTC(2027, 0, 1, 7, 35, 0);
  assert.equal(formatNycCountdown(lateNyePst), '00:25:00');
  assert.equal(computeNycDropState({ nowMs: lateNyePst }).mode, 'pre_midnight');
});

test('formatNycCountdown formats countdown before midnight and returns null after', () => {
  const t = NYC2027_TIMELINE;
  assert.equal(formatNycCountdown(t.MIDNIGHT - 10000), '00:00:10');
  assert.equal(formatNycCountdown(t.MIDNIGHT - (2 * 86400 + 3 * 3600 + 4 * 60 + 5) * 1000), '2d 03:04:05');
  assert.equal(formatNycCountdown(t.MIDNIGHT), null);
  assert.equal(formatNycCountdown(t.MIDNIGHT + 5000), null);
});

test('computeNycDropState replays 10-second drop on first visit after New Year and settles for returning visitors', () => {
  const t = NYC2027_TIMELINE;
  const jan1Morning = Date.UTC(2027, 0, 1, 15, 0, 0);

  // Pre-midnight (days ahead)
  const dec27 = computeNycDropState({ nowMs: Date.UTC(2026, 11, 27, 23, 0, 0) });
  assert.equal(dec27.mode, 'pre_midnight');
  assert.equal(dec27.landed, false);
  assert.equal(dec27.countingDown, false);
  assert.ok(dec27.progress > 0 && dec27.progress < 0.2);
  assert.ok(dec27.chipText.startsWith('🪩 Ball drops in '));

  // Pre-midnight (final 10 seconds live)
  const final7 = computeNycDropState({ nowMs: t.MIDNIGHT - 6500 });
  assert.equal(final7.mode, 'pre_midnight');
  assert.equal(final7.countingDown, true);
  assert.equal(final7.secsLeft, 7);

  // Live midnight crossing persists seen flag without restarting replay
  const liveCross = computeNycDropState({
    nowMs: t.MIDNIGHT + 20,
    prevMs: t.MIDNIGHT - 16,
    seenDrop: false
  });
  assert.equal(liveCross.mode, 'landed');
  assert.equal(liveCross.landed, true);
  assert.equal(liveCross.shouldPersistSeen, true);
  assert.equal(liveCross.chipText, '🎆 Happy New Year 2027!');

  // First visit after New Year triggers 10s countdown drop from near the top
  const firstStart = computeNycDropState({
    nowMs: jan1Morning,
    prevMs: null,
    seenDrop: false,
    replayElapsedSec: 0
  });
  assert.equal(firstStart.mode, 'replay');
  assert.equal(firstStart.landed, false);
  assert.equal(firstStart.countingDown, true);
  assert.equal(firstStart.secsLeft, 10);
  assert.equal(firstStart.shouldStartReplay, true);
  assert.equal(firstStart.shouldPersistSeen, false);
  assert.equal(firstStart.chipText, '🪩 Ball drops in 00:00:10');
  assert.ok(firstStart.progress < 0.1);

  const firstMid = computeNycDropState({
    nowMs: jan1Morning + 5000,
    prevMs: jan1Morning + 4984,
    seenDrop: false,
    replayElapsedSec: 5.2
  });
  assert.equal(firstMid.mode, 'replay');
  assert.equal(firstMid.secsLeft, 5);
  assert.ok(firstMid.progress > 0.5 && firstMid.progress < 0.6);

  // Replay finishes at 10s -> lands and persists seen flag
  const firstDone = computeNycDropState({
    nowMs: jan1Morning + 10050,
    prevMs: jan1Morning + 10000,
    seenDrop: false,
    replayElapsedSec: 10.05
  });
  assert.equal(firstDone.mode, 'landed');
  assert.equal(firstDone.landed, true);
  assert.equal(firstDone.progress, 1);
  assert.equal(firstDone.shouldPersistSeen, true);

  // Subsequent visit after New Year stays landed
  const returning = computeNycDropState({
    nowMs: jan1Morning + 86400000,
    prevMs: null,
    seenDrop: true
  });
  assert.equal(returning.mode, 'landed');
  assert.equal(returning.landed, true);
  assert.equal(returning.countingDown, false);
  assert.equal(returning.shouldStartReplay, false);
  assert.equal(returning.chipText, '🎆 Happy New Year 2027!');

  // Reduced motion skips replay and settles immediately on 2027
  const reduced = computeNycDropState({
    nowMs: jan1Morning,
    seenDrop: false,
    reduceMotion: true
  });
  assert.equal(reduced.mode, 'landed');
  assert.equal(reduced.progress, 1);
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
  assert.equal(buildPerimeterLightsMarkup(getSiteTheme('nyc_2027'), 1280, 720), '');
});

test('buildParticlesMarkup emits ambient flakes for christmas and nothing for default or nyc_2027', () => {
  const flakes = buildParticlesMarkup(getSiteTheme('christmas'));
  assert.ok(flakes.includes('site-theme-particle'));
  assert.equal(buildParticlesMarkup(getSiteTheme('default')), '');
  assert.equal(buildParticlesMarkup(getSiteTheme('nyc_2027')), '');
});
