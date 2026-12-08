// Pure parsing, normalization, and math verification for AI-assisted scorecard imports.
// Used by scoring.html (Private Hub "Import Score" modal) and unit tests.

export const SCORECARD_AI_PROMPT = `Extract the archery scorecard from the attached image(s) into a single JSON object.
If multiple screenshots are attached, combine all rounds/ends in order.

Rules:
- Use "X" for X-ring, "M" for miss (0), and string numbers like "10", "9", "8" for arrow values.
- For scoring_type, use "USAA_10" (10-ring: X, 10..1, M) or "NFAA_BLUEFACE" (5-ring: X=5, 5..1, M).
- For bow_category, use one of: "BAREBOW", "OLYMPIC_RECURVE", "TRADITIONAL", "COMPOUND", or null if not shown.
- For each end, include both the individual arrows AND the printed end total shown on the scorecard (printed_total: null if not shown).
- Double-check that the sum of each end's arrows equals its printed_total before outputting.
- Return ONLY valid JSON (no extra commentary) in this exact format:

{
  "name": "Competition or event name (or null)",
  "date": "YYYY-MM-DD (or null)",
  "archer": "Archer name (or null)",
  "bow_category": "BAREBOW | OLYMPIC_RECURVE | TRADITIONAL | COMPOUND | null",
  "distance": "e.g. 18m, 20yd, 50m (or null)",
  "target_face": "e.g. 40cm 3-spot, Multi-color face (or null)",
  "scoring_type": "USAA_10 | NFAA_BLUEFACE",
  "arrows_per_end": 3,
  "printed_grand_total": 0,
  "ends": [
    { "round": 1, "end": 1, "arrows": ["X", "10", "9"], "printed_total": 29 }
  ]
}`;

export const VALID_ARROWS_USAA = ["X", "10", "9", "8", "7", "6", "5", "4", "3", "2", "1", "M"];
export const VALID_ARROWS_NFAA = ["X", "5", "4", "3", "2", "1", "M"];

const VALUE_MAP_USAA = {
  X: 10, "10": 10, "9": 9, "8": 8, "7": 7, "6": 6, "5": 5, "4": 4, "3": 3, "2": 2, "1": 1, M: 0
};
const VALUE_MAP_NFAA = {
  X: 5, "5": 5, "4": 4, "3": 3, "2": 2, "1": 1, M: 0
};

const VALID_BOW_CATEGORIES = new Set(["BAREBOW", "OLYMPIC_RECURVE", "TRADITIONAL", "COMPOUND"]);

export function normalizeImportedScoringType(raw) {
  const s = String(raw || "").trim().toUpperCase();
  if (s.startsWith("NFAA") || s.includes("BLUEFACE") || s.includes("5_RING") || s.includes("5-RING")) {
    return "NFAA_BLUEFACE";
  }
  return "USAA_10";
}

export function normalizeImportedBowCategory(raw) {
  if (!raw) return null;
  const s = String(raw).trim().toUpperCase().replace(/[\s-]+/g, "_");
  if (VALID_BOW_CATEGORIES.has(s)) return s;
  if (s.includes("BARE")) return "BAREBOW";
  if (s.includes("RECURVE") || s === "OLYMPIC") return "OLYMPIC_RECURVE";
  if (s.includes("TRAD")) return "TRADITIONAL";
  if (s.includes("COMP")) return "COMPOUND";
  return null;
}

export function normalizeImportedDate(raw) {
  if (!raw) return null;
  const s = String(raw).trim();
  const iso = s.match(/^(\d{4})-(\d{2})-(\d{2})/);
  if (iso) return `${iso[1]}-${iso[2]}-${iso[3]}`;
  const d = new Date(s);
  if (!Number.isNaN(d.getTime())) {
    const yyyy = d.getFullYear();
    const mm = String(d.getMonth() + 1).padStart(2, "0");
    const dd = String(d.getDate()).padStart(2, "0");
    return `${yyyy}-${mm}-${dd}`;
  }
  return null;
}

export function normalizeImportedArrow(tok, scoringType = "USAA_10") {
  const raw = String(tok ?? "").trim().toUpperCase();
  if (!raw || raw === "0" || raw === "-" || raw === "MISS" || raw === "M") return "M";
  if (raw === "X") return "X";
  const valid = scoringType === "NFAA_BLUEFACE" ? VALID_ARROWS_NFAA : VALID_ARROWS_USAA;
  if (valid.includes(raw)) return raw;
  return "M";
}

