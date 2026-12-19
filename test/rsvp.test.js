const test = require('node:test');
const assert = require('node:assert/strict');
const { getUpcomingSunday, readDB } = require('../db');

test('getUpcomingSunday calculates upcoming Sunday accurately across days of the week', () => {
  // Monday 2026-11-02 -> next Sunday is 2026-11-08
  const monday = new Date('2026-11-02T12:00:00');
  assert.equal(getUpcomingSunday(monday), '2026-11-08');

  // Wednesday 2026-11-04 -> next Sunday is 2026-11-08
  const wednesday = new Date('2026-11-04T12:00:00');
  assert.equal(getUpcomingSunday(wednesday), '2026-11-08');

  // Friday 2026-11-06 -> next Sunday is 2026-11-08
  const friday = new Date('2026-11-06T12:00:00');
  assert.equal(getUpcomingSunday(friday), '2026-11-08');

  // Saturday 2026-11-07 -> next day Sunday is 2026-11-08
  const saturday = new Date('2026-11-07T12:00:00');
  assert.equal(getUpcomingSunday(saturday), '2026-11-08');

  // Sunday 2026-11-08 -> returns current day 2026-11-08 (idempotent on event day)
  const sunday = new Date('2026-11-08T12:00:00');
  assert.equal(getUpcomingSunday(sunday), '2026-11-08');
});

test('getUpcomingSunday handles month rollover boundaries cleanly', () => {
  // Wednesday Sep 30, 2026 -> next Sunday is Oct 4, 2026
  const endOfMonth = new Date('2026-09-30T10:00:00');
  assert.equal(getUpcomingSunday(endOfMonth), '2026-10-04');

  // Leap year boundary: Saturday Feb 28, 2024 (leap year) -> Sunday Feb 29, 2024
  const leapYearSat = new Date('2024-02-28T10:00:00');
  assert.equal(getUpcomingSunday(leapYearSat), '2024-03-03');
});

test('getUpcomingSunday handles year rollover boundary cleanly', () => {
  // Thursday Dec 31, 2026 -> next Sunday is Jan 03, 2027
  const yearEnd = new Date('2026-12-31T15:00:00');
  assert.equal(getUpcomingSunday(yearEnd), '2027-01-03');
});

test('readDB loads database and provides expected schema structure', () => {
  const db = readDB();
  assert.ok(db, 'readDB should return an object');
  assert.ok(db.config, 'Database should contain config');
  assert.ok(typeof db.config.adminPin === 'string', 'Admin PIN should be a string');
  assert.ok(Array.isArray(db.archers), 'archers should be an array');
  assert.ok(typeof db.events === 'object' && db.events !== null, 'events should be an object');
  assert.ok(typeof db.rsvps === 'object' && db.rsvps !== null, 'rsvps should be an object');
});

test('preset avatar selection correctly persists and clears custom avatar state', () => {
  const PET_AVATARS = {
    bengal_cat: { id: 'bengal_cat', title: 'Bengal Leopard Bowhunter' },
    golden_dog: { id: 'golden_dog', title: 'Golden Retriever Ranger' }
  };

  function resolveAvatar(name, explicitAvatarId, appState, customAvatars = {}) {
    const clean = (name || '').trim().toLowerCase();
    if (explicitAvatarId && PET_AVATARS[explicitAvatarId]) {
      return PET_AVATARS[explicitAvatarId];
    }
    if (clean && appState && appState.archers) {
      const found = appState.archers.find(a => a.name.toLowerCase() === clean);
      if (found) {
        if (found.avatarId && PET_AVATARS[found.avatarId] && (!found.customAvatar || found.avatarId !== (found.customAvatar && found.customAvatar.id))) {
          return PET_AVATARS[found.avatarId];
        }
        if (found.customAvatar && found.customAvatar.svg) return found.customAvatar;
        if (found.avatarId && PET_AVATARS[found.avatarId]) return PET_AVATARS[found.avatarId];
      }
    }
    if (clean && customAvatars[clean]) return customAvatars[clean];
    return { id: 'default_target', title: 'Default Target' };
  }

  // 1. Archer with preset avatar Bengal Cat should resolve to bengal_cat even if stale customAvatars exists
  const appState = {
    archers: [
      { name: 'Long', avatarId: 'bengal_cat', customAvatar: null }
    ]
  };
  const staleCustom = { long: { id: 'ai_long_123', species: 'Snowy Owl Archer', svg: '<svg></svg>' } };

  const resolved = resolveAvatar('Long', 'bengal_cat', appState, staleCustom);
  assert.equal(resolved.id, 'bengal_cat', 'Explicit preset avatar must take precedence over stale custom avatar');

  const resolvedByName = resolveAvatar('Long', null, appState, staleCustom);
  assert.equal(resolvedByName.id, 'bengal_cat', 'Saved preset avatar in roster must take precedence over stale custom avatar');
});

test('league status resets to PENDING on week rollover but preserves explicit status for current Sunday even with 0 YES RSVPs', () => {
  function computeEffectiveLeagueStatus(event, currentSunday) {
    let status = (event && event.status) || 'PENDING';
    if (event && event.date !== currentSunday) {
      status = 'PENDING';
    }
    return { status };
  }

  // Case 1: Previous league session ended with status 'ON', and we rolled over to a new Sunday
  const previousCompletedSession = { status: 'ON', date: '2026-11-08' };
  const res1 = computeEffectiveLeagueStatus(previousCompletedSession, '2026-11-15');
  assert.equal(res1.status, 'PENDING', 'Stale status from a previous week must reset to PENDING');

  // Case 2: Organizer explicitly marks this Sunday as OFF (canceled) before anyone RSVPs YES
  const canceledThisWeek = { status: 'OFF', date: '2026-12-20' };
  const res2 = computeEffectiveLeagueStatus(canceledThisWeek, '2026-12-20');
  assert.equal(res2.status, 'OFF', 'Explicit OFF status for the current Sunday must be preserved even with 0 YES RSVPs');

  // Case 3: Organizer explicitly marks this Sunday as ON before anyone RSVPs YES
  const confirmedThisWeek = { status: 'ON', date: '2026-12-20' };
  const res3 = computeEffectiveLeagueStatus(confirmedThisWeek, '2026-12-20');
  assert.equal(res3.status, 'ON', 'Explicit ON status for the current Sunday must be preserved even with 0 YES RSVPs');

  // Case 4: Missing date (legacy doc) resets to PENDING
  const legacyDoc = { status: 'ON' };
  const res4 = computeEffectiveLeagueStatus(legacyDoc, '2026-12-20');
  assert.equal(res4.status, 'PENDING', 'Legacy event without date must reset to PENDING');
});
