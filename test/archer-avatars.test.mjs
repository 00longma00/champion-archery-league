import test from 'node:test';
import assert from 'node:assert/strict';
import {
  ACTIVE_AVATAR_THEME,
  PRESET_AVATAR_IDS,
  HOLIDAY_AVATAR_IDS,
  NEW_YEAR_AVATAR_IDS,
  SECRET_AVATAR_IDS,
  ALL_PRESET_AVATAR_IDS,
  leastUsedAvatar,
  planArcherAvatars,
  rosterAvatarsByArcher,
  isPresetAvatar,
  isHolidayIconAvatar,
  isNewYearIconAvatar,
  isSecretAvatar
} from '../archer-avatars.js';
import {
  CLASSIC_PET_AVATARS,
  CHRISTMAS_PET_AVATARS,
  NYC2027_PET_AVATARS,
  HOLIDAY_ICON_AVATARS,
  NEW_YEAR_ICON_AVATARS,
  SECRET_AVATARS,
  DEFAULT_NEUTRAL_AVATAR,
  getActiveThemePack,
  getThemeAvatars,
  resolvePresetAvatar,
  getSecretAvatarFrameClass,
  getSecretAvatarFoilClass,
  getSecretAvatarPipHtml,
  renderAvatarBadgeHtml
} from '../avatar-themes.js';

const history = [
  { name: 'Maxwell Shepherd', avatar_id: 'husky_dog', date: '2026-10-24' },
  { name: 'Max', avatar_id: null, date: '2026-11-08' },
  { name: 'TZ', avatar_id: 'corgi_dog', date: '2026-10-24' },
  { name: 'tz', avatar_id: 'default_target', date: '2026-11-08' },
  { name: 'Val', avatar_id: 'corgi_dog', date: '2026-10-24' },
  { name: 'Long Ma', avatar_id: 'bengal_cat', date: '2026-10-24' },
  { name: 'Jay Liu', avatar_id: null, date: '2026-11-08' },
  { name: 'Tim Shi', avatar_id: null, date: '2026-10-24' },
  { name: 'Rex', avatar_id: null, date: '2026-03-22' }
];
const roster = [
  { name: 'Long', avatarId: 'bengal_cat' },
  { name: 'tz', avatarId: 'default_target' },
  { name: 'Max', avatarId: null },
  { name: 'Alex', avatarId: 'golden_dog' }
];

test('returning archers get back the badge they used before', () => {
  const plan = planArcherAvatars({ roster, pastEntries: history });
  assert.equal(plan.get('maxwell shepherd').avatarId, 'husky_dog');
  assert.equal(plan.get('maxwell shepherd').source, 'previous');
  assert.equal(plan.get('tz').avatarId, 'corgi_dog', 'the plain target is not a badge');
  assert.equal(plan.get('long ma').avatarId, 'bengal_cat');
  assert.equal(plan.get('alex grossman').source, 'picked');
});

test('a badge picked on the RSVP page wins over an older one', () => {
  const plan = planArcherAvatars({
    roster: [{ name: 'Maxwell Shepherd', avatarId: 'samoyed_dog' }],
    pastEntries: [{ name: 'Max', avatar_id: 'husky_dog', date: '2026-10-24' }]
  });
  assert.equal(plan.get('maxwell shepherd').avatarId, 'samoyed_dog');
});

test('shared badges from the past are kept as they were', () => {
  const plan = planArcherAvatars({ roster, pastEntries: history });
  assert.equal(plan.get('tz').avatarId, 'corgi_dog');
  assert.equal(plan.get('val').avatarId, 'corgi_dog');
});

test('archers without a badge get unused ones, most recently active first', () => {
  const plan = planArcherAvatars({ roster, pastEntries: history });
  const taken = ['husky_dog', 'corgi_dog', 'bengal_cat', 'golden_dog'];
  const jay = plan.get('jay liu').avatarId;
  const tim = plan.get('tim shi').avatarId;
  assert.ok(isPresetAvatar(jay) && !taken.includes(jay));
  assert.ok(isPresetAvatar(tim) && !taken.includes(tim) && tim !== jay);

  assert.equal(plan.get('jay liu').source, 'assigned');
});

test('archers not seen since the cutoff wait until they come back', () => {
  const plan = planArcherAvatars({ roster, pastEntries: history, assignNewSince: '2026-08-17' });
  assert.equal(plan.get('rex').avatarId, null);
  assert.ok(plan.get('jay liu').avatarId);
});

