import test from 'node:test';
import assert from 'node:assert/strict';
import {
  DEFAULT_ARROW_IDS,
  normalizeSessionMode,
  normalizeSetupProfile,
  normalizeArrowSet,
  normalizeHubGear,
  getArcherSetupProfiles,
  getDefaultSetupForArcher,
  getArcherArrowSets,
  normalizeArrowEntries,
  computeSetupFieldDiffs,
  buildEquipmentComparison,
  buildPerArrowReport,
  buildEquipmentTrendSvg,
  buildPerArrowDivergingSvg
} from '../equipment-diagnostics.js';
import {
  leagueSetupIdsMap,
  buildScoreSummary,
  buildPrivateSessionData,
  buildSyncedLeagueCard,
  buildArcherAnalytics
} from '../scoring-data.js';

test('normalizeSessionMode defaults safely to standard and accepts per_arrow', () => {
  assert.equal(normalizeSessionMode('per_arrow'), 'per_arrow');
  assert.equal(normalizeSessionMode('PER_ARROW'), 'per_arrow');
  assert.equal(normalizeSessionMode('standard'), 'standard');
  assert.equal(normalizeSessionMode(undefined), 'standard');
  assert.equal(normalizeSessionMode('unknown'), 'standard');
});

test('normalizeHubGear and archer filters isolate per-archer setups and resolve aliases', () => {
  const gear = normalizeHubGear({
    setup_profiles: [
      { setup_id: 's1', owner_name: 'Long', name: '8 oz Bottom', weights_desc: '8 oz', is_default: false },
      { setup_id: 's2', owner_name: 'Long Ma', name: '10 oz Bottom', weights_desc: '10 oz', is_default: true },
      { setup_id: 's3', owner_name: 'Weijia', name: 'WNS 6 oz', weights_desc: '6 oz', is_default: true }
    ],
    arrow_sets: [
      { arrow_set_id: 'a1', owner_name: 'Long', name: 'X23 Indoor', arrow_ids: ['1', '2', '3', '4'] },
      { arrow_set_id: 'a2', owner_name: 'Weijia', name: 'Carbon One', arrow_ids: [] }
    ]
  });

  const longSetups = getArcherSetupProfiles(gear, 'Long Ma');
  assert.equal(longSetups.length, 2);
  assert.equal(getDefaultSetupForArcher(gear, 'Long')?.setup_id, 's2');
  assert.equal(getDefaultSetupForArcher(gear, 'Weijia')?.setup_id, 's3');

  const weijiaSets = getArcherArrowSets(gear, 'Weijia');
  assert.equal(weijiaSets.length, 1);
  assert.deepEqual(weijiaSets[0].arrow_ids, DEFAULT_ARROW_IDS);
});

test('normalizeArrowEntries sorts Hi->Lo while preserving arrow_id pairings', () => {
  const entries = normalizeArrowEntries([
    { score: '8', arrow_id: '9' },
    { score: 'X', arrow_id: '2' },
    { score: '10', arrow_id: '5' }
  ], 'USAA_10');
  assert.deepEqual(entries, [
    { score: 'X', arrow_id: '2' },
    { score: '10', arrow_id: '5' },
    { score: '8', arrow_id: '9' }
  ]);
});

test('computeSetupFieldDiffs highlights only differing gear specs', () => {
  const a = normalizeSetupProfile({ setup_id: 'a', name: 'A', riser: 'Gillo GT', weights_desc: '8 oz', arrows: 'X23' });
  const b = normalizeSetupProfile({ setup_id: 'b', name: 'B', riser: 'Gillo GT', weights_desc: '10 oz', arrows: 'X23' });
  const res = computeSetupFieldDiffs([a, b]);
  assert.equal(res.diffs.length, 1);
  assert.equal(res.diffs[0].field, 'weights_desc');
  assert.deepEqual(res.diffs[0].values, ['8 oz', '10 oz']);
  assert.ok(res.same.includes('Riser'));
  assert.ok(res.same.includes('Arrows'));
});

