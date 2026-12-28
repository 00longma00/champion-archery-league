import test from "node:test";
import assert from "node:assert/strict";
import {
  buildPbCondition,
  buildPbEntry,
  computePbRecords,
  resolveLiveParticipantPb,
  formatPbConditionShort,
  formatPbConditionFull
} from "../pb-tracker.js";

function makeEnds(totalScore, { rounds = 1, endsPerRound = 10, arrowsPerEnd = 3, scoringType = "USAA_10" } = {}) {
  const totalEnds = rounds * endsPerRound;
  const basePerEnd = Math.floor(totalScore / totalEnds);
  let remainder = totalScore - basePerEnd * totalEnds;
  const ends = [];
  for (let r = 1; r <= rounds; r++) {
    for (let e = 1; e <= endsPerRound; e++) {
      const endTotal = basePerEnd + (remainder > 0 ? 1 : 0);
      if (remainder > 0) remainder--;
      const arrows = Array.from({ length: arrowsPerEnd }, () => (scoringType.startsWith("NFAA") ? "5" : "9"));
      ends.push({
        round_number: r,
        end_number: e,
        arrows,
        end_total: endTotal,
        x_count: 1,
        ten_count: 2
      });
    }
  }
  return ends;
}

test("buildPbCondition buckets by total arrows per session (30 Arr vs 60 Arr) and separates categories, distances, faces, and disciplines", () => {
  const baseEv = {
    session_category: "League",
    scoring_type: "USAA_10",
    rounds: 1,
    ends_per_round: 10,
    arrows_per_end: 3,
    distance: "18m",
    target_face: "Multi-color face"
  };
  const part = { name: "Long Ma", bow_category: "BAREBOW" };

  const cLeague10x3 = buildPbCondition(baseEv, part);
  const cLeague5x6 = buildPbCondition({ ...baseEv, ends_per_round: 5, arrows_per_end: 6 }, part);
  const cPractice30 = buildPbCondition({ ...baseEv, session_category: "Practice" }, part);
  const cComp30 = buildPbCondition({ ...baseEv, session_category: "Competition" }, part);
  const cLeague60 = buildPbCondition({ ...baseEv, rounds: 2 }, part);
  const cLeague10x6 = buildPbCondition({ ...baseEv, ends_per_round: 10, arrows_per_end: 6 }, part);
  const cOutdoor50m = buildPbCondition({ ...baseEv, distance: "50m" }, part);
  const cOutdoor122 = buildPbCondition({ ...baseEv, target_face: "122cm Outdoor Face" }, part);
  const cOlympic = buildPbCondition(baseEv, { ...part, bow_category: "OLYMPIC_RECURVE" });

  // 30-arrow (10x3, 5x6) and 60-arrow (2x10x3, 10x6) share the same PB bucket
  assert.equal(cLeague10x3.key, cLeague5x6.key);
  assert.equal(cLeague10x3.key, cLeague60.key);
  assert.equal(cLeague60.key, cLeague10x6.key);

  const distinctKeys = new Set([
    cLeague10x3.key,
    cPractice30.key,
    cComp30.key,
    cOutdoor50m.key,
    cOutdoor122.key,
    cOlympic.key
  ]);
  assert.equal(distinctKeys.size, 6);
  assert.equal(cLeague10x3.sessionLayout, "30 Arr");
  assert.equal(cLeague60.sessionLayout, "60 Arr");
  assert.equal(formatPbConditionShort(cLeague10x3), "League · 18m · 30 Arr");
  assert.match(formatPbConditionFull(cLeague10x3), /League · USAA 10-Ring 30 Arr · 18m · Multi-color face/);

  // Cross-length comparison by per-arrow rate: 516/600 (8.60) beats 254/300 (8.47),
  // whereas 480/600 (8.00) does NOT beat 254/300 (8.47).
  const ev30 = { ...baseEv, id: "m30", date: "2026-12-01", session_category: "Practice" };
  const ev60Low = { ...baseEv, id: "m60a", date: "2026-12-08", session_category: "Practice", rounds: 2 };
  const ev60High = { ...baseEv, id: "m60b", date: "2026-12-15", session_category: "Practice", rounds: 2 };
  const crossRes = computePbRecords([
    buildPbEntry({ event: ev30, participant: { id: "p1", name: "Long Ma", bow_category: "BAREBOW" }, ends: makeEnds(254), defaultCategory: "Practice" }),
    buildPbEntry({ event: ev60Low, participant: { id: "p2", name: "Long Ma", bow_category: "BAREBOW" }, ends: makeEnds(480, { rounds: 2 }), defaultCategory: "Practice" }),
    buildPbEntry({ event: ev60High, participant: { id: "p3", name: "Long Ma", bow_category: "BAREBOW" }, ends: makeEnds(516, { rounds: 2 }), defaultCategory: "Practice" })
  ]);
  assert.equal(crossRes.bySessionKey["m60a__long ma"].isNewPb, false);
  assert.equal(crossRes.bySessionKey["m60b__long ma"].isNewPb, true);
  assert.equal(crossRes.archerCards[0].pbs.length, 1);
  assert.equal(crossRes.archerCards[0].pbs[0].score, 516);
  assert.equal(crossRes.archerCards[0].pbs[0].avgPerArrow, 8.6);

  // Full-sized face, 3-spot, and multi-color face variants unify into the same PB bucket
  const cFullSized = buildPbCondition({ ...baseEv, target_face: "Full sized face" }, part);
  const cFullSizeHyphen = buildPbCondition({ ...baseEv, target_face: "Full-size 40cm face" }, part);
  const cMulticolored = buildPbCondition({ ...baseEv, target_face: "Multicolored" }, part);
  const cSingleSpot = buildPbCondition({ ...baseEv, target_face: "40cm single spot" }, part);
  const cThreeSpot = buildPbCondition({ ...baseEv, target_face: "40cm 3-Spot Vertical" }, part);
  assert.equal(cFullSized.key, cLeague10x3.key);
  assert.equal(cFullSizeHyphen.key, cLeague10x3.key);
  assert.equal(cMulticolored.key, cLeague10x3.key);
  assert.equal(cSingleSpot.key, cLeague10x3.key);
  assert.equal(cThreeSpot.key, cLeague10x3.key);
  assert.equal(cThreeSpot.targetFace, "Multi-color face");
  assert.notEqual(cOutdoor122.key, cLeague10x3.key);

  // Odd practice sessions (not a multiple of 30 arrows) are filtered out
  const oddEv18 = { ...baseEv, id: "odd1", session_category: "Practice", ends_per_round: 6, arrows_per_end: 3 };
  const oddEv36 = { ...baseEv, id: "odd2", session_category: "Practice", ends_per_round: 6, arrows_per_end: 6 };
  const oddEv45 = { ...baseEv, id: "odd3", session_category: "Practice", ends_per_round: 9, arrows_per_end: 5 };
  assert.equal(buildPbEntry({ event: oddEv18, participant: { id: "p1", name: "Long Ma" }, ends: makeEnds(150, { endsPerRound: 6, arrowsPerEnd: 3 }), defaultCategory: "Practice" }), null);
  assert.equal(buildPbEntry({ event: oddEv36, participant: { id: "p2", name: "Long Ma" }, ends: makeEnds(300, { endsPerRound: 6, arrowsPerEnd: 6 }), defaultCategory: "Practice" }), null);
  assert.equal(buildPbEntry({ event: oddEv45, participant: { id: "p3", name: "Long Ma" }, ends: makeEnds(360, { endsPerRound: 9, arrowsPerEnd: 5 }), defaultCategory: "Practice" }), null);
});

