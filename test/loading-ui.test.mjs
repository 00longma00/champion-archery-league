import test from 'node:test';
import assert from 'node:assert/strict';
import {
  CACHE_PREFIX,
  readCache,
  writeCache,
  clearCache,
  buildRosterSkeletonHtml,
  buildMessageBoardSkeletonHtml,
  buildHubEventsSkeletonHtml,
  buildAnalyticsSkeletonHtml,
  createProgressController
} from '../loading-ui.js';

function createMemoryStorage() {
  const map = new Map();
  return {
    getItem(k) {
      return map.has(k) ? map.get(k) : null;
    },
    setItem(k, v) {
      map.set(k, String(v));
    },
    removeItem(k) {
      map.delete(k);
    },
    _map: map
  };
}

test('writeCache and readCache roundtrip valid entries under CACHE_PREFIX', () => {
  const storage = createMemoryStorage();
  const payload = { upcomingSunday: '2026-12-13', rsvps: [{ name: 'Long', status: 'YES' }] };

  const ok = writeCache('rsvp_state', payload, { nowMs: 1_000_000, storage });
  assert.equal(ok, true);
  assert.equal(storage._map.has(CACHE_PREFIX + 'rsvp_state'), true);

  const loaded = readCache('rsvp_state', { maxAgeMs: 60_000, nowMs: 1_030_000, storage });
  assert.deepEqual(loaded, payload);
});

test('readCache expires entries older than maxAgeMs and removes them', () => {
  const storage = createMemoryStorage();
  writeCache('hub_public', { events: [1, 2] }, { nowMs: 1000, storage });

  const expired = readCache('hub_public', { maxAgeMs: 5000, nowMs: 7000, storage });
  assert.equal(expired, null);
  assert.equal(storage._map.has(CACHE_PREFIX + 'hub_public'), false);
});

test('readCache safely returns null on corrupted JSON and clearCache deletes entries', () => {
  const storage = createMemoryStorage();
  storage.setItem(CACHE_PREFIX + 'broken', '{not valid json');
  assert.equal(readCache('broken', { storage }), null);

  writeCache('temp', { a: 1 }, { storage });
  clearCache('temp', { storage });
  assert.equal(readCache('temp', { storage }), null);
});

test('skeleton builders emit valid shimmer markup with clamped counts', () => {
  const roster = buildRosterSkeletonHtml(3);
  assert.match(roster, /role="status"/);
  assert.match(roster, /cal-skel/);
  assert.equal((roster.match(/w-9 h-9 rounded-full cal-skel/g) || []).length, 3);

  const mb = buildMessageBoardSkeletonHtml(2);
  assert.match(mb, /Loading messages/);
  assert.equal((mb.match(/w-7 h-7 rounded-full cal-skel/g) || []).length, 2);

  const hub = buildHubEventsSkeletonHtml(4);
  assert.match(hub, /Loading events/);
  assert.equal((hub.match(/rounded-2xl border border-slate-200/g) || []).length, 4);

  const analytics = buildAnalyticsSkeletonHtml();
  assert.match(analytics, /Loading analytics/);
  assert.match(analytics, /cal-skel/);
});

test('createProgressController reference-counts concurrent operations cleanly', async () => {
  const ctrl = createProgressController({ doc: null });
  assert.equal(ctrl.getActiveCount(), 0);

  ctrl.start();
  ctrl.start();
  assert.equal(ctrl.getActiveCount(), 2);

  ctrl.done();
  assert.equal(ctrl.getActiveCount(), 1);

  ctrl.done();
  ctrl.done(); // extra done never goes negative
  assert.equal(ctrl.getActiveCount(), 0);

  const result = await ctrl.track(async () => {
    assert.equal(ctrl.getActiveCount(), 1);
    return 42;
  });
  assert.equal(result, 42);
  assert.equal(ctrl.getActiveCount(), 0);
});
