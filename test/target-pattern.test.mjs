import test from "node:test";
import assert from "node:assert/strict";
import {
  MAX_TARGET_ARROWS,
  TARGET_PATTERN_AI_PROMPT,
  parseTargetPatternText,
  serializeTargetPattern,
  deserializeTargetPattern,
  ringToRadius,
  radiusToRingPos,
  xyToClock,
  formatClock,
  computeTargetStats,
  ringToScoreValue,
  computeCenteredProjection,
  inferBowStyleFromSetup,
  buildCenterShotCoaching,
  clockToZoneIdx,
  getDiagnosticZone,
  buildGroupingCirclesMarkup,
  buildTargetSvgMarkup,
  filterRecentTargetSessions,
  analyzeTargetTrend
} from "../target-pattern.js";
import {
  leagueNotesMap,
  leagueTargetPatternsMap,
  buildArcherAnalytics
} from "../scoring-data.js";

const SAMPLE_AI_REPLY = `\`\`\`json
{
  "face_type": "USAA_SINGLE",
  "estimated_total_arrows": 6,
  "arrows": [
    { "spot": "single", "ring": "10", "pos": "outer", "clock": 3.0 },
    { "spot": "single", "ring": "9", "pos": "mid", "clock": 3.5 },
    { "spot": "single", "ring": "9", "pos": "outer", "clock": 4.2 },
    { "spot": "single", "ring": "8", "pos": "inner", "clock": 4.5 },
    { "spot": "single", "ring": "8", "pos": "mid", "clock": 5.0 },
    { "spot": "single", "ring": "9", "pos": "inner", "clock": 3.8 }
  ],
  "clusters": [],
  "pattern_shape": "tight_cluster",
  "summary": "Grouped right to low-right around 4 o'clock.",
  "coaching_note": "Check back-tension expansion and sight windage."
}
\`\`\``;

test("TARGET_PATTERN_AI_PROMPT instructs AI to return arrows and insights", () => {
  assert.match(TARGET_PATTERN_AI_PROMPT, /face_type/);
  assert.match(TARGET_PATTERN_AI_PROMPT, /summary/);
  assert.match(TARGET_PATTERN_AI_PROMPT, /coaching_note/);
});

test("parseTargetPatternText parses markdown-fenced JSON with AI insights", () => {
  const res = parseTargetPatternText(SAMPLE_AI_REPLY);
  assert.equal(res.ok, true);
  assert.equal(res.pattern.face_type, "USAA_SINGLE");
  assert.equal(res.pattern.arrows.length, 6);
  assert.equal(res.pattern.pattern_shape, "tight_cluster");
  assert.equal(res.pattern.summary, "Grouped right to low-right around 4 o'clock.");
  assert.equal(res.pattern.coaching_note, "Check back-tension expansion and sight windage.");
});

test("parseTargetPatternText rejects empty or malformed input cleanly", () => {
  assert.equal(parseTargetPatternText("").ok, false);
  assert.equal(parseTargetPatternText("not json at all").ok, false);
  assert.equal(parseTargetPatternText('{"face_type":"USAA_SINGLE","arrows":[]}').ok, false);
});

test("parseTargetPatternText enforces MAX_TARGET_ARROWS cap", () => {
  const many = Array.from({ length: 150 }, () => ({ spot: "single", ring: "9", pos: "mid", clock: 3.0 }));
  const res = parseTargetPatternText(JSON.stringify({ face_type: "USAA_SINGLE", arrows: many }));
  assert.equal(res.ok, true);
  assert.equal(res.pattern.arrows.length, MAX_TARGET_ARROWS);
});