test("computePbRecords marks debut as baseline (not isNewPb), flags improvements, ignores ties, and merges aliases", () => {
  const ev1 = { id: "e1", name: "Week 1", date: "2026-12-01", scoring_type: "USAA_10", rounds: 1, ends_per_round: 10, arrows_per_end: 3 };
  const ev2 = { id: "e2", name: "Week 2", date: "2026-12-08", scoring_type: "USAA_10", rounds: 1, ends_per_round: 10, arrows_per_end: 3 };
  const ev3 = { id: "e3", name: "Week 3", date: "2026-12-15", scoring_type: "USAA_10", rounds: 1, ends_per_round: 10, arrows_per_end: 3 };
  const ev4 = { id: "e4", name: "Week 4", date: "2026-12-22", scoring_type: "USAA_10", rounds: 1, ends_per_round: 10, arrows_per_end: 3 };

  const entries = [
    // Alias "Long" vs canonical "Long Ma"
    buildPbEntry({ event: ev1, participant: { id: "p1", name: "Long", bow_category: "BAREBOW" }, ends: makeEnds(240), equipment: { name: "Setup A" } }),
    buildPbEntry({ event: ev2, participant: { id: "p2", name: "Long Ma", bow_category: "BAREBOW" }, ends: makeEnds(240), equipment: { name: "Setup A" } }), // exact tie
    buildPbEntry({ event: ev3, participant: { id: "p3", name: "Long Ma", bow_category: "BAREBOW" }, ends: makeEnds(252), equipment: { name: "Setup B" } }), // PB with different loadout (same bucket)
    buildPbEntry({ event: ev4, participant: { id: "p4", name: "Long Ma", bow_category: "BAREBOW" }, ends: makeEnds(248), equipment: { name: "Setup B" } })  // below PB
  ];

  const res = computePbRecords(entries, { nowMs: Date.parse("2026-12-27T12:00:00Z") });

  const r1 = res.bySessionKey["e1__long ma"];
  const r2 = res.bySessionKey["e2__long ma"];
  const r3 = res.bySessionKey["e3__long ma"];
  const r4 = res.bySessionKey["e4__long ma"];

  assert.equal(r1.isBaseline, true);
  assert.equal(r1.isNewPb, false);
  assert.equal(r1.isAllTimeBest, false);

  assert.equal(r2.isNewPb, false); // tie does not trigger PB
  assert.equal(r3.isNewPb, true);
  assert.equal(r3.prevPb, 240);
  assert.equal(r3.delta, 12);
  assert.equal(r3.isAllTimeBest, true);
  assert.equal(r3.equipment.name, "Setup B"); // equipment stored as metadata

  assert.equal(r4.isNewPb, false);
  assert.equal(r4.currentBestScore, 252);

  assert.equal(res.byEventNewPbCount["e3"], 1);
  assert.equal(res.byEventNewPbCount["e1"], undefined);

  assert.equal(res.archerCards.length, 1);
  assert.equal(res.archerCards[0].name, "Long Ma");
  assert.equal(res.archerCards[0].cardNo, "#01");
  assert.equal(res.archerCards[0].hasRecentNewPb, true);
  assert.equal(res.archerCards[0].pbs.length, 1);
  assert.equal(res.archerCards[0].pbs[0].score, 252);
});