test('buildEquipmentComparison pools sessions per preset, respects category filter, and builds SVG', () => {
  const sA = normalizeSetupProfile({ setup_id: 'sA', name: '8 oz', weights_desc: '8 oz' });
  const sB = normalizeSetupProfile({ setup_id: 'sB', name: '10 oz', weights_desc: '10 oz' });
  const sessions = [
    {
      event_id: 'e1', date: '2026-11-10', event_name: 'Practice 1', session_category: 'Practice',
      scoring_type: 'USAA_10', setup_id: 'sA', total_score: 24, arrows_shot: 3, avg_per_arrow: 8.0,
      ends: [{ arrows: ['9', '8', '7'] }]
    },
    {
      event_id: 'e2', date: '2026-11-20', event_name: 'League 1', session_category: 'League',
      scoring_type: 'USAA_10', setup_id: 'sB', total_score: 29, arrows_shot: 3, avg_per_arrow: 9.67,
      ends: [{ arrows: ['X', '10', '9'] }]
    }
  ];

  const all = buildEquipmentComparison(sessions, [sA, sB], { categoryFilter: 'ALL' });
  assert.equal(all.rows[0].arrows, 3);
  assert.equal(all.rows[0].avg, 8);
  assert.equal(all.rows[0].norm300, 240);
  assert.equal(all.rows[1].arrows, 3);
  assert.equal(all.rows[1].avg, 9.67);
  assert.equal(all.timelinePoints.length, 2);
  const svg = buildEquipmentTrendSvg(all.timelinePoints);
  assert.ok(svg.includes('<svg') && svg.includes('eq-trend-dot'));

  const leagueOnly = buildEquipmentComparison(sessions, [sA, sB], { categoryFilter: 'League' });
  assert.equal(leagueOnly.rows[0].arrows, 0);
  assert.equal(leagueOnly.rows[1].arrows, 3);
});

test('buildPerArrowReport computes session-relative delta and buckets Inspect vs Competition shafts', () => {
  const aset = normalizeArrowSet({ arrow_set_id: 'aset1', name: 'X23', arrow_ids: ['1', '2', '9'] });
  // Session 1: avg = (10+10+10+9+9+9+7+7+6)/9 = 8.556
  // Session 2: avg = (10+10+9+9+9+8+6+6+7)/9 = 8.222
  // Arrow #1 scores 10,10,10,10,10,9 -> strong positive delta
  // Arrow #9 scores 7,7,6,6,6,7 -> strong negative delta -> Inspect
  const sessions = [
    {
      event_id: 'e1', date: '2026-12-01', event_name: 'Diag 1', scoring_type: 'USAA_10', arrow_set_id: 'aset1',
      ends: [
        { arrow_entries: [{ score: '10', arrow_id: '1' }, { score: '9', arrow_id: '2' }, { score: '7', arrow_id: '9' }] },
        { arrow_entries: [{ score: '10', arrow_id: '1' }, { score: '9', arrow_id: '2' }, { score: '7', arrow_id: '9' }] },
        { arrow_entries: [{ score: '10', arrow_id: '1' }, { score: '9', arrow_id: '2' }, { score: '6', arrow_id: '9' }] }
      ]
    },
    {
      event_id: 'e2', date: '2026-12-10', event_name: 'Diag 2', scoring_type: 'USAA_10', arrow_set_id: 'aset1',
      ends: [
        { arrow_entries: [{ score: '10', arrow_id: '1' }, { score: '9', arrow_id: '2' }, { score: '6', arrow_id: '9' }] },
        { arrow_entries: [{ score: '10', arrow_id: '1' }, { score: '9', arrow_id: '2' }, { score: '6', arrow_id: '9' }] },
        { arrow_entries: [{ score: '9', arrow_id: '1' }, { score: '8', arrow_id: '2' }, { score: '7', arrow_id: '9' }] }
      ]
    }
  ];

  const report = buildPerArrowReport(sessions, aset, { minShots: 6 });
  assert.equal(report.sessionCount, 2);
  assert.equal(report.totalTaggedShots, 18);
  const r1 = report.rows.find(r => r.arrow_id === '1');
  const r9 = report.rows.find(r => r.arrow_id === '9');
  assert.equal(r1.tier, 'Competition');
  assert.ok(r1.meanDelta > 1.0);
  assert.equal(r9.tier, 'Inspect');
  assert.ok(r9.meanDelta < -1.0);
  assert.equal(r9.lowPct, 100);

  const svg = buildPerArrowDivergingSvg(report.byIdRows, 6);
  assert.ok(svg.includes('<svg') && svg.includes('#9'));
});