test("serializeTargetPattern and deserializeTargetPattern roundtrip compactly without nested arrays", () => {
  const parsed = parseTargetPatternText(SAMPLE_AI_REPLY).pattern;
  const compact = serializeTargetPattern(parsed);
  assert.equal(Array.isArray(compact.arrows[0]), false);
  assert.deepEqual(compact.arrows[0], { r: "10", p: "o", c: 3 });

  // Firestore rejects nested arrays anywhere in a document.
  const hasNestedArray = (val, inArray = false) => {
    if (Array.isArray(val)) {
      if (inArray) return true;
      return val.some(item => hasNestedArray(item, true));
    }
    if (val && typeof val === "object") {
      return Object.values(val).some(v => hasNestedArray(v, false));
    }
    return false;
  };
  assert.equal(hasNestedArray(compact), false);

  const expanded = deserializeTargetPattern(compact);
  assert.equal(expanded.arrows.length, 6);
  assert.equal(expanded.arrows[0].ring, "10");
  assert.equal(expanded.arrows[0].pos, "outer");
  assert.equal(expanded.arrows[0].clock, 3);
  assert.equal(expanded.summary, parsed.summary);
  assert.equal(expanded.coaching_note, parsed.coaching_note);

  // Still deserializes legacy tuple arrays cleanly if any exist.
  const fromLegacy = deserializeTargetPattern({ ...compact, arrows: [["10", "o", 3]] });
  assert.equal(fromLegacy.arrows[0].ring, "10");
  assert.equal(fromLegacy.arrows[0].pos, "outer");
  assert.equal(fromLegacy.arrows[0].clock, 3);
});

test("serializeTargetPattern preserves non-single spot for 3-spot faces", () => {
  const res = parseTargetPatternText(JSON.stringify({
    face_type: "USAA_3SPOT_VERTICAL",
    arrows: [
      { spot: "top", ring: "10", pos: "inner", clock: 12 },
      { spot: "bottom", ring: "9", pos: "outer", clock: 6 }
    ]
  }));
  const compact = serializeTargetPattern(res.pattern);
  assert.deepEqual(compact.arrows[0], { r: "10", p: "i", c: 12, s: "top" });
  const expanded = deserializeTargetPattern(compact);
  assert.equal(expanded.arrows[0].spot, "top");
  assert.equal(expanded.arrows[1].spot, "bottom");
});

test("polar geometry helpers convert rings and clocks consistently", () => {
  assert.ok(ringToRadius("X", "mid") < 0.5);
  assert.ok(ringToRadius("9", "inner") > 1.0 && ringToRadius("9", "inner") < 1.5);
  assert.equal(radiusToRingPos(0.25).ring, "X");
  assert.equal(radiusToRingPos(1.5).ring, "9");
  assert.equal(radiusToRingPos(2.5, "NFAA_BLUE_SINGLE").ring, "3");
  assert.equal(xyToClock(0, -2), 12);
  assert.equal(xyToClock(2, 0), 3);
  assert.equal(xyToClock(0, 2), 6);
  assert.equal(xyToClock(-2, 0), 9);
  assert.equal(formatClock(3.5), "3:30");
  assert.equal(formatClock(12), "12:00");
});

test("computeTargetStats calculates group center, tightness, and diagnosis", () => {
  const parsed = parseTargetPatternText(SAMPLE_AI_REPLY).pattern;
  const st = computeTargetStats(parsed);
  assert.equal(st.count, 6);
  assert.ok(st.meanX > 0.8, "rightward bias should have positive meanX");
  assert.ok(st.meanY > 0.2, "low-right bias should have positive meanY");
  assert.ok(st.offset > 1.0);
  assert.ok(st.radius < 1.0);
  assert.equal(st.diagnosis, "Aim / Tuning Shift");
});

test("diagnostic wheel mirrors Left and Right causes for Left-Handed archers", () => {
  assert.equal(clockToZoneIdx(12), 0); // HIGH
  assert.equal(clockToZoneIdx(3), 2);  // RIGHT
  assert.equal(clockToZoneIdx(6), 4);  // LOW
  assert.equal(clockToZoneIdx(9), 6);  // LEFT

  const rhRight = getDiagnosticZone(2, "RH");
  const lhLeft = getDiagnosticZone(6, "LH");
  assert.equal(rhRight.label, "RIGHT");
  assert.equal(lhLeft.label, "LEFT");
  // RH RIGHT causes mirror to LH LEFT causes
  assert.deepEqual(rhRight.form, lhLeft.form);
});

test("buildTargetSvgMarkup renders valid SVG for USAA and NFAA faces", () => {
  const parsed = parseTargetPatternText(SAMPLE_AI_REPLY).pattern;
  const svg = buildTargetSvgMarkup(parsed, { size: 200, pins: true, heat: true, center: true, clock: true });
  assert.ok(svg.startsWith("<svg "));
  assert.ok(svg.includes("</svg>"));
  assert.ok(svg.includes("#facc15"));

  const nfaa = parseTargetPatternText(JSON.stringify({
    face_type: "NFAA_BLUE_SINGLE",
    arrows: [{ spot: "single", ring: "5", pos: "mid", clock: 12 }]
  })).pattern;
  const nfaaSvg = buildTargetSvgMarkup(nfaa, { size: 120 });
  assert.ok(nfaaSvg.includes("#1d4ed8"));
});

