import test from "node:test";
import assert from "node:assert/strict";
import {
  SCORECARD_AI_PROMPT,
  parseScorecardImportText,
  evaluateImportedScorecard,
  normalizeImportedArrow,
  normalizeImportedBowCategory,
  normalizeImportedDate
} from "../scorecard-import.js";

test("parses and verifies a real 60-arrow competition JSON scorecard with missing metadata", () => {
  const sample = JSON.stringify({
    name: null,
    date: null,
    archer: "Long Ma",
    bow_category: null,
    distance: null,
    target_face: null,
    scoring_type: "USAA_10",
    arrows_per_end: 6,
    printed_grand_total: 468,
    ends: [
      { round: 1, end: 1, arrows: ["9", "9", "8", "8", "7", "6"], printed_total: 47 },
      { round: 1, end: 2, arrows: ["X", "10", "9", "8", "8", "8"], printed_total: 53 },
      { round: 1, end: 3, arrows: ["9", "9", "9", "8", "7", "6"], printed_total: 48 },
      { round: 1, end: 4, arrows: ["9", "9", "8", "7", "7", "6"], printed_total: 46 },
      { round: 1, end: 5, arrows: ["10", "10", "9", "8", "7", "6"], printed_total: 50 },
      { round: 1, end: 6, arrows: ["9", "9", "8", "8", "6", "3"], printed_total: 43 },
      { round: 1, end: 7, arrows: ["9", "9", "7", "7", "6", "5"], printed_total: 43 },
      { round: 1, end: 8, arrows: ["9", "9", "7", "7", "5", "5"], printed_total: 42 },
      { round: 1, end: 9, arrows: ["10", "10", "9", "9", "8", "7"], printed_total: 53 },
      { round: 1, end: 10, arrows: ["10", "8", "7", "7", "6", "5"], printed_total: 43 }
    ]
  });

  const parsed = parseScorecardImportText(sample);
  assert.equal(parsed.ok, true);
  assert.equal(parsed.draft.archer, "Long Ma");
  assert.deepEqual(parsed.draft.missingFields.sort(), ["bow_category", "date", "distance", "name", "target_face"]);

  const ev = evaluateImportedScorecard(parsed.draft.ends, parsed.draft.scoring_type, parsed.draft.printed_grand_total);
  assert.equal(ev.grand_total, 468);
  assert.equal(ev.total_arrows, 60);
  assert.equal(ev.x_count, 1);
  assert.equal(ev.ten_count, 7);
  assert.equal(ev.checked_ends, 10);
  assert.equal(ev.mismatched_ends, 0);
  assert.equal(ev.grand_total_matches, true);
  assert.equal(ev.rounds, 1);
  assert.equal(ev.ends_per_round, 10);
  assert.equal(ev.arrows_per_end, 6);
});

test("extracts JSON from chatty markdown-fenced AI replies and flags OCR mismatches", () => {
  const chatty = `Sure! Here is your extracted scorecard:

\`\`\`json
{
  "name": "Spring Indoor State",
  "date": "2026-12-06",
  "archer": "Long Ma",
  "bow_category": "barebow",
  "distance": "18m",
  "target_face": "40cm 3-spot",
  "scoring_type": "USAA_10",
  "printed_grand_total": 56,
  "ends": [
    { "round": 1, "end": 1, "arrows": ["x", 10, 9], "printed_total": 29 },
    { "round": 1, "end": 2, "arrows": [10, 9, 6], "printed_total": 27 }
  ]
}
\`\`\`

Let me know if you need anything else!`;

  const parsed = parseScorecardImportText(chatty);
  assert.equal(parsed.ok, true);
  assert.equal(parsed.draft.name, "Spring Indoor State");
  assert.equal(parsed.draft.bow_category, "BAREBOW");
  assert.equal(parsed.draft.missingFields.length, 0);
  assert.deepEqual(parsed.draft.ends[0].arrows, ["X", "10", "9"]);

  const ev = evaluateImportedScorecard(parsed.draft.ends, parsed.draft.scoring_type, parsed.draft.printed_grand_total);
  assert.equal(ev.grand_total, 54);
  assert.equal(ev.mismatched_ends, 1);
  assert.equal(ev.rows[0].matches_printed, true);
  assert.equal(ev.rows[1].matches_printed, false);
  assert.equal(ev.rows[1].diff, -2);
  assert.equal(ev.grand_total_matches, false);
});

test("falls back to plain-text line parsing when no JSON object is present", () => {
  const plain = `
    End 1: X, 10, 9 (29)
    End 2: 9, 8, M (17)
  `;
  const parsed = parseScorecardImportText(plain);
  assert.equal(parsed.ok, true);
  assert.equal(parsed.draft.ends.length, 2);
  assert.deepEqual(parsed.draft.ends[0].arrows, ["X", "10", "9"]);
  assert.equal(parsed.draft.ends[0].printed_total, 29);
  assert.deepEqual(parsed.draft.ends[1].arrows, ["9", "8", "M"]);
  assert.equal(parsed.draft.ends[1].printed_total, 17);

  const ev = evaluateImportedScorecard(parsed.draft.ends, "USAA_10", null);
  assert.equal(ev.grand_total, 46);
  assert.equal(ev.mismatched_ends, 0);
});

test("supports NFAA Blueface scoring and multi-round scorecards", () => {
  const nfaa = JSON.stringify({
    name: "NFAA 300",
    date: "2026-11-15",
    scoring_type: "NFAA_BLUEFACE",
    printed_grand_total: 48,
    ends: [
      { round: 1, end: 1, arrows: ["X", "5", "5", "4", "5"], printed_total: 24 },
      { round: 2, end: 1, arrows: ["X", "X", "5", "5", "4"], printed_total: 24 }
    ]
  });

  const parsed = parseScorecardImportText(nfaa);
  assert.equal(parsed.ok, true);
  assert.equal(parsed.draft.scoring_type, "NFAA_BLUEFACE");
  const ev = evaluateImportedScorecard(parsed.draft.ends, "NFAA_BLUEFACE", 48);
  assert.equal(ev.grand_total, 48);
  assert.equal(ev.x_count, 3);
  assert.equal(ev.rounds, 2);
  assert.equal(ev.ends_per_round, 1);
  assert.equal(ev.arrows_per_end, 5);
  assert.equal(ev.mismatched_ends, 0);
});

test("normalizes arrows, bow categories, dates, and rejects empty inputs", () => {
  assert.equal(normalizeImportedArrow("x", "USAA_10"), "X");
  assert.equal(normalizeImportedArrow(0, "USAA_10"), "M");
  assert.equal(normalizeImportedArrow("-", "USAA_10"), "M");
  assert.equal(normalizeImportedArrow("miss", "USAA_10"), "M");
  assert.equal(normalizeImportedBowCategory("Olympic Recurve"), "OLYMPIC_RECURVE");
  assert.equal(normalizeImportedBowCategory("Compound"), "COMPOUND");
  assert.equal(normalizeImportedDate("2026-12-07"), "2026-12-07");
  assert.equal(parseScorecardImportText("").ok, false);
  assert.equal(parseScorecardImportText("hello world without scores").ok, false);
  assert.ok(SCORECARD_AI_PROMPT.includes("printed_grand_total"));
});
