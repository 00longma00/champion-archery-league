// Weekly league status helpers shared by firebase-adapter.js and tests.
// Uses America/Los_Angeles so every visitor worldwide agrees on which Sunday
// is upcoming and when a weekly status expires (Monday 00:00:00 PT, i.e., after
// Sunday 11:59:59 PM PT).

export const LEAGUE_TIMEZONE = 'America/Los_Angeles';

const VALID_STATUSES = new Set(['ON', 'OFF', 'PENDING']);

function getZonedDateParts(date, timeZone = LEAGUE_TIMEZONE) {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hourCycle: 'h23'
  }).formatToParts(date);

  const map = {};
  for (const p of parts) {
    if (p.type !== 'literal') map[p.type] = parseInt(p.value, 10);
  }
  return {
    year: map.year,
    month: map.month,
    day: map.day,
    hour: map.hour === 24 ? 0 : map.hour,
    minute: map.minute,
    second: map.second
  };
}

function formatYmd(year, month, day) {
  return `${String(year).padStart(4, '0')}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
}

// Returns the upcoming Sunday (or today if today is Sunday) as YYYY-MM-DD in
// the league's timezone (America/Los_Angeles).
export function getUpcomingSundayInLeagueTz(now = new Date()) {
  const { year, month, day } = getZonedDateParts(now, LEAGUE_TIMEZONE);
  const utcDay = new Date(Date.UTC(year, month - 1, day)).getUTCDay(); // 0 = Sunday
  const daysUntilSunday = (7 - utcDay) % 7;
  const target = new Date(Date.UTC(year, month - 1, day + daysUntilSunday));
  return formatYmd(target.getUTCFullYear(), target.getUTCMonth() + 1, target.getUTCDate());
}

// Returns the UTC ISO timestamp for Monday 00:00:00.000 in America/Los_Angeles
// immediately following `sundayStr` (so the status stays active through Sunday
// 11:59:59.999 PM PT and automatically expires at Monday 12:00 AM PT).
export function getSundayExpiryIso(sundayStr) {
  const match = String(sundayStr || '').match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!match) return null;
  const year = parseInt(match[1], 10);
  const month = parseInt(match[2], 10);
  const day = parseInt(match[3], 10);

  // Wall-clock target: Monday 00:00:00 PT (day + 1)
  const nextUtc = new Date(Date.UTC(year, month - 1, day + 1));
  const ty = nextUtc.getUTCFullYear();
  const tm = nextUtc.getUTCMonth() + 1;
  const td = nextUtc.getUTCDate();
  const targetWallMs = Date.UTC(ty, tm - 1, td, 0, 0, 0);

  // Initial guess: PST is UTC-8 (PDT is UTC-7); refine using actual zoned parts.
  let guessMs = Date.UTC(ty, tm - 1, td, 8, 0, 0);
  for (let i = 0; i < 2; i++) {
    const z = getZonedDateParts(new Date(guessMs), LEAGUE_TIMEZONE);
    const zonedWallMs = Date.UTC(z.year, z.month - 1, z.day, z.hour, z.minute, z.second);
    const diff = zonedWallMs - targetWallMs;
    if (diff === 0) break;
    guessMs -= diff;
  }
  return new Date(guessMs).toISOString();
}

export function normalizeLeagueStatus(status) {
  const s = String(status || '').toUpperCase();
  return VALID_STATUSES.has(s) ? s : 'PENDING';
}

export function isStatusEntryActive(entry, currentSunday, now = new Date()) {
  if (!entry || typeof entry !== 'object') return false;
  if (entry.date && entry.date !== currentSunday) return false;
  if (entry.expiresAt) {
    const expMs = Date.parse(entry.expiresAt);
    if (!Number.isNaN(expMs) && now.getTime() >= expMs) return false;
  }
  return true;
}

// Pure read-only resolver for app_state/current.
// Prefers per-date `weeklyEvents[currentSunday]` (which old cached clients
// never touch) and falls back to legacy `event` only if it matches currentSunday
// and has not expired.
export function resolveWeeklyEventStatus(stateData, currentSunday, now = new Date()) {
  const weeklyMap = stateData && stateData.weeklyEvents && typeof stateData.weeklyEvents === 'object'
    ? stateData.weeklyEvents
    : null;
  const weeklyEntry = weeklyMap ? weeklyMap[currentSunday] : null;

  if (weeklyEntry && typeof weeklyEntry === 'object') {
    if (isStatusEntryActive(weeklyEntry, currentSunday, now)) {
      return {
        status: normalizeLeagueStatus(weeklyEntry.status),
        date: currentSunday,
        updatedAt: weeklyEntry.updatedAt || null,
        expiresAt: weeklyEntry.expiresAt || getSundayExpiryIso(currentSunday)
      };
    }
    return {
      status: 'PENDING',
      date: currentSunday,
      updatedAt: null,
      expiresAt: getSundayExpiryIso(currentSunday)
    };
  }

  const legacyEvent = stateData && stateData.event && typeof stateData.event === 'object'
    ? stateData.event
    : null;
  if (legacyEvent && legacyEvent.date === currentSunday && isStatusEntryActive(legacyEvent, currentSunday, now)) {
    return {
      status: normalizeLeagueStatus(legacyEvent.status),
      date: currentSunday,
      updatedAt: legacyEvent.updatedAt || null,
      expiresAt: legacyEvent.expiresAt || getSundayExpiryIso(currentSunday)
    };
  }

  return {
    status: 'PENDING',
    date: currentSunday,
    updatedAt: null,
    expiresAt: getSundayExpiryIso(currentSunday)
  };
}
