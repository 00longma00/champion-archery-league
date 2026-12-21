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

export function buildTargetRingsMarkup(cx, cy, outerPx, maxRingRadius = 6.0, faceType = "USAA_SINGLE") {
  const nfaa = isNfaaFace(faceType);
  const effMax = nfaa ? Math.min(5.0, maxRingRadius) : maxRingRadius;
  const pxPerRing = outerPx / effMax;

  const rings = nfaa
    ? [
        { r: 5, fill: "#1d4ed8", stroke: "#93c5fd" },
        { r: 4, fill: "#1d4ed8", stroke: "#93c5fd" },
        { r: 3, fill: "#1d4ed8", stroke: "#93c5fd" },
        { r: 2, fill: "#1d4ed8", stroke: "#93c5fd" },
        { r: 1, fill: "#f8fafc", stroke: "#1d4ed8" },
        { r: 0.5, fill: "#f8fafc", stroke: "#1d4ed8" }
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
      ];

  let out = "";
  for (const ring of rings) {
    if (ring.r > effMax + 0.1) continue;
    out += `<circle cx="${cx}" cy="${cy}" r="${(ring.r * pxPerRing).toFixed(2)}" fill="${ring.fill}" stroke="${ring.stroke}" stroke-width="0.9"/>`;
  }
  const crossStroke = nfaa ? "#1d4ed8" : "#854d0e";
  out += `<line x1="${cx - 3}" y1="${cy}" x2="${cx + 3}" y2="${cy}" stroke="${crossStroke}" stroke-width="0.9"/>`;
  out += `<line x1="${cx}" y1="${cy - 3}" x2="${cx}" y2="${cy + 3}" stroke="${crossStroke}" stroke-width="0.9"/>`;
  return { markup: out, pxPerRing };
}

let _groupingClipSeq = 0;

export const GROUPING_CIRCLE_STYLES = {
  p50: {
    key: "p50",
    label: "P50",
    stroke: "#10b981",
    fill: "rgba(16,185,129,0.16)",
    dash: "",
    strokeWidth: 2.0
  },
  p90: {
    key: "p90",
    label: "P90",
    stroke: "#f97316",
    fill: "rgba(249,115,22,0.06)",
    dash: "5 3.5",
    strokeWidth: 1.8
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

  const clipId = options.clipId || `tp-grp-clip-${++_groupingClipSeq}`;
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
      labels += `<rect x="${(lx - 14).toFixed(1)}" y="${(ly - 8).toFixed(1)}" width="28" height="15" rx="4.5" fill="#0f172a" fill-opacity="0.88" stroke="${style.stroke}" stroke-width="1"${pointerNone}/>`;
      labels += `<text x="${lx.toFixed(1)}" y="${(ly + 3.2).toFixed(1)}" text-anchor="middle" font-size="9.5" font-weight="700" fill="#ffffff"${pointerNone}>${style.label}</text>`;
    });
  }

  return `<defs><clipPath id="${clipId}"><circle cx="${cx}" cy="${cy}" r="${(outerPx + 6).toFixed(1)}"/></clipPath></defs><g clip-path="url(#${clipId})">${circles}</g>${labels}`;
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
  const groupingKeys = Array.isArray(options.groupingKeys) ? options.groupingKeys : ["p50", "p90"];
  const showGroupingLabels = options.groupingLabels !== undefined ? Boolean(options.groupingLabels) : size >= 200;
  const pinRadius = options.pinRadius || (size <= 80 ? 2.4 : 4.2);

  const vb = 260;
  const cx = 130;
  const cy = 130;
  const outerPx = 116;
  const faceType = pat ? pat.face_type : "USAA_SINGLE";
  const maxR = isNfaaFace(faceType) ? 5.0 : (zoomed ? 6.0 : 10.0);

  const { markup: ringsMarkup, pxPerRing } = buildTargetRingsMarkup(cx, cy, outerPx, maxR, faceType);
  const st = pat ? computeTargetStats(pat) : computeTargetStats([]);

  let body = ringsMarkup;

  if (showClock) {
    for (const c of [12, 3, 6, 9]) {
      const ang = clockToAngleRad(c);
      body += `<line x1="${cx}" y1="${cy}" x2="${(cx + outerPx * Math.cos(ang)).toFixed(1)}" y2="${(cy + outerPx * Math.sin(ang)).toFixed(1)}" stroke="rgba(15,23,42,0.22)" stroke-dasharray="3 3" stroke-width="0.9"/>`;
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

  // Soft heatmap layer
  if (showHeat) {
    for (const p of st.pts) {
      body += `<circle cx="${(cx + p.rx * pxPerRing).toFixed(1)}" cy="${(cy + p.ry * pxPerRing).toFixed(1)}" r="${(0.75 * pxPerRing).toFixed(1)}" fill="rgba(16,185,129,0.16)"/>`;
    }
  }

  // Concentric P50/P90 grouping circles & Group Center crosshair
  if (showCenter && st.count > 0) {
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
      body += `<line x1="${(mx - 7).toFixed(1)}" y1="${my.toFixed(1)}" x2="${(mx + 7).toFixed(1)}" y2="${my.toFixed(1)}" stroke="#059669" stroke-width="2.2"/>`;
      body += `<line x1="${mx.toFixed(1)}" y1="${(my - 7).toFixed(1)}" x2="${mx.toFixed(1)}" y2="${(my + 7).toFixed(1)}" stroke="#059669" stroke-width="2.2"/>`;
    } else {
      body += `<circle cx="${mx.toFixed(1)}" cy="${my.toFixed(1)}" r="5" fill="#10b981" stroke="#ffffff" stroke-width="1.5"/>`;
    }
  }

  // Arrow pins
  if (showPins) {
    for (const p of st.pts) {
      const px = cx + p.rx * pxPerRing;
      const py = cy + p.ry * pxPerRing;
      body += `<circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="${pinRadius}" fill="#0f172a" stroke="#ffffff" stroke-width="${size <= 80 ? 0.8 : 1.3}"/>`;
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