test('once all 18 badges are used, the least-used one is reused', () => {
  const all = [...PRESET_AVATAR_IDS, ...PRESET_AVATAR_IDS.filter(id => id !== 'poodle_dog')];
  assert.equal(leastUsedAvatar(all), 'poodle_dog');
  assert.equal(leastUsedAvatar([], () => 0), PRESET_AVATAR_IDS[0]);
  assert.equal(leastUsedAvatar(['tabby_cat'], () => 0), 'calico_cat');
});

test('new archers get a random badge among the unused ones', () => {
  const taken = ['tabby_cat', 'bengal_cat'];
  const free = PRESET_AVATAR_IDS.filter(id => !taken.includes(id));
  assert.equal(leastUsedAvatar(taken, () => 0), free[0]);
  assert.equal(leastUsedAvatar(taken, () => 0.9999), free[free.length - 1]);
  const seen = new Set(Array.from({ length: 200 }, () => leastUsedAvatar(taken)));
  assert.ok(seen.size > 1, 'picks vary between calls');
  seen.forEach(id => assert.ok(free.includes(id)));
});

test('roster badges are looked up by any spelling of the name', () => {
  const byKey = rosterAvatarsByArcher(roster);
  assert.equal(byKey.get('long ma'), 'bengal_cat');
  assert.equal(byKey.get('alex grossman'), 'golden_dog');
  assert.equal(byKey.has('tz'), false, 'default_target is not a badge');
});

test('NYC 2027 theme pack is active and preserves all 18 classic and Christmas pet variants', () => {
  assert.equal(ACTIVE_AVATAR_THEME, 'nyc_2027');
  assert.equal(Object.keys(CLASSIC_PET_AVATARS).length, 18);
  assert.equal(Object.keys(CHRISTMAS_PET_AVATARS).length, 18);
  assert.equal(Object.keys(NYC2027_PET_AVATARS).length, 18);

  const nycCatalog = getThemeAvatars('nyc_2027');
  const christmasCatalog = getThemeAvatars('christmas');
  const defaultCatalog = getThemeAvatars('default');

  for (const id of PRESET_AVATAR_IDS) {
    const classic = CLASSIC_PET_AVATARS[id];
    const xmas = CHRISTMAS_PET_AVATARS[id];
    const nyc = NYC2027_PET_AVATARS[id];
    assert.ok(classic && xmas && nyc, `classic, christmas, and nyc_2027 variants exist for ${id}`);
    assert.notEqual(classic.svg, nyc.svg, `${id} has distinct NYC 2027 SVG artwork`);
    assert.notEqual(xmas.svg, nyc.svg, `${id} differs from Christmas SVG artwork`);
    assert.notEqual(classic.title, nyc.title, `${id} has distinct NYC 2027 title`);
    assert.match(classic.svg, /<svg[\s\S]*<\/svg>\s*$/);
    assert.match(xmas.svg, /<svg[\s\S]*<\/svg>\s*$/);
    assert.match(nyc.svg, /<svg[\s\S]*<\/svg>\s*$/);
    assert.equal(nycCatalog[id].svg, nyc.svg, `nyc_2027 theme resolves ${id} to NYC 2027 variant`);
    assert.equal(christmasCatalog[id].svg, xmas.svg, `christmas theme resolves ${id} to Christmas variant`);
    assert.equal(defaultCatalog[id].svg, classic.svg, `default theme reverts ${id} cleanly to original classic`);
  }
});

