// Pure parsing, compact serialization, geometry, statistics, SVG rendering,
// and archery diagnostic chart data for AI-assisted Target Pattern tracking.
// Used by scoring.html (Private Hub) and unit tests.

export const MAX_TARGET_ARROWS = 120;

export const VALID_FACE_TYPES = new Set([
  "USAA_SINGLE",
  "USAA_3SPOT_VERTICAL",
  "USAA_3SPOT_TRIANGLE",
  "NFAA_BLUE_SINGLE",
  "NFAA_BLUE_5SPOT"
]);

export const VALID_PATTERN_SHAPES = new Set([
  "tight_cluster",
  "vertical_string",
  "horizontal_string",
  "diagonal",
  "scattered"
]);

export const TARGET_PATTERN_AI_PROMPT = `Analyze the attached archery target image so it can be visually reconstructed on an SVG target face and summarized in my training journal.
Return ONLY valid JSON (no extra commentary).

Rules:
- face_type: one of "USAA_SINGLE", "USAA_3SPOT_VERTICAL", "USAA_3SPOT_TRIANGLE", "NFAA_BLUE_SINGLE", "NFAA_BLUE_5SPOT"
- For each clearly visible arrow, record:
  - spot: "single" (or "top" | "middle" | "bottom" for 3-spot; "tl" | "tr" | "center" | "bl" | "br" for 5-spot)
  - ring: "X", "10".."1", "M" (for USAA) or "X", "5".."1", "M" (for NFAA)
  - pos: "inner" | "mid" | "outer" (where inside that ring the arrow landed)
  - clock: number from 1.0 to 12.99 (12 = top, 3 = right, 6 = bottom, 9 = left; e.g. 10.5 = 10:30; use 0 if dead center X)
- If the center is heavily torn/overlapping with holes that cannot be counted individually, put the torn mass in "clusters" and list clearly distinct holes/fliers in "arrows". Otherwise leave "clusters" empty [].
- Include a concise AI insight in "summary" (2-3 sentences on grouping, bias, and fliers) and "coaching_note" (1 practical form or equipment check, or null).

JSON format:
{
  "face_type": "USAA_SINGLE",
  "estimated_total_arrows": 0,
  "arrows": [
    { "spot": "single", "ring": "9", "pos": "mid", "clock": 3.5 }
  ],
  "clusters": [],
  "group_center": { "ring": "9", "clock": 3.5, "description": "Right to low-right (3:30)" },
  "pattern_shape": "tight_cluster | vertical_string | horizontal_string | diagonal | scattered",
  "summary": "2-3 concise sentences describing spread, bias, and fliers.",
  "coaching_note": "1 short possible form or tuning cue (or null)."
}`;

export function normalizeFaceType(raw) {
  const s = String(raw || "").trim().toUpperCase().replace(/[\s-]+/g, "_");
  if (VALID_FACE_TYPES.has(s)) return s;
  if (s.includes("NFAA") || s.includes("BLUE")) {
    return s.includes("5") ? "NFAA_BLUE_5SPOT" : "NFAA_BLUE_SINGLE";
  }
  if (s.includes("3") && s.includes("SPOT")) {
    return s.includes("TRI") ? "USAA_3SPOT_TRIANGLE" : "USAA_3SPOT_VERTICAL";
  }
  return "USAA_SINGLE";
}

export function isNfaaFace(faceType) {
  return String(faceType || "").startsWith("NFAA");
}

function normalizeSpot(raw, faceType) {
  const s = String(raw || "single").trim().toLowerCase();
  if (faceType === "USAA_3SPOT_VERTICAL" || faceType === "USAA_3SPOT_TRIANGLE") {
    if (s === "top" || s === "middle" || s === "mid" || s === "bottom") {
      return s === "mid" ? "middle" : s;
    }
    return "top";
  }
  if (faceType === "NFAA_BLUE_5SPOT") {
    if (["tl", "tr", "center", "bl", "br"].includes(s)) return s;
    return "center";
  }
  return "single";
}

function normalizeRing(raw, faceType) {
  const s = String(raw ?? "").trim().toUpperCase();
  if (s === "X") return "X";
  if (!s || s === "M" || s === "MISS" || s === "0" || s === "-") return "M";
  const n = Number(s);
  if (Number.isInteger(n)) {
    const maxRing = isNfaaFace(faceType) ? 5 : 10;
    if (n >= 1 && n <= maxRing) return String(n);
  }
  return "M";
}

function normalizePos(raw) {
  const s = String(raw || "mid").trim().toLowerCase();
  if (s === "i" || s === "inner" || s === "in") return "inner";
  if (s === "o" || s === "outer" || s === "out") return "outer";
  return "mid";
}

function normalizeClock(raw) {
  const n = Number(raw);
  if (!Number.isFinite(n) || n <= 0) return 12;
  let c = ((n % 12) + 12) % 12;
  if (c < 1) c += 12;
  return Math.round(c * 100) / 100;
}

function normalizePatternShape(raw) {
  const s = String(raw || "").trim().toLowerCase().replace(/[\s-]+/g, "_");
  if (VALID_PATTERN_SHAPES.has(s)) return s;
  if (s.includes("tight") || s.includes("cluster")) return "tight_cluster";
  if (s.includes("vert")) return "vertical_string";
  if (s.includes("horiz")) return "horizontal_string";
  if (s.includes("diag")) return "diagonal";
  return "scattered";
}