test('scoring-data backward-compat: leagueSetupIdsMap, buildScoreSummary arrow_entries, and analytics carry setup_id', () => {
  const setupMap = leagueSetupIdsMap([
    { league_event_id: 'ev1', archer_key: 'long', setup_id: 's1', updated_at: '2026-12-01T00:00:00Z' },
    { league_event_id: 'ev1', archer_key: 'long ma', setup_id: 's2', updated_at: '2026-12-02T00:00:00Z' }
  ]);
  assert.equal(setupMap['ev1_long ma'], 's2');

  const summary = buildScoreSummary([
    {
      round_number: 1, end_number: 1, arrows: ['X', '10', '9'],
      arrow_entries: [{ score: 'X', arrow_id: '4' }, { score: '10', arrow_id: '2' }, { score: '9', arrow_id: '7' }],
      end_total: 29, x_count: 1, ten_count: 2
    },
    {
      round_number: 1, end_number: 2, arrows: ['9', '9', '8'],
      end_total: 26, x_count: 0, ten_count: 0
    }
  ]);
  assert.deepEqual(summary.ends[0].arrow_entries, [
    { score: 'X', arrow_id: '4' },
    { score: '10', arrow_id: '2' },
    { score: '9', arrow_id: '7' }
  ]);
  assert.equal('arrow_entries' in summary.ends[1], false);

  const priv = buildPrivateSessionData({
    event: { id: 'pe1', name: 'Diag', date: '2026-12-20', mode: 'per_arrow', arrow_set_id: 'aset1', rounds: 1, ends_per_round: 10, arrows_per_end: 3, scoring_type: 'USAA_10' },
    participants: [{ id: 'p1', event_id: 'pe1', name: 'Long', setup_id: 's2', bale_number: 1, position: 'A' }],
    scores: []
  });
  assert.equal(priv.data.participants[0].setup_id, 's2');

  const card = buildSyncedLeagueCard(
    { id: 'ev1', name: 'Sunday League', date: '2026-12-20', rounds: 1, ends_per_round: 10, arrows_per_end: 3, scoring_type: 'USAA_10' },
    [{ id: 'lp1', event_id: 'ev1', name: 'Long' }],
    { lp1: [{ round_number: 1, end_number: 1, arrows: ['10', '9', '9'], end_total: 28, x_count: 0, ten_count: 1 }] },
    { linkedArchers: ['Long Ma'], setupIdsMap: setupMap }
  );
  assert.equal(card.participant_summaries[0].setup_id, 's2');

  const ana = buildArcherAnalytics({
    events: [{ id: 'pe1', name: 'Diag', date: '2026-12-20', mode: 'per_arrow', arrow_set_id: 'aset1', rounds: 1, ends_per_round: 10, arrows_per_end: 3, scoring_type: 'USAA_10' }],
    participants: [{ id: 'p1', event_id: 'pe1', name: 'Long', setup_id: 's2' }],
    endsByParticipant: { p1: summary.ends }
  });
  const sess = Object.values(ana.archers)[0].sessions[0];
  assert.equal(sess.setup_id, 's2');
  assert.equal(sess.mode, 'per_arrow');
  assert.equal(sess.arrow_set_id, 'aset1');
  assert.equal(sess.ends[0].arrow_entries[0].arrow_id, '4');
});