test("computePbRecords excludes test league events and incomplete rounds", () => {
  const testEv = { id: "t1", name: "Test Event", date: "2026-12-01", scoring_type: "USAA_10", rounds: 1, ends_per_round: 10, arrows_per_end: 3 };
  const realEv = { id: "r1", name: "Sunday League", date: "2026-12-08", scoring_type: "USAA_10", rounds: 1, ends_per_round: 10, arrows_per_end: 3 };

  const eTest = buildPbEntry({ event: testEv, participant: { id: "p1", name: "Alex Grossman" }, ends: makeEnds(270) });
  assert.equal(eTest, null);

  // Only 9 of 10 ends completed
  const partialEnds = makeEnds(240).slice(0, 9);
  const ePartial = buildPbEntry({ event: realEv, participant: { id: "p2", name: "Alex Grossman" }, ends: partialEnds });
  assert.equal(ePartial.isComplete, false);

  const res = computePbRecords([ePartial]);
  assert.equal(res.archerCards.length, 0);
});

test("resolveLiveParticipantPb immediately highlights a newly finished PB in the active event", () => {
  const prevEv = { id: "e1", name: "Week 1", date: "2026-12-10", scoring_type: "USAA_10", rounds: 1, ends_per_round: 10, arrows_per_end: 3 };
  const liveEv = { id: "e2", name: "Week 2", date: "2026-12-27", scoring_type: "USAA_10", rounds: 1, ends_per_round: 10, arrows_per_end: 3 };

  const pbIndex = computePbRecords([
    buildPbEntry({ event: prevEv, participant: { id: "p1", name: "Weijia Li", bow_category: "BAREBOW" }, ends: makeEnds(237) })
  ]);

  // Mid-round (incomplete): does not flag isNewPb, exposes prior PB reference
  const midRes = resolveLiveParticipantPb(pbIndex, liveEv, {
    id: "p2",
    name: "Weijia Li",
    bow_category: "BAREBOW",
    running_total: 220,
    arrows_shot: 27,
    ends_completed: 9
  });
  assert.equal(midRes.isNewPb, false);
  assert.equal(midRes.prevPb, 237);

  // Completed round beating prior 237 -> triggers isNewPb live!
  const doneRes = resolveLiveParticipantPb(pbIndex, liveEv, {
    id: "p2",
    name: "Weijia Li",
    bow_category: "BAREBOW",
    running_total: 243,
    arrows_shot: 30,
    ends_completed: 10
  });
  assert.equal(doneRes.isNewPb, true);
  assert.equal(doneRes.prevPb, 237);
  assert.equal(doneRes.delta, 6);
});

