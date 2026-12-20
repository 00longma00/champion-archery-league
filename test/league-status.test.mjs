import test from 'node:test';
import assert from 'node:assert/strict';
import {
  getUpcomingSundayInLeagueTz,
  getSundayExpiryIso,
  resolveWeeklyEventStatus
} from '../league-status.js';

test('getUpcomingSundayInLeagueTz stays pinned to America/Los_Angeles across timezones', () => {
  // Sunday 2026-12-20 09:30 AM PST = 17:30 UTC (already Monday 01:30 AM in UTC+8)
  const sunMorningPst = new Date('2026-12-20T17:30:00.000Z');
  assert.equal(getUpcomingSundayInLeagueTz(sunMorningPst), '2026-12-20');

  // Sunday 2026-12-20 11:59:59 PM PST = 2026-12-21T07:59:59Z
  const sunLastSecondPst = new Date('2026-12-21T07:59:59.000Z');
  assert.equal(getUpcomingSundayInLeagueTz(sunLastSecondPst), '2026-12-20');

  // Monday 2026-12-21 00:00:00 AM PST = 2026-12-21T08:00:00Z -> rolls over to next Sunday
  const monMidnightPst = new Date('2026-12-21T08:00:00.000Z');
  assert.equal(getUpcomingSundayInLeagueTz(monMidnightPst), '2026-12-27');
});

test('getSundayExpiryIso computes Monday 00:00:00 PT for both PST and PDT', () => {
  // Winter (PST, UTC-8): Sunday 2026-12-20 expires at 2026-12-21T08:00:00.000Z
  assert.equal(getSundayExpiryIso('2026-12-20'), '2026-12-21T08:00:00.000Z');

  // Summer (PDT, UTC-7): Sunday 2026-07-19 expires at 2026-07-20T07:00:00.000Z
  assert.equal(getSundayExpiryIso('2026-07-19'), '2026-07-20T07:00:00.000Z');
});

test('resolveWeeklyEventStatus prefers weeklyEvents[currentSunday] even if stale clients clobber legacy event.status', () => {
  const now = new Date('2026-12-20T17:30:00.000Z'); // Sunday 9:30 AM PST
  const stateData = {
    // Stale pre-fix browser overwrote legacy event.status back to PENDING:
    event: {
      date: '2026-12-20',
      status: 'PENDING',
      updatedAt: '2026-12-20T17:20:00.000Z'
    },
    // Authoritative per-date entry written by updated admin modal:
    weeklyEvents: {
      '2026-12-20': {
        date: '2026-12-20',
        status: 'OFF',
        updatedAt: '2026-12-19T18:41:30.700Z',
        expiresAt: '2026-12-21T08:00:00.000Z'
      }
    }
  };

  const resolved = resolveWeeklyEventStatus(stateData, '2026-12-20', now);
  assert.equal(resolved.status, 'OFF');
  assert.equal(resolved.date, '2026-12-20');
  assert.equal(resolved.expiresAt, '2026-12-21T08:00:00.000Z');
});

test('resolveWeeklyEventStatus automatically reverts to PENDING once expiresAt (Monday 12:00 AM PT) is reached', () => {
  const stateData = {
    weeklyEvents: {
      '2026-12-20': {
        date: '2026-12-20',
        status: 'OFF',
        updatedAt: '2026-12-19T18:41:30.700Z',
        expiresAt: '2026-12-21T08:00:00.000Z'
      }
    }
  };

  // 1 second before midnight PT -> still OFF
  const beforeMidnight = new Date('2026-12-21T07:59:59.000Z');
  assert.equal(resolveWeeklyEventStatus(stateData, '2026-12-20', beforeMidnight).status, 'OFF');

  // Exactly midnight Monday PT -> expired -> PENDING
  const atMidnight = new Date('2026-12-21T08:00:00.000Z');
  assert.equal(resolveWeeklyEventStatus(stateData, '2026-12-20', atMidnight).status, 'PENDING');

  // Next Sunday (2026-12-27) has no entry -> PENDING
  assert.equal(resolveWeeklyEventStatus(stateData, '2026-12-27', atMidnight).status, 'PENDING');
});

test('resolveWeeklyEventStatus falls back to legacy event only if date matches and not expired', () => {
  const now = new Date('2026-12-20T17:30:00.000Z');
  const legacySameWeek = {
    event: { date: '2026-12-20', status: 'OFF' }
  };
  assert.equal(resolveWeeklyEventStatus(legacySameWeek, '2026-12-20', now).status, 'OFF');

  const legacyOldWeek = {
    event: { date: '2026-12-13', status: 'ON' }
  };
  assert.equal(resolveWeeklyEventStatus(legacyOldWeek, '2026-12-20', now).status, 'PENDING');
});