import { archerDirectory } from "../archer-names.js";

test("leagueTargetPatternsMap and buildArcherAnalytics carry target_pattern without changing leagueNotesMap", () => {
  const compact = serializeTargetPattern(parseTargetPatternText(SAMPLE_AI_REPLY).pattern);
  const notes = [
    { league_event_id: "ev1", archer_key: "long", archer_notes: "Steady bow arm", target_pattern: compact, updated_at: "2026-12-07T10:00:00Z" }
  ];
  const k = `ev1_${archerDirectory.key("long")}`;
  const nMap = leagueNotesMap(notes);
  const tMap = leagueTargetPatternsMap(notes);
  assert.equal(nMap[k], "Steady bow arm");
  assert.deepEqual(tMap[k], compact);

  const analytics = buildArcherAnalytics({
    events: [{ id: "ev1", name: "Practice 1", date: "2026-12-07", scoring_type: "USAA_10", ends_per_round: 1, arrows_per_end: 3 }],
    participants: [{ id: "p1", event_id: "ev1", name: "Long", archer_notes: "Good", target_pattern: compact }],
    endsByParticipant: { p1: [{ round_number: 1, end_number: 1, arrows: ["10", "9", "9"] }] }
  });
  const archerData = Object.values(analytics.archers)[0];
  const sess = archerData.sessions[0];
  assert.equal(sess.participant_id, "p1");
  assert.deepEqual(sess.target_pattern, compact);
});

function makeSessionItem(date, ring, clock, extraArrows = []) {
  const arrows = [
    { spot: "single", ring, pos: "mid", clock },
    { spot: "single", ring, pos: "inner", clock },
    { spot: "single", ring, pos: "outer", clock },
    ...extraArrows
  ];
  return {
    session: { event_id: `ev_${date}`, event_name: `Shoot ${date}`, date },
    pattern: { v: 1, face_type: "USAA_SINGLE", arrows, clusters: [] }
  };
}

test("filterRecentTargetSessions excludes sessions older than 14 days and sorts chronologically", () => {
  const items = [
    makeSessionItem("2026-12-08", "9", 3),
    makeSessionItem("2026-11-20", "8", 6), // 18 days before 2026-12-08 -> excluded
    makeSessionItem("2026-11-24", "9", 12), // exactly 14 days -> included
    makeSessionItem("2026-12-01", "10", 12)
  ];
  const recent = filterRecentTargetSessions(items, { maxDays: 14, referenceDate: "2026-12-08" });
  assert.deepEqual(recent.map(x => x.session.date), ["2026-11-24", "2026-12-01", "2026-12-08"]);
});

test("analyzeTargetTrend distinguishes single-day, equipment shift, systemic bias, and form drift", () => {
  // Single-day snapshot
  const single = analyzeTargetTrend([makeSessionItem("2026-12-08", "7", 4.5)], "RH");
  assert.equal(single.kind, "SINGLE_DAY");
  assert.equal(single.dominantZoneLabel, "LOW-RIGHT");

  // Sudden equipment shift (prior shoots centered in 10, latest jumped out to 7-ring at 9 o'clock)
  const shift = analyzeTargetTrend([
    makeSessionItem("2026-12-01", "10", 12),
    makeSessionItem("2026-12-04", "10", 6),
    makeSessionItem("2026-12-08", "7", 9)
  ], "RH");
  assert.equal(shift.kind, "EQUIPMENT_SHIFT");
  assert.equal(shift.severity, "alert");

  // Consistent directional bias across all shoots (repeatable sight/tuning offset)
  const bias = analyzeTargetTrend([
    makeSessionItem("2026-12-01", "8", 3),
    makeSessionItem("2026-12-04", "8", 3.2),
    makeSessionItem("2026-12-08", "8", 2.8)
  ], "RH");
  assert.equal(bias.kind, "SYSTEMIC_BIAS");
  assert.equal(bias.dominantZoneLabel, "RIGHT");

  // Session-to-session wandering center (form/anchor inconsistency)
  const drift = analyzeTargetTrend([
    makeSessionItem("2026-12-01", "9", 12),
    makeSessionItem("2026-12-04", "9", 6),
    makeSessionItem("2026-12-08", "9", 3)
  ], "RH");
  assert.equal(drift.kind, "FORM_DRIFT");
  assert.equal(drift.severity, "info");

  // Centered & consistent
  const stable = analyzeTargetTrend([
    makeSessionItem("2026-12-01", "10", 12, [{ spot: "single", ring: "10", pos: "mid", clock: 6 }]),
    makeSessionItem("2026-12-08", "10", 3, [{ spot: "single", ring: "10", pos: "mid", clock: 9 }])
  ], "RH");
  assert.equal(stable.kind, "STABLE_CENTERED");
  assert.equal(stable.severity, "good");
});