test("computePbRecords orders archer card PBs with League first (front default), then Competition, then Practice", () => {
  const leagueEv = { id: "l1", name: "Sunday League", date: "2026-12-01", session_category: "League", scoring_type: "USAA_10", rounds: 1, ends_per_round: 10, arrows_per_end: 3 };
  const compEv = { id: "c1", name: "State Indoor", date: "2026-12-10", session_category: "Competition", is_private_source: true, scoring_type: "USAA_10", rounds: 2, ends_per_round: 10, arrows_per_end: 3 };
  const pracEv = { id: "p1", name: "Evening Practice", date: "2026-12-26", session_category: "Practice", is_private_source: true, scoring_type: "USAA_10", rounds: 1, ends_per_round: 5, arrows_per_end: 6 };

  const res = computePbRecords([
    buildPbEntry({ event: pracEv, participant: { id: "pp1", name: "Long Ma", bow_category: "BAREBOW" }, ends: makeEnds(265, { endsPerRound: 5, arrowsPerEnd: 6 }), defaultCategory: "Practice" }),
    buildPbEntry({ event: compEv, participant: { id: "pc1", name: "Long Ma", bow_category: "BAREBOW" }, ends: makeEnds(498, { rounds: 2 }), defaultCategory: "Competition" }),
    buildPbEntry({ event: leagueEv, participant: { id: "pl1", name: "Long Ma", bow_category: "BAREBOW" }, ends: makeEnds(254), defaultCategory: "League" })
  ]);

  assert.equal(res.archerCards.length, 1);
  const categories = res.archerCards[0].pbs.map(p => p.condition.category);
  assert.deepEqual(categories, ["League", "Competition", "Practice"]);
  assert.equal(res.archerCards[0].pbs[0].isPrivateSource, false);
  assert.equal(res.archerCards[0].pbs[1].isPrivateSource, true);
  assert.equal(res.archerCards[0].pbs[2].isPrivateSource, true);
});