test('seasonal holiday and NYC 2027 icons are valid picks, appear in their theme tabs, and are not auto-assigned', () => {
  assert.equal(HOLIDAY_AVATAR_IDS.length, 9);
  assert.equal(NEW_YEAR_AVATAR_IDS.length, 6);
  assert.equal(SECRET_AVATAR_IDS.length, 22);
  assert.equal(ALL_PRESET_AVATAR_IDS.length, 55);

  const nycPack = getActiveThemePack('nyc_2027');
  assert.ok(nycPack.extraTab, 'nyc_2027 pack exposes a separate NYC 2027 icons tab');
  assert.equal(nycPack.extraTab.isNew, true, 'NYC 2027 tab carries the NEW badge');
  assert.deepEqual(nycPack.extraTab.ids, NEW_YEAR_AVATAR_IDS);

  const christmasPack = getActiveThemePack('christmas');
  assert.ok(christmasPack.extraTab, 'christmas pack exposes a separate holiday tab');
  assert.equal(christmasPack.extraTab.isNew, true, 'holiday tab carries the NEW badge');
  assert.deepEqual(christmasPack.extraTab.ids, HOLIDAY_AVATAR_IDS);

  const defaultPack = getActiveThemePack('default');
  assert.equal(defaultPack.extraTab, null, 'default pack hides seasonal tabs');

  const defaultCatalog = getThemeAvatars('default');
  const nycCatalog = getThemeAvatars('nyc_2027');
  for (const id of HOLIDAY_AVATAR_IDS) {
    assert.equal(isPresetAvatar(id), true);
    assert.equal(isHolidayIconAvatar(id), true);
    assert.equal(isNewYearIconAvatar(id), false);
    assert.ok(HOLIDAY_ICON_AVATARS[id], `${id} exists in HOLIDAY_ICON_AVATARS`);
    assert.match(HOLIDAY_ICON_AVATARS[id].svg, /<svg[\s\S]*<\/svg>\s*$/);
    assert.equal(defaultCatalog[id].id, id, `previously-picked ${id} still renders in default theme`);
    assert.equal(nycCatalog[id].id, id, `previously-picked ${id} still renders in nyc_2027 theme`);
  }

  for (const id of NEW_YEAR_AVATAR_IDS) {
    assert.equal(isPresetAvatar(id), true);
    assert.equal(isNewYearIconAvatar(id), true);
    assert.equal(isHolidayIconAvatar(id), false);
    assert.ok(NEW_YEAR_ICON_AVATARS[id], `${id} exists in NEW_YEAR_ICON_AVATARS`);
    assert.match(NEW_YEAR_ICON_AVATARS[id].svg, /<svg[\s\S]*<\/svg>\s*$/);
    assert.equal(defaultCatalog[id].id, id, `picked ${id} still renders after reverting to default`);
    assert.equal(nycCatalog[id].id, id, `${id} renders in nyc_2027 theme`);
  }

  // Auto-assignment always picks from the 18 core pets, never a standalone seasonal icon
  for (let i = 0; i < 50; i++) {
    const picked = leastUsedAvatar([...HOLIDAY_AVATAR_IDS, ...NEW_YEAR_AVATAR_IDS]);
    assert.ok(PRESET_AVATAR_IDS.includes(picked));
    assert.equal(isHolidayIconAvatar(picked), false);
    assert.equal(isNewYearIconAvatar(picked), false);
  }

  // Explicitly picked seasonal icons are preserved by planArcherAvatars
  const plan = planArcherAvatars({
    roster: [
      { name: 'Long Ma', avatarId: 'nyc_disco_ball' },
      { name: 'Alex', avatarId: 'santa_claus' }
    ],
    pastEntries: [{ name: 'Long', avatar_id: 'bengal_cat', date: '2026-10-24' }]
  });
  assert.equal(plan.get('long ma').avatarId, 'nyc_disco_ball');
  assert.equal(plan.get('long ma').source, 'picked');
  assert.equal(plan.get('alex grossman').avatarId, 'santa_claus');

  assert.equal(resolvePresetAvatar('unknown_id'), DEFAULT_NEUTRAL_AVATAR);
});

test('secret legend avatars (Lv 0 through Lv 30) are valid picks, render in every theme, and are never auto-assigned', () => {
  const defaultCatalog = getThemeAvatars('default');
  const christmasCatalog = getThemeAvatars('christmas');
  const nycCatalog = getThemeAvatars('nyc_2027');

  for (const id of SECRET_AVATAR_IDS) {
    assert.equal(isPresetAvatar(id), true);
    assert.equal(isSecretAvatar(id), true);
    assert.equal(isHolidayIconAvatar(id), false);
    assert.equal(isNewYearIconAvatar(id), false);
    assert.ok(SECRET_AVATARS[id], `${id} exists in SECRET_AVATARS`);
    assert.match(SECRET_AVATARS[id].svg, /<svg[\s\S]*<\/svg>\s*$/);
    assert.equal(defaultCatalog[id].id, id);
    assert.equal(christmasCatalog[id].id, id);
    assert.equal(nycCatalog[id].id, id);
  }

  for (let i = 0; i < 50; i++) {
    const picked = leastUsedAvatar(SECRET_AVATAR_IDS);
    assert.ok(PRESET_AVATAR_IDS.includes(picked));
    assert.equal(isSecretAvatar(picked), false);
  }

  const plan = planArcherAvatars({
    roster: [{ name: 'Long Ma', avatarId: 'trinity_hydra' }],
    pastEntries: [{ name: 'Long', avatar_id: 'bengal_cat', date: '2026-10-24' }]
  });
  assert.equal(plan.get('long ma').avatarId, 'trinity_hydra');
  assert.equal(plan.get('long ma').source, 'picked');
});