test("computeTargetStats calculates monotonic radial percentiles (p50 <= p80 <= p90 <= p95)", () => {
  const parsed = parseTargetPatternText(SAMPLE_AI_REPLY).pattern;
  const st = computeTargetStats(parsed);
  assert.ok(st.percentiles);
  assert.ok(st.percentiles.p50 > 0);
  assert.ok(st.percentiles.p50 <= st.percentiles.p80);
  assert.ok(st.percentiles.p80 <= st.percentiles.p90);
  assert.ok(st.percentiles.p90 <= st.percentiles.p95);

  const empty = computeTargetStats([]);
  assert.deepEqual(empty.percentiles, { p50: 0, p80: 0, p90: 0, p95: 0 });
});

test("buildGroupingCirclesMarkup and buildTargetSvgMarkup render clipped P50 and P90 circles", () => {
  const parsed = parseTargetPatternText(SAMPLE_AI_REPLY).pattern;
  const st = computeTargetStats(parsed);
  const markup = buildGroupingCirclesMarkup(st, 150, 150, 22, { showLabels: true, outerPx: 132 });
  assert.ok(markup.includes('data-grouping-ring="p90"'));
  assert.ok(markup.includes('data-grouping-ring="p50"'));
  assert.ok(markup.includes("<clipPath"));
  assert.ok(markup.includes(">P50<"));
  assert.ok(markup.includes(">P90<"));
  // Outer ring (p90) must be rendered before inner ring (p50) for clean fill layering
  assert.ok(markup.indexOf('data-grouping-ring="p90"') < markup.indexOf('data-grouping-ring="p50"'));

  // Full-size reconstructed target includes P50/P90 circles; tiny thumbnail skips them
  const fullSvg = buildTargetSvgMarkup(parsed, { size: 200 });
  assert.ok(fullSvg.includes('data-grouping-ring="p50"'));
  assert.ok(fullSvg.includes('data-grouping-ring="p90"'));
  const thumbSvg = buildTargetSvgMarkup(parsed, { size: 64 });
  assert.equal(thumbSvg.includes('data-grouping-ring="p50"'), false);
});

test("ringToScoreValue maps USAA and NFAA rings accurately", () => {
  assert.equal(ringToScoreValue("X", "USAA_SINGLE"), 10);
  assert.equal(ringToScoreValue("9", "USAA_SINGLE"), 9);
  assert.equal(ringToScoreValue("M", "USAA_SINGLE"), 0);
  assert.equal(ringToScoreValue("X", "NFAA_BLUE_SINGLE"), 5);
  assert.equal(ringToScoreValue("4", "NFAA_BLUE_SINGLE"), 4);
  assert.equal(ringToScoreValue("10", "NFAA_BLUE_SINGLE"), 0);
});