function cleanText(raw, maxLen = 600) {
  if (raw === null || raw === undefined) return "";
  const s = String(raw).trim();
  if (!s || s.toLowerCase() === "null" || s.toLowerCase() === "none" || s.toLowerCase() === "n/a") {
    return "";
  }
  return s.slice(0, maxLen);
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

/**
 * Parses an AI reply (raw or markdown-fenced JSON) into a normalized target pattern object.
 */
export function parseTargetPatternText(rawText) {
  const text = String(rawText || "").trim();
  if (!text) {
    return { ok: false, error: "Paste the AI JSON reply first." };
  }

  let parsed = null;
  try {
    parsed = extractJsonObject(text);
  } catch {
    return { ok: false, error: "Could not parse JSON. Make sure you copied the full JSON block from your AI." };
  }

  if (!parsed || typeof parsed !== "object") {
    return { ok: false, error: "No JSON object found in that text." };
  }

  const face_type = normalizeFaceType(parsed.face_type);
  const rawArrows = Array.isArray(parsed.arrows) ? parsed.arrows : [];
  const rawClusters = Array.isArray(parsed.clusters) ? parsed.clusters : [];

  const arrows = rawArrows
    .slice(0, MAX_TARGET_ARROWS)
    .map(a => {
      if (Array.isArray(a)) {
        return {
          spot: normalizeSpot(a[3] || "single", face_type),
          ring: normalizeRing(a[0], face_type),
          pos: normalizePos(a[1]),
          clock: normalizeClock(a[2])
        };
      }
      if (!a || typeof a !== "object") return null;
      return {
        spot: normalizeSpot(a.spot, face_type),
        ring: normalizeRing(a.ring, face_type),
        pos: normalizePos(a.pos),
        clock: normalizeClock(a.clock)
      };
    })
    .filter(Boolean);

  const clusters = rawClusters
    .slice(0, 12)
    .map(c => {
      if (!c || typeof c !== "object") return null;
      return {
        spot: normalizeSpot(c.spot, face_type),
        center_ring: normalizeRing(c.center_ring ?? c.ring, face_type),
        center_clock: normalizeClock(c.center_clock ?? c.clock),
        width_rings: Math.max(0.3, Math.min(6, Number(c.width_rings) || 1.2)),
        height_rings: Math.max(0.3, Math.min(6, Number(c.height_rings) || 1.2)),
        approx_count: Math.max(1, Math.min(200, Math.round(Number(c.approx_count) || 5)))
      };
    })
    .filter(Boolean);

  if (arrows.length === 0 && clusters.length === 0) {
    return {
      ok: false,
      error: "No arrows or clusters found in the JSON. Make sure the AI included an \"arrows\" array."
    };
  }

  const summary = cleanText(parsed.summary, 600);
  const coaching_note = cleanText(parsed.coaching_note, 400) || null;
  const pattern_shape = normalizePatternShape(parsed.pattern_shape);
  const estRaw = Number(parsed.estimated_total_arrows);
  const estimated_total_arrows = Number.isFinite(estRaw) && estRaw > 0
    ? Math.round(estRaw)
    : arrows.length + clusters.reduce((s, c) => s + c.approx_count, 0);

  return {
    ok: true,
    pattern: {
      v: 1,
      face_type,
      estimated_total_arrows,
      arrows,
      clusters,
      pattern_shape,
      summary,
      coaching_note
    }
  };
}

/**
 * Compacts a normalized target pattern for lightweight Firestore storage (~700 bytes for 30 arrows).
 */
export function serializeTargetPattern(pattern) {
  if (!pattern || typeof pattern !== "object") return null;
  const face_type = normalizeFaceType(pattern.face_type);
  const arrows = (Array.isArray(pattern.arrows) ? pattern.arrows : [])
    .slice(0, MAX_TARGET_ARROWS)
    .map(a => {
      const posCode = a.pos === "inner" ? "i" : a.pos === "outer" ? "o" : "m";
      const clk = Math.round(normalizeClock(a.clock) * 10) / 10;
      const ring = normalizeRing(a.ring, face_type);
      const spot = normalizeSpot(a.spot, face_type);
      // Use compact plain objects (never nested arrays, which Firestore rejects).
      return spot === "single"
        ? { r: ring, p: posCode, c: clk }
        : { r: ring, p: posCode, c: clk, s: spot };
    });
  const clusters = (Array.isArray(pattern.clusters) ? pattern.clusters : []).slice(0, 12).map(c => ({
    spot: normalizeSpot(c.spot, face_type),
    center_ring: normalizeRing(c.center_ring, face_type),
    center_clock: Math.round(normalizeClock(c.center_clock) * 10) / 10,
    width_rings: Math.round((Number(c.width_rings) || 1.2) * 10) / 10,
    height_rings: Math.round((Number(c.height_rings) || 1.2) * 10) / 10,
    approx_count: Math.max(1, Math.round(Number(c.approx_count) || 5))
  }));

  if (arrows.length === 0 && clusters.length === 0) return null;

  return {
    v: 1,
    face_type,
    estimated_total_arrows: Math.max(arrows.length, Math.round(Number(pattern.estimated_total_arrows) || arrows.length)),
    arrows,
    clusters,
    pattern_shape: normalizePatternShape(pattern.pattern_shape),
    summary: cleanText(pattern.summary, 600),
    coaching_note: cleanText(pattern.coaching_note, 400) || null
  };
}

/**
 * Expands a compact (or already-expanded) Firestore target pattern back into full arrow objects.
 */
export function deserializeTargetPattern(raw) {
  if (!raw || typeof raw !== "object") return null;
  const face_type = normalizeFaceType(raw.face_type);
  const rawArrows = Array.isArray(raw.arrows) ? raw.arrows : [];
  const arrows = rawArrows.slice(0, MAX_TARGET_ARROWS).map(a => {
    if (Array.isArray(a)) {
      return {
        ring: normalizeRing(a[0], face_type),
        pos: normalizePos(a[1]),
        clock: normalizeClock(a[2]),
        spot: normalizeSpot(a[3] || "single", face_type)
      };
    }
    if (!a || typeof a !== "object") return null;
    return {
      ring: normalizeRing(a.ring ?? a.r, face_type),
      pos: normalizePos(a.pos ?? a.p),
      clock: normalizeClock(a.clock ?? a.c),
      spot: normalizeSpot(a.spot ?? a.s ?? "single", face_type)
    };
  }).filter(Boolean);

  const clusters = (Array.isArray(raw.clusters) ? raw.clusters : []).map(c => ({
    spot: normalizeSpot(c.spot, face_type),
    center_ring: normalizeRing(c.center_ring, face_type),
    center_clock: normalizeClock(c.center_clock),
    width_rings: Number(c.width_rings) || 1.2,
    height_rings: Number(c.height_rings) || 1.2,
    approx_count: Number(c.approx_count) || 5
  }));

  if (arrows.length === 0 && clusters.length === 0) return null;

  return {
    v: 1,
    face_type,
    estimated_total_arrows: Number(raw.estimated_total_arrows) || arrows.length,
    arrows,
    clusters,
    pattern_shape: normalizePatternShape(raw.pattern_shape),
    summary: cleanText(raw.summary, 600),
    coaching_note: cleanText(raw.coaching_note, 400) || null
  };
}

// ============================================================================
// GEOMETRY & STATISTICS (POLAR <-> CARTESIAN IN RING UNITS)
// ============================================================================

export function ringToRadius(ring, pos = "mid", faceType = "USAA_SINGLE") {
  const p = pos === "inner" ? 0.22 : pos === "outer" ? 0.78 : 0.50;
  const nfaa = isNfaaFace(faceType);
  if (ring === "X") return pos === "inner" ? 0.14 : pos === "outer" ? 0.38 : 0.25;
  if (nfaa) {
    if (ring === "5") return pos === "inner" ? 0.45 : pos === "outer" ? 0.85 : 0.65;
    if (ring === "M") return 5.4;
    const n = Number(ring);
    if (!Number.isFinite(n) || n < 1 || n > 5) return 3;
    return (5 - n) + p;
  }
  if (ring === "10") return pos === "inner" ? 0.38 : pos === "outer" ? 0.82 : 0.60;
  if (ring === "M") return 10.4;
  const n = Number(ring);
  if (!Number.isFinite(n) || n < 1 || n > 10) return 5;
  return (10 - n) + p;
}

export function radiusToRingPos(r, faceType = "USAA_SINGLE") {
  const nfaa = isNfaaFace(faceType);
  if (r <= 0.5) return { ring: "X", pos: r < 0.2 ? "inner" : r > 0.35 ? "outer" : "mid" };
  if (nfaa) {
    if (r <= 1.0) return { ring: "5", pos: r < 0.65 ? "inner" : r > 0.82 ? "outer" : "mid" };
    if (r > 5.0) return { ring: "M", pos: "mid" };
    const ringNum = Math.max(1, 6 - Math.ceil(r));
    const frac = r - (5 - ringNum);
    const pos = frac < 0.33 ? "inner" : frac > 0.67 ? "outer" : "mid";
    return { ring: String(ringNum), pos };
  }
  if (r <= 1.0) return { ring: "10", pos: r < 0.62 ? "inner" : r > 0.82 ? "outer" : "mid" };
  if (r > 10.0) return { ring: "M", pos: "mid" };
  const ringNum = Math.max(1, 11 - Math.ceil(r));
  const frac = r - (10 - ringNum);
  const pos = frac < 0.33 ? "inner" : frac > 0.67 ? "outer" : "mid";
  return { ring: String(ringNum), pos };
}

export function clockToAngleRad(clock) {
  const c = Number(clock) || 12;
  return (((c % 12) / 12) * Math.PI * 2) - Math.PI / 2;
}

export function xyToClock(rx, ry) {
  if (Math.hypot(rx, ry) < 0.001) return 12;
  let c = (((Math.atan2(ry, rx) + Math.PI / 2) / (Math.PI * 2)) * 12 + 12) % 12;
  if (c < 1) c += 12;
  return Math.round(c * 10) / 10;
}

export function formatClock(clock) {
  let c = ((Number(clock) % 12) + 12) % 12;
  let h = Math.floor(c);
  let m = Math.round((c - h) * 60);
  if (m === 60) { h += 1; m = 0; }
  if (h === 0) h = 12;
  return `${h}:${String(m).padStart(2, "0")}`;
}

export function computeTargetPoints(pattern) {
  const pat = deserializeTargetPattern(pattern);
  if (!pat) return [];
  return pat.arrows.map((a, idx) => {
    const r = ringToRadius(a.ring, a.pos, pat.face_type);
    const ang = clockToAngleRad(a.clock);
    return {
      ...a,
      idx,
      r,
      rx: r * Math.cos(ang),
      ry: r * Math.sin(ang)
    };
  });
}

function computeRadialPercentile(sortedDists, p) {
  if (!sortedDists || sortedDists.length === 0) return 0;
  const idx = (p / 100) * (sortedDists.length - 1);
  const lo = Math.floor(idx);
  const hi = Math.ceil(idx);
  if (lo === hi) return sortedDists[lo];
  return sortedDists[lo] + (sortedDists[hi] - sortedDists[lo]) * (idx - lo);
}

export function computeTargetStats(patternOrArrows, faceType = "USAA_SINGLE") {
  let pts = [];
  let effectiveFace = faceType;
  if (Array.isArray(patternOrArrows)) {
    pts = patternOrArrows.map((a, idx) => {
      if (typeof a.rx === "number" && typeof a.ry === "number") return { ...a, idx };
      const r = ringToRadius(a.ring, a.pos, effectiveFace);
      const ang = clockToAngleRad(a.clock);
      return { ...a, idx, r, rx: r * Math.cos(ang), ry: r * Math.sin(ang) };
    });
  } else {
    const pat = deserializeTargetPattern(patternOrArrows);
    if (pat) {
      effectiveFace = pat.face_type;
      pts = computeTargetPoints(pat);
      if (pts.length === 0 && pat.clusters.length > 0) {
        pat.clusters.forEach((c, idx) => {
          const r = ringToRadius(c.center_ring, "mid", effectiveFace);
          const ang = clockToAngleRad(c.center_clock);
          pts.push({ idx, ring: c.center_ring, pos: "mid", clock: c.center_clock, r, rx: r * Math.cos(ang), ry: r * Math.sin(ang) });
        });
      }
    }
  }

  if (pts.length === 0) {
    return {
      count: 0,
      pts: [],
      meanX: 0,
      meanY: 0,
      offset: 0,
      sx: 0,
      sy: 0,
      radius: 0,
      percentiles: { p50: 0, p80: 0, p90: 0, p95: 0 },
      centerRing: "X",
      centerClock: 12,
      hvRatio: 1,
      tightnessLabel: "No data",
      diagnosis: "—",
      diagnosisDetail: ""
    };
  }

  const meanX = pts.reduce((s, p) => s + p.rx, 0) / pts.length;
  const meanY = pts.reduce((s, p) => s + p.ry, 0) / pts.length;
  const offset = Math.hypot(meanX, meanY);
  const sx = Math.sqrt(pts.reduce((s, p) => s + (p.rx - meanX) ** 2, 0) / pts.length);
  const sy = Math.sqrt(pts.reduce((s, p) => s + (p.ry - meanY) ** 2, 0) / pts.length);
  const radius = Math.sqrt(pts.reduce((s, p) => s + (p.rx - meanX) ** 2 + (p.ry - meanY) ** 2, 0) / pts.length);
  const sortedDists = pts.map(p => Math.hypot(p.rx - meanX, p.ry - meanY)).sort((a, b) => a - b);
  const percentiles = {
    p50: computeRadialPercentile(sortedDists, 50),
    p80: computeRadialPercentile(sortedDists, 80),
    p90: computeRadialPercentile(sortedDists, 90),
    p95: computeRadialPercentile(sortedDists, 95)
  };
  const centerRing = radiusToRingPos(offset, effectiveFace).ring;
  const centerClock = xyToClock(meanX, meanY);
  const hvRatio = sy / Math.max(0.05, sx);

  const tightnessLabel = radius < 1.25
    ? "Tight grouping"
    : radius < 2.1
      ? "Moderate spread"
      : "Wide spread";

  const isAimShift = offset > Math.max(0.75, radius * 0.65);
  const diagnosis = isAimShift ? "Aim / Tuning Shift" : "Group Consistency";
  const diagnosisDetail = isAimShift
    ? "Your group center is noticeably off the X-ring — a small sight or aim adjustment could recover easy points."
    : "Your group is centered well — focus on release and follow-through to shrink the spread.";

  return {
    count: pts.length,
    pts,
    meanX,
    meanY,
    offset,
    sx,
    sy,
    radius,
    percentiles,
    centerRing,
    centerClock,
    hvRatio,
    tightnessLabel,
    diagnosis,
    diagnosisDetail
  };
}

// ============================================================================
// CENTER-SHOT ADJUSTMENT PROJECTION & DISCIPLINE COACHING (OLYMPIC / BAREBOW)
// ============================================================================

export function ringToScoreValue(ring, faceType = "USAA_SINGLE") {
  const s = String(ring ?? "").trim().toUpperCase();
  const nfaa = isNfaaFace(faceType);
  if (s === "X") return nfaa ? 5 : 10;
  if (!s || s === "M") return 0;
  const n = Number(s);
  const maxVal = nfaa ? 5 : 10;
  if (Number.isInteger(n) && n >= 1 && n <= maxVal) return n;
  return 0;
}

/**
 * Simulates shifting the arrow group's Mean Point of Impact (MPI) toward X-center
 * by `centerFactor` (0..1, default 1.0) and calculates the center-shot adjusted
 * session score, potential improvement %, and dropped-points decomposition.
 */
export function computeCenteredProjection(patternOrArrows, options = {}) {
  const isArr = Array.isArray(patternOrArrows);
  const pat = isArr ? null : deserializeTargetPattern(patternOrArrows);
  const effectiveFace = options.faceType || (pat ? pat.face_type : "USAA_SINGLE");
  const st = computeTargetStats(isArr ? patternOrArrows : (pat || []), effectiveFace);
  const nfaa = isNfaaFace(effectiveFace);
  const maxPerArrow = nfaa ? 5 : 10;

  const rawAlpha = options.centerFactor !== undefined ? Number(options.centerFactor) : 1.0;
  const centerFactor = Number.isFinite(rawAlpha) ? Math.max(0, Math.min(1, rawAlpha)) : 1.0;
  const sessionCount = Math.max(1, Math.round(Number(options.sessionCount) || 1));

  if (st.count === 0) {
    return {
      count: 0,
      faceType: effectiveFace,
      isNfaa: nfaa,
      maxPerArrow,
      centerFactor,
      meanX: 0,
      meanY: 0,
      offset: 0,
      radius: 0,
      se: 0,
      zScore: 0,
      centerClock: 12,
      percentiles: { p50: 0, p80: 0, p90: 0, p95: 0 },
      shiftedPts: [],
      patternActualSum: 0,
      patternProjectedSum: 0,
      patternActualAvg: 0,
      patternProjectedAvg: 0,
      gainPerArrow: 0,
      sessionArrows: 0,
      maxSessionScore: 0,
      actualScore: 0,
      adjustedScore: 0,
      ptsGain: 0,
      totalPtsGainWindow: 0,
      improvementPct: 0,
      totalDropped: 0,
      spreadDropped: 0,
      posSharePct: 0,
      spreadSharePct: 0,
      extraTopRing: 0,
      extraXs: 0,
      isSignificant: false,
      confidenceLabel: "No target data"
    };
  }

  let patternActualSum = 0;
  let patternProjectedSum = 0;
  let patActTop = 0;
  let patProjTop = 0;
  let patActX = 0;
  let patProjX = 0;

  const shiftedPts = st.pts.map(p => {
    const aRing = p.ring || radiusToRingPos(Math.hypot(p.rx, p.ry), effectiveFace).ring;
    const actualVal = ringToScoreValue(aRing, effectiveFace);
    const srx = p.rx - centerFactor * st.meanX;
    const sry = p.ry - centerFactor * st.meanY;
    const pRing = radiusToRingPos(Math.hypot(srx, sry), effectiveFace).ring;
    const projectedVal = ringToScoreValue(pRing, effectiveFace);

    patternActualSum += actualVal;
    patternProjectedSum += projectedVal;
    if (actualVal === maxPerArrow) patActTop++;
    if (projectedVal === maxPerArrow) patProjTop++;
    if (aRing === "X") patActX++;
    if (pRing === "X") patProjX++;

    return {
      ...p,
      srx,
      sry,
      actualRing: aRing,
      projectedRing: pRing,
      actualVal,
      projectedVal,
      upgraded: projectedVal > actualVal || (pRing === "X" && aRing !== "X")
    };
  });

  const n = st.count;
  const patternActualAvg = patternActualSum / n;
  const patternProjectedAvg = patternProjectedSum / n;
  const gainPerArrow = patternProjectedAvg - patternActualAvg;

  const hasSessionArrows = Number.isFinite(Number(options.sessionArrows)) && Number(options.sessionArrows) > 0;
  const sessionArrows = hasSessionArrows ? Number(options.sessionArrows) : n;
  const maxSessionScore = Math.round(sessionArrows * maxPerArrow);

  const hasActualScore = Number.isFinite(Number(options.actualScore)) && Number(options.actualScore) > 0;
  const actualScore = hasActualScore
    ? Math.max(0, Math.min(maxSessionScore, Math.round(Number(options.actualScore))))
    : Math.round(patternActualAvg * sessionArrows);

  const rawAdjusted = Math.round(actualScore + gainPerArrow * sessionArrows);
  const adjustedScore = Math.max(actualScore, Math.min(maxSessionScore, rawAdjusted));
  const ptsGain = adjustedScore - actualScore;
  const totalPtsGainWindow = ptsGain * sessionCount;
  const improvementPct = actualScore > 0 ? (ptsGain / actualScore) * 100 : 0;

  const totalDropped = Math.max(0, maxSessionScore - actualScore);
  const spreadDropped = Math.max(0, maxSessionScore - adjustedScore);
  const posSharePct = totalDropped > 0 ? (ptsGain / totalDropped) * 100 : 0;
  const spreadSharePct = totalDropped > 0 ? 100 - posSharePct : 0;

  const scale = sessionArrows / n;
  const extraTopRing = Math.max(0, Math.round((patProjTop - patActTop) * scale));
  const extraXs = Math.max(0, Math.round((patProjX - patActX) * scale));

  const se = st.radius / Math.sqrt(n);
  const zScore = st.offset / Math.max(0.05, se);
  const isSignificant = n >= 6 && st.offset >= 0.45 && zScore >= 1.5;
  const confidenceLabel = n < 6
    ? `Low Sample (${n} arr)`
    : isSignificant
      ? "Clear Center-Shot Bias"
      : "Centered — Train Spread";

  return {
    count: n,
    faceType: effectiveFace,
    isNfaa: nfaa,
    maxPerArrow,
    centerFactor,
    meanX: st.meanX,
    meanY: st.meanY,
    offset: st.offset,
    radius: st.radius,
    se,
    zScore,
    centerClock: st.centerClock,
    percentiles: st.percentiles,
    shiftedPts,
    patternActualSum,
    patternProjectedSum,
    patternActualAvg,
    patternProjectedAvg,
    gainPerArrow,
    sessionArrows,
    maxSessionScore,
    actualScore,
    adjustedScore,
    ptsGain,
    totalPtsGainWindow,
    improvementPct,
    totalDropped,
    spreadDropped,
    posSharePct,
    spreadSharePct,
    extraTopRing,
    extraXs,
    isSignificant,
    confidenceLabel
  };
}

/**
 * Infers "olympic" vs "barebow" from a saved equipment setup profile (or descriptive string).
 */
export function inferBowStyleFromSetup(setup = null) {
  if (!setup) return "barebow";
  const blob = typeof setup === "string"
    ? setup.toLowerCase()
    : [setup.name, setup.riser, setup.weights_desc, setup.rest_plunger, setup.notes, setup.custom_details]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();
  if (/(olympic|sight|clicker|long\s*rod|v-?bar|stabilizer|shibuya\s*ultima|axcel)/.test(blob)) {
    return "olympic";
  }
  if (/(barebow|string\s*walk|crawl|gap\s*shoot|bottom\s*weight)/.test(blob)) {
    return "barebow";
  }
  return "barebow";
}

function getRingWidthMm(distanceM = 18, faceType = "USAA_SINGLE") {
  if (isNfaaFace(faceType)) return 40; // 40cm 5-ring blueface -> 40mm per ring
  const d = Number(distanceM) || 18;
  if (d >= 50) return 61; // 122cm WA face -> 61mm per ring
  if (d >= 30) return 40; // 80cm WA face -> 40mm per ring
  return 20; // 40cm indoor face -> 20mm per ring
}

/**
 * Builds discipline-specific center-shot adjustment instructions for Olympic Recurve
 * (follow-the-arrow sight clicks/mm) or Barebow (stringwalking crawl / gap shooting,
 * RH/LH plunger spring CW/CCW, and string blur alignment).
 */
export function buildCenterShotCoaching(proj, options = {}) {
  const bowStyle = String(options.bowStyle || "olympic").toLowerCase() === "barebow" ? "barebow" : "olympic";
  const barebowAim = String(options.barebowAim || "stringwalk").toLowerCase() === "gap" ? "gap" : "stringwalk";
  const hand = String(options.hand || "RH").toUpperCase() === "LH" ? "LH" : "RH";
  const distanceM = Math.max(10, Number(options.distanceM) || 18);
  const faceType = options.faceType || (proj && proj.faceType) || "USAA_SINGLE";

  const bowLabel = bowStyle === "olympic"
    ? `Olympic Recurve (${hand} · ${distanceM}m)`
    : `Barebow · ${barebowAim === "stringwalk" ? "Stringwalk" : "Gap"} (${hand} · ${distanceM}m)`;

  if (!proj || proj.count === 0) {
    return {
      bowStyle,
      bowLabel,
      isSignificant: false,
      steps: [],
      shortSummary: "Add target arrows to calculate center-shot adjustments.",
      guardrail: ""
    };
  }

  if (!proj.isSignificant) {
    const isLowSample = proj.count < 6;
    const spreadPts = Number(proj.spreadDropped || 0);
    return {
      bowStyle,
      bowLabel,
      isSignificant: false,
      steps: [
        {
          title: "Center-Shot Setting",
          action: isLowSample ? "Shoot 6+ Arrows First" : "Hold Current Setting — Do Not Adjust",
          note: isLowSample
            ? `Only ${proj.count} arrows plotted — confirm the group center over at least 6 shots before adjusting.`
            : `Offset (${proj.offset.toFixed(2)}r) is within normal scatter (SE ${proj.se.toFixed(2)}r). Chasing noise moves good shots off center.`,
          tone: "neutral"
        },
        {
          title: "Primary Score Lever",
          action: `Tighten Group Spread (${spreadPts} pts available)`,
          note: bowStyle === "olympic"
            ? "Focus on clicker timing, back-tension expansion, and post-release bow-arm stability."
            : "Lock in repeatable cheekbone anchor, tab stitch position, and smooth 3-under release.",
          tone: "warn"
        }
      ],
      shortSummary: isLowSample
        ? `Plot at least 6 arrows before making a ${bowStyle === "olympic" ? "sight" : "crawl/plunger"} adjustment.`
        : `Group is already centered (${proj.offset.toFixed(2)}r off X). Leave your ${bowStyle === "olympic" ? "sight" : "crawl & plunger"} alone and focus on tightening spread.`,
      guardrail: "Rule of thumb: if one arrow moves, evaluate the shot; only adjust equipment when a 6+ arrow group shifts clearly off center."
    };
  }

  const mmPerRing = getRingWidthMm(distanceM, faceType);
  const dxMm = proj.meanX * mmPerRing; // + right, - left
  const dyMm = proj.meanY * mmPerRing; // + low (SVG y down), - high
  const absX = Math.abs(proj.meanX);
  const absY = Math.abs(proj.meanY);
  const isRH = hand === "RH";
  const hDir = proj.meanX > 0 ? "RIGHT" : "LEFT";
  const vDir = proj.meanY < 0 ? "HIGH" : "LOW";

  if (bowStyle === "olympic") {
    const sightRadiusM = 0.80;
    const clickMm = 0.08;
    const steps = [];
    const summaryParts = [];

    if (absY >= 0.30) {
      const pinY = Math.abs(dyMm) * sightRadiusM / distanceM;
      const clicksY = Math.max(1, Math.round(pinY / clickMm));
      const dirArrow = vDir === "HIGH" ? "UP ↑" : "DOWN ↓";
      steps.push({
        title: `Sight Elevation (${vDir} ${absY.toFixed(1)}r)`,
        action: `Move pin ${dirArrow} ~${pinY.toFixed(1)} mm`,
        note: `Follow-the-arrow · ≈ ${Math.max(1, Math.round(clicksY * 0.75))}–${Math.round(clicksY * 1.25)} micro-clicks`,
        tone: "primary"
      });
      summaryParts.push(`sight ${vDir === "HIGH" ? "UP" : "DOWN"} ~${pinY.toFixed(1)} mm`);
    } else {
      steps.push({
        title: "Sight Elevation",
        action: "Elevation Centered ✓",
        note: `Vertical offset is only ${absY.toFixed(2)}r — keep elevation locked.`,
        tone: "good"
      });
    }

    if (absX >= 0.30) {
      const pinX = Math.abs(dxMm) * sightRadiusM / distanceM;
      const clicksX = Math.max(1, Math.round(pinX / clickMm));
      const dirArrow = hDir === "RIGHT" ? "RIGHT →" : "LEFT ←";
      steps.push({
        title: `Sight Windage (${hDir} ${absX.toFixed(1)}r)`,
        action: `Move pin ${dirArrow} ~${pinX.toFixed(1)} mm`,
        note: `Follow-the-arrow · ≈ ${Math.max(1, Math.round(clicksX * 0.75))}–${Math.round(clicksX * 1.25)} micro-clicks`,
        tone: "primary"
      });
      summaryParts.push(`windage ${hDir} ~${pinX.toFixed(1)} mm`);
    } else {
      steps.push({
        title: "Sight Windage",
        action: "Windage Centered ✓",
        note: `Horizontal offset is only ${absX.toFixed(2)}r — leave windage alone.`,
        tone: "good"
      });
    }

    const actsWeak = (isRH && hDir === "RIGHT") || (!isRH && hDir === "LEFT");
    return {
      bowStyle,
      bowLabel,
      isSignificant: true,
      steps,
      shortSummary: `Follow-the-arrow: move ${summaryParts.join(" and ")}. Confirm with 3–6 shots and check string picture alignment.`,
      guardrail: absX >= 0.45
        ? `Check string picture alignment first. ${hDir} for ${hand} acts ${actsWeak ? "slightly weak (check release plucking or soft plunger)" : "slightly stiff (check bow-hand torque or stiff plunger)"} — only adjust center-shot/plunger if sight windage runs out of travel.`
        : `Verify clicker expansion and anchor height (${vDir === "LOW" ? "avoid creeping or dropping bow arm early" : "keep teeth gently together and avoid heeling the grip"}) before locking the new sight mark.`
    };
  }

  // BAREBOW (Stringwalking or Gap Shooting)
  const arrowLenM = 0.72;
  const steps = [];
  const summaryParts = [];

  if (absY >= 0.30) {
    const crawlMm = Math.abs(dyMm) * arrowLenM / distanceM;
    const halfMarks = Math.max(0.5, Math.round((crawlMm / 1.0) * 2) / 2);
    if (barebowAim === "stringwalk") {
      const action = vDir === "HIGH"
        ? `Deepen crawl (DOWN ↓) ~${crawlMm.toFixed(1)} mm`
        : `Shorten crawl (UP ↑) ~${crawlMm.toFixed(1)} mm`;
      steps.push({
        title: `Vertical · Stringwalking (${vDir} ${absY.toFixed(1)}r)`,
        action,
        note: `≈ ${halfMarks} half-mark${halfMarks === 1 ? "" : "s"} / thread${halfMarks === 1 ? "" : "s"} on tab`,
        tone: "primary"
      });
      summaryParts.push(action.toLowerCase());
    } else {
      const action = vDir === "HIGH"
        ? `Aim LOWER ↓ by ${absY.toFixed(1)} rings`
        : `Aim HIGHER ↑ by ${absY.toFixed(1)} rings`;
      steps.push({
        title: `Vertical · Gap Shooting (${vDir} ${absY.toFixed(1)}r)`,
        action,
        note: "Keep fixed 3-under hook and shift your arrow-tip aiming gap.",
        tone: "primary"
      });
      summaryParts.push(action.toLowerCase());
    }
  } else {
    steps.push({
      title: `Vertical (${barebowAim === "stringwalk" ? "Crawl" : "Gap"})`,
      action: "Elevation Centered ✓",
      note: `Vertical offset is ${absY.toFixed(2)}r — keep current ${barebowAim === "stringwalk" ? "crawl mark" : "aiming gap"}.`,
      tone: "good"
    });
  }

  if (absX >= 0.30) {
    const actsStiff = (isRH && hDir === "LEFT") || (!isRH && hDir === "RIGHT");
    const plungerMove = actsStiff ? "Soften CCW ¼ turn" : "Stiffen CW ¼ turn";
    const blurDir = hDir === "LEFT" ? "LEFT ←" : "RIGHT →";
    steps.push({
      title: `Horizontal · Plunger / Blur (${hDir} ${absX.toFixed(1)}r)`,
      action: `Plunger: ${plungerMove}`,
      note: `In-round micro-fix: shift string blur slightly ${blurDir} on riser.`,
      tone: "primary"
    });
    summaryParts.push(`plunger ${plungerMove.toLowerCase()} (or shift string blur ${hDir.toLowerCase()})`);
  } else {
    steps.push({
      title: "Horizontal (Plunger / Blur)",
      action: "Windage Centered ✓",
      note: `Horizontal offset is ${absX.toFixed(2)}r — plunger & string blur are dialed in.`,
      tone: "good"
    });
  }

  return {
    bowStyle,
    bowLabel,
    isSignificant: true,
    steps,
    shortSummary: `Center-shot fix: ${summaryParts.join("; ")}.`,
    guardrail: `Check vertical riser (no canting ${hDir.toLowerCase()}) and consistent cheekbone anchor. ${barebowAim === "stringwalk" ? `Deep crawls shift limb balance — log a dedicated plunger click setting for ${distanceM}m.` : "Verify nocking point height (~1/4\"–1/2\" above square) if vertical groups open up."}`
  };
}

// ============================================================================
// CLASSIC ARCHERY IMPACT DIAGNOSTIC WHEEL (8 ZONES, RH/LH MIRRORING)
// ============================================================================

export const DIAGNOSTIC_ZONES_RH = [
  {
    id: "N", label: "HIGH", short: "HIGH", clock: "11:15 – 12:45",
    form: [
      "Heeling the bow grip (too much pressure low in the palm, rocking the bow upward)",
      "Jaw slightly open instead of teeth gently together (lowers anchor → arrows hit high)",
      "Extra index-finger pressure on the string or slightly longer draw length"
    ],
    equip: [
      "Nocking point set too low",
      "Sight pin set too low (or barebow string-walking crawl too small)"
    ],
    fix: "Keep grip pressure centered in the lifeline below the thumb pad, keep teeth gently together at anchor, and check nocking point height."
  },
  {
    id: "NE", label: "HIGH-RIGHT", short: "HI-R", clock: "12:45 – 2:15",
    form: [
      "Plucking the string away from the face during release",
      "Collapsing draw or leaning head back while heeling the grip",
      "Canting the bow slightly right + inconsistent anchor height"
    ],
    equip: [
      "Arrow spine slightly weak + nocking point slightly low",
      "Plunger tension too soft"
    ],
    fix: "Focus on a relaxed, straight-back follow-through along the jawline (no plucking outward) and keep the bow limbs vertical."
  },
  {
    id: "E", label: "RIGHT", short: "RIGHT", clock: "2:15 – 3:45",
    form: [
      "Plucking the string or weak follow-through on release",
      "Canting the bow to the right or string alignment drifted left",
      "Bow arm collapsing inward toward the chest"
    ],
    equip: [
      "Arrow spine too weak (bends too much around riser)",
      "Plunger spring too soft or sight pin too far left"
    ],
    fix: "Keep the bow arm driving firmly toward the target through release, check string alignment, and verify bare-shaft tune / plunger tension."
  },
  {
    id: "SE", label: "LOW-RIGHT", short: "LO-R", clock: "3:45 – 5:15",
    form: [
      "Creeping forward / collapsing draw length right before release",
      "Plucking the string while dropping the bow arm early",
      "Losing back tension before the arrow clears the bow"
    ],
    equip: [
      "Arrow spine slightly weak + nocking point slightly high",
      "Sight pin too high-left"
    ],
    fix: "Maintain continuous back-tension expansion through release and hold your bow arm steady on target until the arrow hits."
  },
  {
    id: "S", label: "LOW", short: "LOW", clock: "5:15 – 6:45",
    form: [
      "Dropping the bow arm early (peeking to watch the arrow)",
      "Creeping forward / shorter draw length at release",
      "Too much bottom-finger curl on the string or high wrist pressure"
    ],
    equip: [
      "Nocking point set too high",
      "String brushing armguard or chest, slowing the arrow",
      "Sight pin set too high (or crawl too deep)"
    ],
    fix: "Keep eyes on the gold and hold the bow arm steady through follow-through; expand cleanly without creeping forward."
  },
  {
    id: "SW", label: "LOW-LEFT", short: "LO-L", clock: "6:45 – 8:15",
    form: [
      "String contact with bow arm, chest, or loose clothing",
      "Bow-hand torque twisting the riser left while dropping the bow arm",
      "Defensive bow arm pulling away from the target"
    ],
    equip: [
      "Arrow spine slightly stiff + nocking point slightly high",
      "Brace height slightly low (increasing arm contact)"
    ],
    fix: "Check stance and shirt clearance so the string has a clean path, relax the bow fingers (use a finger sling), and stay tall."
  },
  {
    id: "W", label: "LEFT", short: "LEFT", clock: "8:15 – 9:45",
    form: [
      "Bow-hand torque (grabbing/squeezing the grip on release)",
      "Canting the bow to the left or string alignment drifted right",
      "Elevated bow shoulder or excessive string contact on arm/chest"
    ],
    equip: [
      "Arrow spine too stiff",
      "Plunger spring too stiff or sight pin too far right"
    ],
    fix: "Relax the bow hand so the bow jumps freely into the sling, drop the bow shoulder, and check center-shot / plunger stiffness."
  },
  {
    id: "NW", label: "HIGH-LEFT", short: "HI-L", clock: "9:45 – 11:15",
    form: [
      "Bow-hand torque left combined with heel pressure pushing the bow up",
      "Elevated bow shoulder + leaning slightly away from the target",
      "Jaw open at anchor while canting bow left"
    ],
    equip: [
      "Arrow spine slightly stiff + nocking point slightly low",
      "Sight pin too low-right"
    ],
    fix: "Set the bow shoulder low and forward, keep a neutral relaxed grip, and verify consistent teeth-together anchor."
  }
];

export function clockToZoneIdx(clock) {
  const c = ((Number(clock) % 12) + 12) % 12;
  return Math.floor(((c + 0.75) % 12) / 1.5);
}

export function getDiagnosticZone(visualIdx, hand = "RH") {
  const idx = ((Number(visualIdx) % 8) + 8) % 8;
  const mirrorMap = [0, 7, 6, 5, 4, 3, 2, 1];
  const srcIdx = String(hand).toUpperCase() === "LH" ? mirrorMap[idx] : idx;
  const base = DIAGNOSTIC_ZONES_RH[srcIdx];
  const visual = DIAGNOSTIC_ZONES_RH[idx];
  return {
    ...base,
    label: visual.label,
    short: visual.short,
    clock: visual.clock
  };
}

// ============================================================================
// PURE SVG RENDERING HELPERS (USED FOR THUMBNAILS, RECONSTRUCTION, OVERLAYS)
// ============================================================================

export function buildTargetRingsMarkup(cx, cy, outerPx, maxRingRadius = 6.0, faceType = "USAA_SINGLE", options = {}) {
  const nfaa = isNfaaFace(faceType);
  const muted = Boolean(options && options.muted);
  const effMax = nfaa ? Math.min(5.0, maxRingRadius) : maxRingRadius;
  const pxPerRing = outerPx / effMax;

  const rings = nfaa
    ? (muted
        ? [
            { r: 5, fill: "#4a74b8", stroke: "#93c5fd" },
            { r: 4, fill: "#4a74b8", stroke: "#93c5fd" },
            { r: 3, fill: "#4a74b8", stroke: "#93c5fd" },
            { r: 2, fill: "#4a74b8", stroke: "#93c5fd" },
            { r: 1, fill: "#e2e8f0", stroke: "#3b6b8a" },
            { r: 0.5, fill: "#e2e8f0", stroke: "#3b6b8a" }
          ]
        : [
            { r: 5, fill: "#1d4ed8", stroke: "#93c5fd" },
            { r: 4, fill: "#1d4ed8", stroke: "#93c5fd" },
            { r: 3, fill: "#1d4ed8", stroke: "#93c5fd" },
            { r: 2, fill: "#1d4ed8", stroke: "#93c5fd" },
            { r: 1, fill: "#f8fafc", stroke: "#1d4ed8" },
            { r: 0.5, fill: "#f8fafc", stroke: "#1d4ed8" }
          ])
    : (muted
        ? [
            { r: 10, fill: "#e2e8f0", stroke: "#94a3b8" },
            { r: 9, fill: "#e2e8f0", stroke: "#94a3b8" },
            { r: 8, fill: "#334155", stroke: "#64748b" },
            { r: 7, fill: "#334155", stroke: "#64748b" },
            { r: 6, fill: "#6ba7cc", stroke: "#3b6b8a" },
            { r: 5, fill: "#6ba7cc", stroke: "#3b6b8a" },
            { r: 4, fill: "#c96b6b", stroke: "#8a3c3c" },
            { r: 3, fill: "#c96b6b", stroke: "#8a3c3c" },
            { r: 2, fill: "#dfc56a", stroke: "#8f7932" },
            { r: 1, fill: "#dfc56a", stroke: "#8f7932" },
            { r: 0.5, fill: "#dfc56a", stroke: "#8f7932" }
          ]
        : [
            { r: 10, fill: "#f8fafc", stroke: "#64748b" },
            { r: 9, fill: "#f8fafc", stroke: "#94a3b8" },
            { r: 8, fill: "#111827", stroke: "#94a3b8" },
            { r: 7, fill: "#111827", stroke: "#64748b" },
            { r: 6, fill: "#0ea5e9", stroke: "#0c4a6e" },
            { r: 5, fill: "#0ea5e9", stroke: "#0c4a6e" },
            { r: 4, fill: "#ef4444", stroke: "#7f1d1d" },
            { r: 3, fill: "#ef4444", stroke: "#7f1d1d" },
            { r: 2, fill: "#facc15", stroke: "#854d0e" },
            { r: 1, fill: "#facc15", stroke: "#854d0e" },
            { r: 0.5, fill: "#facc15", stroke: "#854d0e" }
          ]);

  let out = "";
  for (const ring of rings) {
    if (ring.r > effMax + 0.1) continue;
    out += `<circle cx="${cx}" cy="${cy}" r="${(ring.r * pxPerRing).toFixed(2)}" fill="${ring.fill}" stroke="${ring.stroke}" stroke-width="0.9"/>`;
  }
  const crossStroke = nfaa ? "#1d4ed8" : (muted ? "#574a1a" : "#854d0e");
  out += `<line x1="${cx - 3.5}" y1="${cy}" x2="${cx + 3.5}" y2="${cy}" stroke="${crossStroke}" stroke-width="0.9"/>`;
  out += `<line x1="${cx}" y1="${cy - 3.5}" x2="${cx}" y2="${cy + 3.5}" stroke="${crossStroke}" stroke-width="0.9"/>`;
  return { markup: out, pxPerRing };
}

let _groupingClipSeq = 0;

export const GROUPING_CIRCLE_STYLES = {
  p50: {
    key: "p50",
    label: "P50",
    stroke: "#ffffff",
    fill: "rgba(255,255,255,0.16)",
    dash: "",
    strokeWidth: 2.3
  },
  p90: {
    key: "p90",
    label: "P90",
    stroke: "#ffffff",
    fill: "none",
    dash: "5 3.5",
    strokeWidth: 1.6
  }
};

/**
 * Builds clipped SVG markup for concentric percentile grouping circles (default: P50 + P90)
 * centered at the group mean. Draws outermost circle first so inner fills layer cleanly.
 */
export function buildGroupingCirclesMarkup(st, cx, cy, pxPerRing, options = {}) {
  if (!st || st.count < 2 || !st.percentiles) return "";
  const keys = Array.isArray(options.keys) && options.keys.length > 0 ? options.keys : ["p50", "p90"];
  const outerPx = Number(options.outerPx) || 116;
  const vb = Number(options.viewBoxSize) || cx * 2;
  const showLabels = Boolean(options.showLabels);
  const pointerNone = options.pointerEventsNone ? ` class="pointer-events-none"` : "";

  const mx = cx + st.meanX * pxPerRing;
  const my = cy + st.meanY * pxPerRing;

  const items = keys
    .map(k => ({
      style: GROUPING_CIRCLE_STYLES[k],
      radiusRings: Number(st.percentiles[k]) || 0
    }))
    .filter(item => item.style && item.radiusRings > 0)
    .sort((a, b) => b.radiusRings - a.radiusRings);

  if (items.length === 0) return "";

  const seq = ++_groupingClipSeq;
  const clipId = options.clipId || `tp-grp-clip-${seq}`;
  const shadowId = `tp-grp-sh-${seq}`;
  let circles = "";
  for (const { style, radiusRings } of items) {
    const rPx = Math.max(4, radiusRings * pxPerRing);
    const dashAttr = style.dash ? ` stroke-dasharray="${style.dash}"` : "";
    circles += `<circle cx="${mx.toFixed(1)}" cy="${my.toFixed(1)}" r="${rPx.toFixed(1)}" fill="${style.fill}" stroke="${style.stroke}" stroke-width="${style.strokeWidth}"${dashAttr} data-grouping-ring="${style.key}"${pointerNone}/>`;
  }

  let labels = "";
  if (showLabels) {
    const labelAngles = [-Math.PI / 4, -3 * Math.PI / 4];
    items.forEach(({ style, radiusRings }, idx) => {
      const rPx = Math.max(4, radiusRings * pxPerRing);
      const ang = labelAngles[idx % labelAngles.length];
      const lx = Math.max(20, Math.min(vb - 20, mx + rPx * Math.cos(ang)));
      const ly = Math.max(14, Math.min(vb - 14, my + rPx * Math.sin(ang)));
      labels += `<rect x="${(lx - 14).toFixed(1)}" y="${(ly - 8).toFixed(1)}" width="28" height="15" rx="4.5" fill="#0f172a" fill-opacity="0.92" stroke="${style.key === "p50" ? "#ffffff" : "#94a3b8"}" stroke-width="1.1"${pointerNone}/>`;
      labels += `<text x="${lx.toFixed(1)}" y="${(ly + 3.2).toFixed(1)}" text-anchor="middle" font-size="9.5" font-weight="800" fill="#ffffff"${pointerNone}>${style.label}</text>`;
    });
  }

  return `<defs>`
    + `<clipPath id="${clipId}"><circle cx="${cx}" cy="${cy}" r="${(outerPx + 6).toFixed(1)}"/></clipPath>`
    + `<filter id="${shadowId}" x="-25%" y="-25%" width="150%" height="150%"><feDropShadow dx="0" dy="1" stdDeviation="1.3" flood-color="#0f172a" flood-opacity="0.72"/></filter>`
    + `</defs><g clip-path="url(#${clipId})" filter="url(#${shadowId})">${circles}</g>${labels}`;
}

export function buildTargetSvgMarkup(pattern, options = {}) {
  const pat = deserializeTargetPattern(pattern);
  const size = options.size || 220;
  const zoomed = options.zoomed !== false;
  const showPins = options.pins !== false;
  const showHeat = Boolean(options.heat);
  const showCenter = options.center !== false;
  const showClock = Boolean(options.clock);
  const showGrouping = options.grouping !== false;
  const showCenterShot = Boolean(options.showCenterShot);
  const rawAlpha = options.centerFactor !== undefined ? Number(options.centerFactor) : 1.0;
  const centerFactor = Number.isFinite(rawAlpha) ? Math.max(0, Math.min(1, rawAlpha)) : 1.0;
  const groupingKeys = Array.isArray(options.groupingKeys) ? options.groupingKeys : ["p50", "p90"];
  const showGroupingLabels = options.groupingLabels !== undefined ? Boolean(options.groupingLabels) : size >= 200;
  const pinRadius = options.pinRadius || (size <= 80 ? 2.4 : 4.0);

  const vb = 260;
  const cx = 130;
  const cy = 130;
  const outerPx = 116;
  const faceType = pat ? pat.face_type : "USAA_SINGLE";
  const maxR = isNfaaFace(faceType) ? 5.0 : (zoomed ? 6.0 : 10.0);

  const st = pat ? computeTargetStats(pat) : computeTargetStats([]);
  const csActive = showCenterShot && centerFactor > 0 && st.count > 0;
  const { markup: ringsMarkup, pxPerRing } = buildTargetRingsMarkup(cx, cy, outerPx, maxR, faceType, {
    muted: csActive && size > 80
  });

  const csSeq = csActive ? ++_groupingClipSeq : 0;
  const csArrowId = csActive ? `tp-cs-arrow-${csSeq}` : "";
  const csClipId = csActive ? `tp-cs-clip-${csSeq}` : "";
  const csShadowId = csActive ? `tp-cs-sh-${csSeq}` : "";

  let body = "";
  if (csActive) {
    body += `<defs>`
      + `<clipPath id="${csClipId}"><circle cx="${cx}" cy="${cy}" r="${(outerPx + 4).toFixed(1)}"/></clipPath>`
      + `<filter id="${csShadowId}" x="-25%" y="-25%" width="150%" height="150%"><feDropShadow dx="0" dy="1" stdDeviation="1.4" flood-color="#0f172a" flood-opacity="0.72"/></filter>`
      + `<marker id="${csArrowId}" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#ffffff"/></marker>`
      + `</defs>`;
  }

  body += ringsMarkup;

  if (showClock) {
    for (const c of [12, 3, 6, 9]) {
      const ang = clockToAngleRad(c);
      body += `<line x1="${cx}" y1="${cy}" x2="${(cx + outerPx * Math.cos(ang)).toFixed(1)}" y2="${(cy + outerPx * Math.sin(ang)).toFixed(1)}" stroke="rgba(15,23,42,0.18)" stroke-dasharray="3 3" stroke-width="0.9"/>`;
    }
  }

  // Torn-center clusters
  if (pat && pat.clusters && pat.clusters.length > 0) {
    for (const c of pat.clusters) {
      const r = ringToRadius(c.center_ring, "mid", faceType);
      const ang = clockToAngleRad(c.center_clock);
      const x = cx + r * Math.cos(ang) * pxPerRing;
      const y = cy + r * Math.sin(ang) * pxPerRing;
      body += `<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="${(c.width_rings * 0.5 * pxPerRing).toFixed(1)}" ry="${(c.height_rings * 0.5 * pxPerRing).toFixed(1)}" fill="rgba(15,23,42,0.28)" stroke="#0f172a" stroke-dasharray="3 2" stroke-width="1.2"/>`;
    }
  }

  // Soft heatmap layer (only when not in minimal Center-Shot mode)
  if (showHeat && !csActive) {
    for (const p of st.pts) {
      body += `<circle cx="${(cx + p.rx * pxPerRing).toFixed(1)}" cy="${(cy + p.ry * pxPerRing).toFixed(1)}" r="${(0.75 * pxPerRing).toFixed(1)}" fill="rgba(16,185,129,0.14)"/>`;
    }
  }

  // Real arrow pins (single layer — never duplicated)
  if (showPins) {
    const pinOpacity = csActive && size > 80 ? ' fill-opacity="0.78"' : "";
    for (const p of st.pts) {
      const px = cx + p.rx * pxPerRing;
      const py = cy + p.ry * pxPerRing;
      body += `<circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="${pinRadius}" fill="#0f172a" stroke="#ffffff" stroke-width="${size <= 80 ? 0.8 : 1.1}"${pinOpacity}/>`;
    }
  }

  // Standard P50/P90 grouping circles when Center-Shot sim is OFF (or small thumbnail)
  if (showCenter && st.count > 0 && (!csActive || size <= 80)) {
    const mx = cx + st.meanX * pxPerRing;
    const my = cy + st.meanY * pxPerRing;
    if (size > 80) {
      if (showGrouping) {
        body += buildGroupingCirclesMarkup(st, cx, cy, pxPerRing, {
          keys: groupingKeys,
          outerPx,
          viewBoxSize: vb,
          showLabels: showGroupingLabels
        });
      }
      body += `<line x1="${(mx - 6.5).toFixed(1)}" y1="${my.toFixed(1)}" x2="${(mx + 6.5).toFixed(1)}" y2="${my.toFixed(1)}" stroke="#0f172a" stroke-width="3.6"/>`;
      body += `<line x1="${mx.toFixed(1)}" y1="${(my - 6.5).toFixed(1)}" x2="${mx.toFixed(1)}" y2="${(my + 6.5).toFixed(1)}" stroke="#0f172a" stroke-width="3.6"/>`;
      body += `<line x1="${(mx - 6.5).toFixed(1)}" y1="${my.toFixed(1)}" x2="${(mx + 6.5).toFixed(1)}" y2="${my.toFixed(1)}" stroke="#ffffff" stroke-width="1.9"/>`;
      body += `<line x1="${mx.toFixed(1)}" y1="${(my - 6.5).toFixed(1)}" x2="${mx.toFixed(1)}" y2="${(my + 6.5).toFixed(1)}" stroke="#ffffff" stroke-width="1.9"/>`;
    } else {
      if (csActive && st.offset > 0.35) {
        body += `<line x1="${mx.toFixed(1)}" y1="${my.toFixed(1)}" x2="${cx}" y2="${cy}" stroke="#10b981" stroke-width="2"/>`;
      }
      body += `<circle cx="${mx.toFixed(1)}" cy="${my.toFixed(1)}" r="4.8" fill="#0f172a" stroke="#ffffff" stroke-width="1.4"/>`;
    }
  }

  // Option C Minimal Center-Shot Comparison: P50 Core ONLY (Dark Dashed NOW vs Crisp White/Emerald ADJ)
  if (csActive && size > 80) {
    const mx = cx + st.meanX * pxPerRing;
    const my = cy + st.meanY * pxPerRing;
    const smx = cx + (1 - centerFactor) * st.meanX * pxPerRing;
    const smy = cy + (1 - centerFactor) * st.meanY * pxPerRing;
    const p50Rings = (st.percentiles && st.percentiles.p50 > 0) ? st.percentiles.p50 : Math.max(0.45, st.radius * 0.75);
    const r50 = Math.max(8, p50Rings * pxPerRing);

    let csBody = "";
    // Actual P50 core (dark dashed)
    csBody += `<circle cx="${mx.toFixed(1)}" cy="${my.toFixed(1)}" r="${r50.toFixed(1)}" fill="rgba(15,23,42,0.12)" stroke="#0f172a" stroke-width="2" stroke-dasharray="4 3" data-grouping-ring="p50"/>`;
    // Centered P50 core (crisp white + soft emerald tint + subtle drop-shadow) + white shift arrow
    csBody += `<g filter="url(#${csShadowId})">`;
    csBody += `<circle cx="${smx.toFixed(1)}" cy="${smy.toFixed(1)}" r="${r50.toFixed(1)}" fill="rgba(16,185,129,0.22)" stroke="#ffffff" stroke-width="2.5" data-centershot-ring="1"/>`;
    if (Math.hypot(mx - smx, my - smy) > 7) {
      csBody += `<line x1="${mx.toFixed(1)}" y1="${my.toFixed(1)}" x2="${smx.toFixed(1)}" y2="${smy.toFixed(1)}" stroke="#ffffff" stroke-width="2.2" marker-end="url(#${csArrowId})" data-centershot-vector="1"/>`;
    }
    csBody += `</g>`;
    // Origin dot at actual MPI
    csBody += `<circle cx="${mx.toFixed(1)}" cy="${my.toFixed(1)}" r="3.8" fill="#0f172a" stroke="#ffffff" stroke-width="1.3"/>`;

    body += `<g clip-path="url(#${csClipId})">${csBody}</g>`;

    // Compact NOW / ADJ badges positioned outside each ring
    if (showGroupingLabels) {
      const nowX = Math.max(20, Math.min(vb - 20, mx + r50 * 0.72));
      const nowY = Math.max(14, Math.min(vb - 14, my + r50 * 0.72));
      const adjX = Math.max(20, Math.min(vb - 20, smx - r50 * 0.72));
      const adjY = Math.max(14, Math.min(vb - 14, smy - r50 * 0.72));
      body += `<rect x="${(nowX - 15).toFixed(1)}" y="${(nowY - 8).toFixed(1)}" width="30" height="15" rx="4.5" fill="#0f172a" fill-opacity="0.92" stroke="#94a3b8" stroke-width="1.1"/>`;
      body += `<text x="${nowX.toFixed(1)}" y="${(nowY + 3.2).toFixed(1)}" text-anchor="middle" font-size="9" font-weight="800" fill="#ffffff">NOW</text>`;
      body += `<rect x="${(adjX - 15).toFixed(1)}" y="${(adjY - 8).toFixed(1)}" width="30" height="15" rx="4.5" fill="#0f172a" fill-opacity="0.92" stroke="#34d399" stroke-width="1.2"/>`;
      body += `<text x="${adjX.toFixed(1)}" y="${(adjY + 3.2).toFixed(1)}" text-anchor="middle" font-size="9" font-weight="800" fill="#ffffff">ADJ</text>`;
    }
  }

  return `<svg viewBox="0 0 ${vb} ${vb}" width="${size}" height="${size}" class="shrink-0 select-none" role="img" aria-label="Reconstructed archery target">${body}</svg>`;
}

// ============================================================================
// 14-DAY WINDOWING & FORM VS. EQUIPMENT TREND DETECTION
// ============================================================================

function formatYmdLocal(dateObj) {
  const y = dateObj.getFullYear();
  const m = String(dateObj.getMonth() + 1).padStart(2, "0");
  const d = String(dateObj.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function parseYmdLocal(ymd) {
  const m = String(ymd || "").trim().match(/^(\d{4})-(\d{2})-(\d{2})/);
  if (!m) return null;
  return new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
}

/**
 * Filters target-attached session items to the last `maxDays` days (default 14 days),
 * sorted chronologically (oldest -> newest).
 */
export function filterRecentTargetSessions(items = [], { maxDays = 14, referenceDate = null } = {}) {
  if (!Array.isArray(items) || items.length === 0) return [];
  const ref = referenceDate instanceof Date
    ? new Date(referenceDate.getFullYear(), referenceDate.getMonth(), referenceDate.getDate())
    : (parseYmdLocal(referenceDate) || new Date());
  const cutoffDate = new Date(ref.getFullYear(), ref.getMonth(), ref.getDate() - Math.max(0, Number(maxDays) || 14));
  const cutoffYmd = formatYmdLocal(cutoffDate);

  return items
    .filter(item => {
      const d = String(item && item.session && item.session.date || "").slice(0, 10);
      return Boolean(d) && d >= cutoffYmd;
    })
    .sort((a, b) => {
      const da = String(a.session.date || "");
      const db = String(b.session.date || "");
      return da.localeCompare(db);
    });
}

function isZoneSameOrAdjacent(z1, z2) {
  const diff = Math.abs(z1 - z2) % 8;
  return Math.min(diff, 8 - diff) <= 1;
}

/**
 * Analyzes 1 or more chronological target sessions to surface:
 *  - Single-day form diagnosis (when 1 session is selected)
 *  - Equipment shift / failure alert (sudden center jump or spread spike on latest shoot)
 *  - Consistent directional bias (repeatable tuning / sight / ingrained form offset)
 *  - Session-to-session form drift (group center wandering between shoots)
 *  - Widening spread vs. tightening / stable progress
 */
export function analyzeTargetTrend(sessionItems = [], hand = "RH") {
  const list = (Array.isArray(sessionItems) ? sessionItems : [])
    .map(item => ({
      session: item.session || {},
      pattern: item.pattern,
      stats: item.stats || computeTargetStats(item.pattern)
    }))
    .filter(item => item.stats && item.stats.count > 0);

  if (list.length === 0) {
    return {
      kind: "EMPTY",
      severity: "neutral",
      badge: "No recent targets",
      title: "No target patterns in this window",
      detail: "Log a target pattern to inspect single-day form or detect 14-day form and equipment trends.",
      sessionCount: 0
    };
  }

  // Single-day form snapshot
  if (list.length === 1) {
    const only = list[0];
    const st = only.stats;
    const zone = getDiagnosticZone(clockToZoneIdx(st.centerClock), hand);
    const dateLabel = String(only.session.date || "");
    const isOffset = st.offset >= 0.75;
    const axisCue = st.hvRatio > 1.18
      ? "Vertical (high–low) scatter dominates — check anchor height, draw length, and bow-arm fatigue."
      : st.hvRatio < 0.84
        ? "Horizontal (left–right) scatter dominates — check bow-hand torque, release plucking, or plunger tune."
        : "Horizontal and vertical scatter are balanced.";

    return {
      kind: "SINGLE_DAY",
      severity: isOffset ? "warn" : "good",
      badge: dateLabel ? `Single Day · ${dateLabel}` : "Single-Day Diagnosis",
      title: isOffset
        ? `${zone.label} Group (${st.offset.toFixed(2)}r off-center)`
        : `Centered Group (${st.tightnessLabel})`,
      detail: isOffset
        ? `Arrows centered around ${formatClock(st.centerClock)} (${zone.label}). ${axisCue} Open the Diagnostic Wheel for ${zone.label.toLowerCase()} form & tuning checks.`
        : `Group center is well inside the gold (${st.offset.toFixed(2)}r off X, ${st.radius.toFixed(2)}r spread). ${axisCue}`,
      sessionCount: 1,
      dominantZoneLabel: zone.label,
      latestJump: 0,
      avgStepDrift: 0
    };
  }

  // Multi-session trend analysis (chronological: oldest -> newest)
  const allPts = [];
  list.forEach(item => allPts.push(...item.stats.pts));
  const agg = computeTargetStats(allPts);
  const aggZoneIdx = clockToZoneIdx(agg.centerClock);
  const aggZone = getDiagnosticZone(aggZoneIdx, hand);

  const first = list[0];
  const latest = list[list.length - 1];
  const prior = list.slice(0, -1);

  const priorMeanX = prior.reduce((s, x) => s + x.stats.meanX, 0) / prior.length;
  const priorMeanY = prior.reduce((s, x) => s + x.stats.meanY, 0) / prior.length;
  const priorAvgRadius = prior.reduce((s, x) => s + x.stats.radius, 0) / prior.length;
  const priorCenterSpread = prior.length > 1
    ? Math.sqrt(prior.reduce((s, x) => s + (x.stats.meanX - priorMeanX) ** 2 + (x.stats.meanY - priorMeanY) ** 2, 0) / prior.length)
    : 0;

  const latestJump = Math.hypot(latest.stats.meanX - priorMeanX, latest.stats.meanY - priorMeanY);
  const spreadRatio = latest.stats.radius / Math.max(0.25, priorAvgRadius);

  // Average center-to-center step drift and overall RMS spread of session centers
  let stepSum = 0;
  for (let i = 1; i < list.length; i++) {
    stepSum += Math.hypot(
      list[i].stats.meanX - list[i - 1].stats.meanX,
      list[i].stats.meanY - list[i - 1].stats.meanY
    );
  }
  const avgStepDrift = stepSum / (list.length - 1);

  const meanCenterX = list.reduce((s, x) => s + x.stats.meanX, 0) / list.length;
  const meanCenterY = list.reduce((s, x) => s + x.stats.meanY, 0) / list.length;
  const centerSpread = Math.sqrt(
    list.reduce((s, x) => s + (x.stats.meanX - meanCenterX) ** 2 + (x.stats.meanY - meanCenterY) ** 2, 0) / list.length
  );

  const consistentZoneCount = list.filter(item =>
    item.stats.offset >= 0.6 && isZoneSameOrAdjacent(clockToZoneIdx(item.stats.centerClock), aggZoneIdx)
  ).length;

  const latestDate = String(latest.session.date || "latest shoot");
  const latestZone = getDiagnosticZone(clockToZoneIdx(latest.stats.centerClock), hand);

  // 1. Sudden shift / equipment failure check: latest shoot breaks sharply away from a steady prior baseline
  const bigCenterJump = latestJump >= Math.max(1.25, priorCenterSpread * 1.8);
  const bigSpreadSpike = priorAvgRadius >= 0.4 && spreadRatio >= 1.45 && (latest.stats.radius - priorAvgRadius) >= 0.55;
  if (bigCenterJump || bigSpreadSpike) {
    const causeText = bigCenterJump && bigSpreadSpike
      ? `jumped ${latestJump.toFixed(1)} rings (${latestZone.label}) and spread widened ${Math.round((spreadRatio - 1) * 100)}%`
      : bigCenterJump
        ? `jumped ${latestJump.toFixed(1)} rings toward ${latestZone.label} vs. your prior shoots`
        : `spread spiked from ${priorAvgRadius.toFixed(2)}r to ${latest.stats.radius.toFixed(2)}r (+${Math.round((spreadRatio - 1) * 100)}%)`;
    return {
      kind: "EQUIPMENT_SHIFT",
      severity: "alert",
      badge: "Equipment / Sudden Shift Alert",
      title: `Sudden Shift on ${latestDate} — Check Equipment`,
      detail: `Your latest target ${causeText}. Before changing form, check sight lock, plunger, arrow rest, nocking point, brace height, and damaged nocks/fletches.`,
      sessionCount: list.length,
      dominantZoneLabel: latestZone.label,
      latestJump,
      avgStepDrift,
      centerSpread
    };
  }

  // 2. Consistent repeatable directional bias across shoots
  if (agg.offset >= 0.75 && centerSpread < 0.75 && (consistentZoneCount / list.length) >= 0.7) {
    return {
      kind: "SYSTEMIC_BIAS",
      severity: "warn",
      badge: "Consistent Trend",
      title: `Consistent ${aggZone.label} Bias (${consistentZoneCount}/${list.length} shoots)`,
      detail: `Your group center repeatedly lands ${aggZone.label} (~${agg.offset.toFixed(2)} rings off X, drift only ${centerSpread.toFixed(2)}r). Repeatable offset points to a sight/tuning adjustment (centershot, plunger, nock height) or a locked-in anchor habit.`,
      sessionCount: list.length,
      dominantZoneLabel: aggZone.label,
      latestJump,
      avgStepDrift,
      centerSpread
    };
  }

  // 3. Wandering group center day to day -> form/anchor inconsistency
  if (avgStepDrift >= 0.85 || centerSpread >= 0.85) {
    return {
      kind: "FORM_DRIFT",
      severity: "info",
      badge: "Form Trend",
      title: `Session-to-Session Center Drift (${avgStepDrift.toFixed(2)}r/shoot)`,
      detail: `Your group center moved across different spots from shoot to shoot instead of holding one bias — classic sign of day-to-day anchor, head position, or alignment variation rather than a fixed equipment tune.`,
      sessionCount: list.length,
      dominantZoneLabel: aggZone.label,
      latestJump,
      avgStepDrift,
      centerSpread
    };
  }

  // 4. Spread steadily widening across window
  if ((latest.stats.radius - first.stats.radius) >= 0.4 && latest.stats.radius / Math.max(0.25, first.stats.radius) >= 1.25) {
    return {
      kind: "SPREAD_WIDENING",
      severity: "warn",
      badge: "Form / Fatigue Trend",
      title: `Group Spread Widening (${first.stats.radius.toFixed(2)}r → ${latest.stats.radius.toFixed(2)}r)`,
      detail: `Your spread has opened up over the last ${list.length} shoots — watch for shot fatigue, release plucking, or bow-hand tension, and double-check rest/limb bolts.`,
      sessionCount: list.length,
      dominantZoneLabel: aggZone.label,
      latestJump,
      avgStepDrift,
      centerSpread
    };
  }

  // 5. Improving (tighter spread or moving closer to center)
  const tighter = (first.stats.radius - latest.stats.radius) >= 0.35 && (latest.stats.radius / Math.max(0.25, first.stats.radius)) <= 0.85;
  const betterCentered = (first.stats.offset - latest.stats.offset) >= 0.45 && latest.stats.offset < 1.1;
  if (tighter || betterCentered) {
    return {
      kind: "IMPROVING",
      severity: "good",
      badge: "Positive Trend",
      title: tighter
        ? `Trending Tighter (${first.stats.radius.toFixed(2)}r → ${latest.stats.radius.toFixed(2)}r)`
        : `Dialing In Toward Center (${first.stats.offset.toFixed(2)}r → ${latest.stats.offset.toFixed(2)}r off X)`,
      detail: `Your recent shoots are converging cleanly with no signs of equipment slip. Keep reinforcing your current shot process.`,
      sessionCount: list.length,
      dominantZoneLabel: aggZone.label,
      latestJump,
      avgStepDrift,
      centerSpread
    };
  }

  // 6. Centered & consistent
  return {
    kind: "STABLE_CENTERED",
    severity: "good",
    badge: "14d Health Check",
    title: `Centered & Consistent (${list.length} shoots)`,
    detail: `No equipment shift or systemic form drift detected across your last ${list.length} shoots (avg center drift ${avgStepDrift.toFixed(2)}r, spread ${agg.radius.toFixed(2)}r).`,
    sessionCount: list.length,
    dominantZoneLabel: aggZone.label,
    latestJump,
    avgStepDrift,
    centerSpread
  };
}