test('every secret avatar maps to an animated rarity frame class and renders with TCG foil and pips for Lv 20/25/30', () => {
  assert.equal(getSecretAvatarFrameClass('bandit_raccoon'), 'bale0-frame-initiate');
  assert.equal(getSecretAvatarFrameClass('golden_dragon'), 'bale0-frame-mythic');
  assert.equal(getSecretAvatarFrameClass('solar_lion'), 'bale0-frame-mythic');
  assert.equal(getSecretAvatarFrameClass('ember_phoenix'), 'bale0-frame-celestial');
  assert.equal(getSecretAvatarFrameClass('prism_wyrm'), 'bale0-frame-apex');
  assert.equal(getSecretAvatarFrameClass('abyssal_leviathan'), 'bale0-frame-starlight');
  assert.equal(getSecretAvatarFrameClass('storm_kirin'), 'bale0-frame-starlight');
  assert.equal(getSecretAvatarFrameClass('eclipse_raven'), 'bale0-frame-starlight');
  assert.equal(getSecretAvatarFrameClass('millennium_anubis'), 'bale0-frame-obsidian');
  assert.equal(getSecretAvatarFrameClass('pharaoh_cobra'), 'bale0-frame-obsidian');
  assert.equal(getSecretAvatarFrameClass('relic_genbu'), 'bale0-frame-obsidian');
  assert.equal(getSecretAvatarFrameClass('trinity_hydra'), 'bale0-frame-divine');
  assert.equal(getSecretAvatarFrameClass('aether_sovereign'), 'bale0-frame-divine');
  assert.equal(getSecretAvatarFrameClass('singularity_kraken'), 'bale0-frame-divine');
  assert.equal(getSecretAvatarFrameClass('tabby_cat'), '');

  assert.equal(getSecretAvatarFoilClass('abyssal_leviathan'), 'bale0-foil-starlight');
  assert.equal(getSecretAvatarFoilClass('millennium_anubis'), 'bale0-foil-obsidian');
  assert.equal(getSecretAvatarFoilClass('trinity_hydra'), 'bale0-foil-divine');
  assert.equal(getSecretAvatarFoilClass('prism_wyrm'), '');

  assert.ok(getSecretAvatarPipHtml('abyssal_leviathan').includes('✦'));
  assert.ok(getSecretAvatarPipHtml('pharaoh_cobra').includes('★'));
  assert.ok(getSecretAvatarPipHtml('aether_sovereign').includes('♛'));
  assert.ok(getSecretAvatarPipHtml('trinity_hydra', { compact: true }).includes('bale0-pip-compact'));
  assert.equal(getSecretAvatarPipHtml('solar_lion'), '');

  for (const id of SECRET_AVATAR_IDS) {
    const cls = getSecretAvatarFrameClass(id);
    assert.ok(cls.startsWith('bale0-frame-'), `${id} has an animated frame class`);
    const html = renderAvatarBadgeHtml(SECRET_AVATARS[id], { sizeClass: 'w-10 h-10', innerBgClass: 'bg-slate-900' });
    assert.ok(html.includes(cls), `${id} badge HTML includes ${cls}`);
    assert.ok(html.includes('bg-slate-900'), `${id} badge HTML uses innerBgClass`);
    const foilCls = getSecretAvatarFoilClass(id);
    if (foilCls) {
      assert.ok(html.includes(foilCls), `${id} badge HTML includes ${foilCls}`);
      assert.ok(html.includes('bale0-pip'), `${id} badge HTML includes rarity pip for roster display`);
    }
  }

  // Repeated renders of the same high-tier avatar namespace gradient IDs uniquely
  const firstRender = renderAvatarBadgeHtml(SECRET_AVATARS.trinity_hydra, { sizeClass: 'w-10 h-10' });
  const secondRender = renderAvatarBadgeHtml(SECRET_AVATARS.trinity_hydra, { sizeClass: 'w-10 h-10' });
  assert.notEqual(firstRender, secondRender, 'repeated roster badges get distinct SVG gradient IDs');

  const compactHtml = renderAvatarBadgeHtml(SECRET_AVATARS.trinity_hydra, { sizeClass: 'w-6 h-6' });
  assert.ok(compactHtml.includes('bale0-pip-compact'), 'small leaderboard badges use compact rarity pip');

  const regularHtml = renderAvatarBadgeHtml(CLASSIC_PET_AVATARS.tabby_cat, { sizeClass: 'w-10 h-10' });
  assert.equal(regularHtml.includes('bale0-frame-'), false, 'regular avatars do not get secret animated frames');
});