test("computeCenteredProjection quantifies center-shot score gain, % improvement, and significance", () => {
  const parsed = parseTargetPatternText(SAMPLE_AI_REPLY).pattern;
  // Tight off-center cluster around 4 o'clock -> centering recovers clear points
  const proj = computeCenteredProjection(parsed, {
    actualScore: 258,
    sessionArrows: 30,
    sessionCount: 3
  });
  assert.equal(proj.actualScore, 258);
  assert.equal(proj.maxSessionScore, 300);
  assert.ok(proj.adjustedScore > proj.actualScore);
  assert.ok(proj.ptsGain > 0);
  assert.equal(proj.totalPtsGainWindow, proj.ptsGain * 3);
  assert.ok(proj.improvementPct > 0);
  assert.equal(proj.isSignificant, true);
  assert.ok(Math.abs((proj.posSharePct + proj.spreadSharePct) - 100) < 0.01);

  // centerFactor = 0 produces zero gain
  const zeroShift = computeCenteredProjection(parsed, {
    actualScore: 258,
    sessionArrows: 30,
    centerFactor: 0
  });
  assert.equal(zeroShift.ptsGain, 0);
  assert.equal(zeroShift.adjustedScore, 258);

  // Well-centered wide group triggers statistical guardrail (isSignificant === false)
  const centeredWide = [
    { rx: -1.6, ry: -1.2 }, { rx: 1.6, ry: -1.1 },
    { rx: -1.5, ry: 1.2 }, { rx: 1.5, ry: 1.1 },
    { rx: 0.1, ry: -1.7 }, { rx: -0.1, ry: 1.7 }
  ];
  const wideProj = computeCenteredProjection(centeredWide, { actualScore: 255, sessionArrows: 30 });
  assert.equal(wideProj.isSignificant, false);
  assert.equal(wideProj.confidenceLabel, "Centered — Train Spread");
});

test("inferBowStyleFromSetup distinguishes Olympic Recurve and Barebow loadouts", () => {
  assert.equal(inferBowStyleFromSetup({ name: "Olympic Recurve 18m", weights_desc: '30" long rod + v-bar' }), "olympic");
  assert.equal(inferBowStyleFromSetup({ name: "Indoor Primary · Barebow 18m", notes: "18m crawl: 18mm" }), "barebow");
  assert.equal(inferBowStyleFromSetup(null), "barebow");
});

test("buildCenterShotCoaching provides accurate Olympic Recurve and Barebow (RH/LH) instructions", () => {
  const parsed = parseTargetPatternText(SAMPLE_AI_REPLY).pattern; // grouped low-right (~4:00)
  const proj = computeCenteredProjection(parsed, { actualScore: 258, sessionArrows: 30 });

  // Olympic Recurve follows the arrow: low-right -> move pin DOWN and RIGHT
  const oly = buildCenterShotCoaching(proj, { bowStyle: "olympic", hand: "RH", distanceM: 18 });
  assert.equal(oly.isSignificant, true);
  assert.match(oly.shortSummary, /DOWN/i);
  assert.match(oly.shortSummary, /RIGHT/i);

  // Barebow Stringwalking RH low-right -> shorten crawl (UP) and stiffen plunger (CW)
  const bbRh = buildCenterShotCoaching(proj, { bowStyle: "barebow", barebowAim: "stringwalk", hand: "RH", distanceM: 18 });
  assert.match(bbRh.steps[0].action, /Shorten crawl \(UP/i);
  assert.match(bbRh.steps[1].action, /Stiffen CW/i);

  // Barebow Stringwalking LH low-right -> horizontal plunger direction mirrors to Soften CCW
  const bbLh = buildCenterShotCoaching(proj, { bowStyle: "barebow", barebowAim: "stringwalk", hand: "LH", distanceM: 18 });
  assert.match(bbLh.steps[1].action, /Soften CCW/i);

  // Barebow Gap shooting low-right -> aim HIGHER
  const bbGap = buildCenterShotCoaching(proj, { bowStyle: "barebow", barebowAim: "gap", hand: "RH", distanceM: 18 });
  assert.match(bbGap.steps[0].action, /Aim HIGHER/i);
});

test("buildTargetSvgMarkup renders minimal P50-only NOW vs ADJ center-shot comparison without duplicate pins", () => {
  const parsed = parseTargetPatternText(SAMPLE_AI_REPLY).pattern;
  const svg = buildTargetSvgMarkup(parsed, { size: 200, showCenterShot: true });
  assert.ok(svg.includes('data-centershot-ring="1"'));
  assert.ok(svg.includes('data-centershot-vector="1"'));
  assert.ok(svg.includes('>NOW<'));
  assert.ok(svg.includes('>ADJ<'));
  assert.equal(svg.includes('data-centershot-pin="1"'), false);
  assert.equal(svg.includes('data-grouping-ring="p90"'), false);
});