export function importedArrowValue(tok, scoringType = "USAA_10") {
  const map = scoringType === "NFAA_BLUEFACE" ? VALUE_MAP_NFAA : VALUE_MAP_USAA;
  return map[tok] ?? 0;
}

export function validArrowsForScoringType(scoringType = "USAA_10") {
  return scoringType === "NFAA_BLUEFACE" ? VALID_ARROWS_NFAA : VALID_ARROWS_USAA;
}

function extractJsonObject(text) {
  const fenced = text.match(/```(?:json)?\s*([\s\S]*?)```/i);
  const candidate = fenced ? fenced[1].trim() : text.trim();
  const firstBrace = candidate.indexOf("{");
  const lastBrace = candidate.lastIndexOf("}");
  if (firstBrace !== -1 && lastBrace > firstBrace) {
    return JSON.parse(candidate.slice(firstBrace, lastBrace + 1));
  }
  return null;
}

function parsePlainTextFallback(text) {
  const lines = String(text || "").split(/\r?\n/).map(l => l.trim()).filter(Boolean);
  const ends = [];
  for (const line of lines) {
    const roundMatch = line.match(/^r(?:ound)?\s*(\d+)/i);
    const round = roundMatch ? Number(roundMatch[1]) : 1;
    const cleaned = line
      .replace(/^r(?:ound)?\s*\d+\s*[,•\-:]?\s*/i, "")
      .replace(/^e(?:nd)?\s*\d+\s*[:\-]?\s*/i, "");
    const totalMatch = cleaned.match(/\(\s*(\d+)\s*\)\s*$/);
    const printedTotal = totalMatch ? Number(totalMatch[1]) : null;
    const body = totalMatch ? cleaned.slice(0, totalMatch.index) : cleaned;
    const tokens = body
      .split(/[\s,|/]+/)
      .map(t => t.trim())
      .filter(Boolean)
      .filter(t => /^(x|m|miss|0|-|[1-9]|10)$/i.test(t));
    if (tokens.length > 0) {
      ends.push({
        round,
        end: ends.length + 1,
        arrows: tokens,
        printed_total: printedTotal
      });
    }
  }
  if (ends.length === 0) return null;
  return {
    name: null,
    date: null,
    archer: null,
    bow_category: null,
    distance: null,
    target_face: null,
    scoring_type: "USAA_10",
    printed_grand_total: null,
    ends
  };
}

function cleanOptionalString(val) {
  if (val === null || val === undefined) return null;
  const s = String(val).trim();
  if (!s || s.toLowerCase() === "null" || s.toLowerCase() === "none" || s.toLowerCase() === "n/a") {
    return null;
  }
  return s;
}

/**
 * Parses an AI reply (raw JSON, markdown-fenced JSON with commentary, or plain-text lines)
 * into a normalized scorecard draft ready for the verification modal.
 */
export function parseScorecardImportText(rawText) {
  const text = String(rawText || "").trim();
  if (!text) {
    return { ok: false, error: "Paste the AI reply first." };
  }

  let parsed = null;
  try {
    parsed = extractJsonObject(text);
  } catch {
    // Fall back to plain-text line parsing if JSON block is malformed
  }
  if (!parsed) {
    parsed = parsePlainTextFallback(text);
  }
  if (!parsed || !Array.isArray(parsed.ends) || parsed.ends.length === 0) {
    return {
      ok: false,
      error: "Could not find any scorecard ends in that text. Make sure you pasted the JSON block from your AI app."
    };
  }

  const scoring_type = normalizeImportedScoringType(parsed.scoring_type);
  const name = cleanOptionalString(parsed.name);
  const date = normalizeImportedDate(parsed.date);
  const archer = cleanOptionalString(parsed.archer);
  const bow_category = normalizeImportedBowCategory(parsed.bow_category);
  const distance = cleanOptionalString(parsed.distance);
  const target_face = cleanOptionalString(parsed.target_face);
  const printedGrandRaw = parsed.printed_grand_total;
  const printed_grand_total = (printedGrandRaw !== null && printedGrandRaw !== undefined && printedGrandRaw !== "" && !Number.isNaN(Number(printedGrandRaw)))
    ? Number(printedGrandRaw)
    : null;

  const ends = parsed.ends
    .map((e, idx) => {
      const arrows = (Array.isArray(e && e.arrows) ? e.arrows : [])
        .map(a => normalizeImportedArrow(a, scoring_type));
      const printedRaw = e && (e.printed_total ?? e.end_total ?? e.total);
      const printed_total = (printedRaw !== null && printedRaw !== undefined && printedRaw !== "" && !Number.isNaN(Number(printedRaw)))
        ? Number(printedRaw)
        : null;
      return {
        round: Math.max(1, Number(e && (e.round ?? e.round_number)) || 1),
        end: Math.max(1, Number(e && (e.end ?? e.end_number)) || (idx + 1)),
        arrows,
        printed_total
      };
    })
    .filter(e => e.arrows.length > 0);

  if (ends.length === 0) {
    return {
      ok: false,
      error: "Found ends, but none had arrow values."
    };
  }

  const missingFields = [];
  if (!name) missingFields.push("name");
  if (!date) missingFields.push("date");
  if (!bow_category) missingFields.push("bow_category");
  if (!distance) missingFields.push("distance");
  if (!target_face) missingFields.push("target_face");

  return {
    ok: true,
    draft: {
      name,
      date,
      archer,
      bow_category,
      distance,
      target_face,
      scoring_type,
      printed_grand_total,
      missingFields,
      ends
    }
  };
}

/**
 * Evaluates all ends for totals, X/10 counts, and printed-total math checks.
 */
export function evaluateImportedScorecard(ends = [], scoringType = "USAA_10", printedGrandTotal = null) {
  const isNfaa = scoringType === "NFAA_BLUEFACE";
  let grand_total = 0;
  let total_arrows = 0;
  let x_count = 0;
  let ten_count = 0;
  let checked_ends = 0;
  let mismatched_ends = 0;
  let maxRound = 1;
  let maxArrowsPerEnd = 0;
  const endsByRound = {};

  const rows = (ends || []).map((end, idx) => {
    const arrows = Array.isArray(end.arrows) ? end.arrows : [];
    const round = Math.max(1, Number(end.round) || 1);
    const endNum = Math.max(1, Number(end.end) || (idx + 1));
    if (round > maxRound) maxRound = round;
    if (arrows.length > maxArrowsPerEnd) maxArrowsPerEnd = arrows.length;
    endsByRound[round] = (endsByRound[round] || 0) + 1;

    let calc_total = 0;
    let endX = 0;
    let endTen = 0;
    for (const a of arrows) {
      calc_total += importedArrowValue(a, scoringType);
      if (a === "X") {
        endX++;
        endTen++;
      } else if (!isNfaa && a === "10") {
        endTen++;
      }
    }

    grand_total += calc_total;
    total_arrows += arrows.length;
    x_count += endX;
    ten_count += endTen;

    const hasPrinted = end.printed_total !== null && end.printed_total !== undefined && !Number.isNaN(Number(end.printed_total));
    const printedVal = hasPrinted ? Number(end.printed_total) : null;
    const matches_printed = hasPrinted ? calc_total === printedVal : null;
    if (hasPrinted) {
      checked_ends++;
      if (!matches_printed) mismatched_ends++;
    }

    return {
      round,
      end: endNum,
      arrows,
      calc_total,
      x_count: endX,
      ten_count: endTen,
      printed_total: printedVal,
      matches_printed,
      diff: hasPrinted ? calc_total - printedVal : 0
    };
  });

  const endsPerRoundValues = Object.values(endsByRound);
  const ends_per_round = endsPerRoundValues.length ? Math.max(...endsPerRoundValues) : Math.max(1, rows.length);
  const hasGrandPrinted = printedGrandTotal !== null && printedGrandTotal !== undefined && !Number.isNaN(Number(printedGrandTotal));
  const grand_total_matches = hasGrandPrinted ? grand_total === Number(printedGrandTotal) : null;

  return {
    rows,
    grand_total,
    total_arrows,
    avg_per_arrow: total_arrows > 0 ? grand_total / total_arrows : 0,
    x_count,
    ten_count,
    checked_ends,
    mismatched_ends,
    grand_total_matches,
    rounds: maxRound,
    ends_per_round,
    arrows_per_end: maxArrowsPerEnd || 3
  };
}
