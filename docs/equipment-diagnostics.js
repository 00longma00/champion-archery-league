// Pure client-side logic for Equipment Presets, Equipment Comparison,
// and Score-Only Per-Arrow-ID Diagnostics.
// Zero Firebase or DOM dependencies — shared by scoring.html, firebase-adapter.js, and unit tests.
import { archerDirectory } from "./archer-names.js";
import { parseArrows, normalizeSessionCategory } from "./scoring-data.js";
import { computeTargetStats, deserializeTargetPattern } from "./target-pattern.js";

export const DEFAULT_ARROW_IDS = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11", "12"];

const VALUE_MAP_USAA = { X: 10, "10": 10, "9": 9, "8": 8, "7": 7, "6": 6, "5": 5, "4": 4, "3": 3, "2": 2, "1": 1, M: 0 };
const VALUE_MAP_NFAA = { X: 5, "5": 5, "4": 4, "3": 3, "2": 2, "1": 1, M: 0 };
const SORT_RANK_USAA = { X: 11, "10": 10, "9": 9, "8": 8, "7": 7, "6": 6, "5": 5, "4": 4, "3": 3, "2": 2, "1": 1, M: 0 };
const SORT_RANK_NFAA = { X: 6, "5": 5, "4": 4, "3": 3, "2": 2, "1": 1, M: 0 };

export const COMPARE_PALETTE = ["#0284c7", "#d97706", "#db2777", "#7c3aed", "#059669", "#ea580c"];

export const LOADOUT_TEMPLATES = {
  barebow_indoor: {
    label: "Barebow 18m Indoor",
    name: "Indoor Primary · Barebow 18m",
    riser: '25" Barebow Riser',
    draw_weight_otf: "34 lb",
    weights_desc: "8 oz bottom weight",
    arrows: "Easton X23 2314 · 120gr",
    arrow_count: 12,
    rest_plunger: "Wrap-around rest + Beiter",
    string: '16-strand 8125G (68")',
    notes: '18m crawl: 18mm · BH 8.75"'
  },
  barebow_outdoor: {
    label: "Barebow 50m Outdoor",
    name: "Outdoor 50m · Thin Carbon",
    riser: '25" Barebow Riser',
    draw_weight_otf: "36 lb",
    weights_desc: "6 oz bottom + 2 oz mid",
    arrows: "Carbon 500 spine · 100gr",
    arrow_count: 12,
    rest_plunger: "Wrap-around rest + Beiter",
    string: '16-strand 8125G (68")',
    notes: "50m crawl: 3mm under nock"
  },
  olympic: {
    label: "Olympic Recurve",
    name: "Olympic Recurve 18m",
    riser: '25" ILF Riser',
    draw_weight_otf: "32 lb",
    weights_desc: '30" long rod + 12" v-bar',
    arrows: "X10 / ACE Indoor",
    arrow_count: 12,
    rest_plunger: "Shibuya Ultima + DX",
    string: '16-strand 8125G (68")',
    notes: "Clicker + sight mark recorded"
  }
};

export const MAX_CUSTOM_DETAILS_LENGTH = 4000;

function cleanStr(val, maxLen = 140) {
  return String(val ?? "").trim().slice(0, maxLen);
}

function cleanMultilineStr(val, maxLen = MAX_CUSTOM_DETAILS_LENGTH) {
  const normalized = String(val ?? "").replace(/\r\n?/g, "\n");
  if (!normalized.trim()) return "";
  return normalized.replace(/^\n+|\s+$/g, "").slice(0, maxLen);
}

export function isNfaaScoring(scoringType = "USAA_10") {
  return String(scoringType || "").toUpperCase().startsWith("NFAA");
}

export function arrowScoreValue(token, scoringType = "USAA_10") {
  const clean = String(token ?? "").trim().toUpperCase();
  const map = isNfaaScoring(scoringType) ? VALUE_MAP_NFAA : VALUE_MAP_USAA;
  return map[clean] ?? 0;
}

export function arrowSortRank(token, scoringType = "USAA_10") {
  const clean = String(token ?? "").trim().toUpperCase();
  const map = isNfaaScoring(scoringType) ? SORT_RANK_NFAA : SORT_RANK_USAA;
  return map[clean] ?? 0;
}

export function normalizeSessionMode(raw) {
  const s = String(raw || "").trim().toLowerCase();
  return s === "per_arrow" ? "per_arrow" : "standard";
}

// ---------------------------------------------------------------------------
// Gear normalization (stored on private_hubs/{hubId} — no firestore.rules changes)
// ---------------------------------------------------------------------------

export function normalizeArrowIds(rawIds) {
  const src = Array.isArray(rawIds) ? rawIds : DEFAULT_ARROW_IDS;
  const seen = new Set();
  const out = [];
  for (const id of src) {
    const s = cleanStr(id, 12);
    if (!s || seen.has(s)) continue;
    seen.add(s);
    out.push(s);
    if (out.length >= 24) break;
  }
  return out.length > 0 ? out : [...DEFAULT_ARROW_IDS];
}

export function normalizeSetupProfile(raw, fallbackOwner = "") {
  if (!raw || typeof raw !== "object") return null;
  const name = cleanStr(raw.name, 80);
  if (!name) return null;
  const ownerDisplay = archerDirectory.display(raw.owner_name || raw.owner || fallbackOwner) || cleanStr(fallbackOwner, 60);
  const ownerKey = archerDirectory.key(raw.owner_key || ownerDisplay);
  const setupId = cleanStr(raw.setup_id || raw.id, 64) || `setup_${Date.now().toString(36)}`;
  return {
    setup_id: setupId,
    owner_key: ownerKey,
    owner_name: ownerDisplay,
    name,
    riser: cleanStr(raw.riser, 80),
    draw_weight_otf: cleanStr(raw.draw_weight_otf, 40),
    weights_desc: cleanStr(raw.weights_desc, 100),
    string: cleanStr(raw.string, 80),
    rest_plunger: cleanStr(raw.rest_plunger, 100),
    arrows: cleanStr(raw.arrows, 100),
    arrow_ids: normalizeArrowIds(raw.arrow_ids),
    notes: cleanStr(raw.notes, 200),
    custom_details: cleanMultilineStr(raw.custom_details, MAX_CUSTOM_DETAILS_LENGTH),
    is_default: Boolean(raw.is_default),
    archived: Boolean(raw.archived),
    created_at: cleanStr(raw.created_at, 40) || new Date().toISOString(),
    updated_at: cleanStr(raw.updated_at, 40) || new Date().toISOString()
  };
}

export function normalizeArrowSet(raw, fallbackOwner = "") {
  if (!raw || typeof raw !== "object") return null;
  const name = cleanStr(raw.name, 80);
  if (!name) return null;
  const ownerDisplay = archerDirectory.display(raw.owner_name || raw.owner || fallbackOwner) || cleanStr(fallbackOwner, 60);
  const ownerKey = archerDirectory.key(raw.owner_key || ownerDisplay);
  const setId = cleanStr(raw.arrow_set_id || raw.id, 64) || `aset_${Date.now().toString(36)}`;
  return {
    arrow_set_id: setId,
    owner_key: ownerKey,
    owner_name: ownerDisplay,
    name,
    arrow_ids: normalizeArrowIds(raw.arrow_ids),
    archived: Boolean(raw.archived),
    created_at: cleanStr(raw.created_at, 40) || new Date().toISOString(),
    updated_at: cleanStr(raw.updated_at, 40) || new Date().toISOString()
  };
}

export function normalizeHubGear(hubData = {}) {
  const rawSetups = Array.isArray(hubData && hubData.setup_profiles) ? hubData.setup_profiles : [];
  const rawSets = Array.isArray(hubData && hubData.arrow_sets) ? hubData.arrow_sets : [];
  return {
    setup_profiles: rawSetups.map(s => normalizeSetupProfile(s)).filter(Boolean),
    arrow_sets: rawSets.map(a => normalizeArrowSet(a)).filter(Boolean)
  };
}

export function getArcherSetupProfiles(gear, archerName, { includeArchived = false } = {}) {
  const key = archerDirectory.key(archerName);
  const list = (gear && Array.isArray(gear.setup_profiles)) ? gear.setup_profiles : [];
  return list.filter(s => {
    if (!includeArchived && s.archived) return false;
    if (!key) return true;
    return !s.owner_key || archerDirectory.key(s.owner_key) === key;
  });
}

export function getDefaultSetupForArcher(gear, archerName) {
  const list = getArcherSetupProfiles(gear, archerName, { includeArchived: false });
  return list.find(s => s.is_default) || list[0] || null;
}

export function getArcherArrowSets(gear, archerName, { includeArchived = false } = {}) {
  const key = archerDirectory.key(archerName);
  const list = (gear && Array.isArray(gear.arrow_sets)) ? gear.arrow_sets : [];
  return list.filter(a => {
    if (!includeArchived && a.archived) return false;
    if (!key) return true;
    return !a.owner_key || archerDirectory.key(a.owner_key) === key;
  });
}

export function getLoadoutColor(gear, archerName, setupId) {
  if (!setupId) return "#94a3b8";
  const list = getArcherSetupProfiles(gear, archerName, { includeArchived: true });
  const idx = list.findIndex(s => s.setup_id === setupId);
  return COMPARE_PALETTE[Math.max(0, idx) % COMPARE_PALETTE.length];
}

// Resolves the numbered shaft list (#1..#N) and label for Per-Arrow ID scoring
// directly from the archer's equipped Loadout (falling back to any legacy arrow_set_id
// or the archer's Default Loadout, then #1..#12).
export function getLoadoutArrowConfig(gear, archerName, setupId = null, legacyArrowSetId = null) {
  const allSetups = (gear && Array.isArray(gear.setup_profiles)) ? gear.setup_profiles : [];
  if (setupId) {
    const found = allSetups.find(s => s.setup_id === setupId);
    if (found) {
      const ids = normalizeArrowIds(found.arrow_ids);
      return {
        setup_id: found.setup_id,
        arrow_set_id: null,
        name: found.arrows ? `${found.name} · ${found.arrows}` : found.name,
        arrow_ids: ids
      };
    }
  }
  if (legacyArrowSetId) {
    const allSets = (gear && Array.isArray(gear.arrow_sets)) ? gear.arrow_sets : [];
    const legacy = allSets.find(a => a.arrow_set_id === legacyArrowSetId);
    if (legacy) {
      return {
        setup_id: null,
        arrow_set_id: legacy.arrow_set_id,
        name: legacy.name,
        arrow_ids: normalizeArrowIds(legacy.arrow_ids)
      };
    }
  }
  const def = getDefaultSetupForArcher(gear, archerName);
  if (def) {
    return {
      setup_id: def.setup_id,
      arrow_set_id: null,
      name: def.arrows ? `${def.name} · ${def.arrows}` : def.name,
      arrow_ids: normalizeArrowIds(def.arrow_ids)
    };
  }
  const legacySets = getArcherArrowSets(gear, archerName);
  if (legacySets.length > 0) {
    return {
      setup_id: null,
      arrow_set_id: legacySets[0].arrow_set_id,
      name: legacySets[0].name,
      arrow_ids: normalizeArrowIds(legacySets[0].arrow_ids)
    };
  }
  return {
    setup_id: null,
    arrow_set_id: null,
    name: "Default (#1–#12)",
    arrow_ids: [...DEFAULT_ARROW_IDS]
  };
}

// Identifies recent/open synced League entries missing a setup_id so a signed-in
// Private Hub can automatically stamp each linked archer's Default Loadout
// without rewriting older historical league nights.
export function findUnstampedRecentLeagueTargets(events = [], gear = {}, { maxAgeDays = 7, now = new Date() } = {}) {
  const ref = now instanceof Date ? now : new Date(now);
  const cutoff = new Date(ref.getFullYear(), ref.getMonth(), ref.getDate() - Math.max(0, Number(maxAgeDays) || 7));
  const cutoffYmd = `${cutoff.getFullYear()}-${String(cutoff.getMonth() + 1).padStart(2, "0")}-${String(cutoff.getDate()).padStart(2, "0")}`;
  const out = [];

  (Array.isArray(events) ? events : []).forEach(ev => {
    if (!ev || !ev.is_league_synced) return;
    const evDate = String(ev.date || "").slice(0, 10);
    const isRecent = !ev.is_locked || (Boolean(evDate) && evDate >= cutoffYmd);
    if (!isRecent) return;

    const people = Array.isArray(ev.participant_summaries) && ev.participant_summaries.length > 0
      ? ev.participant_summaries
      : (Array.isArray(ev.participants) ? ev.participants : []);

    people.forEach(p => {
      if (!p || p.setup_id) return;
      const def = getDefaultSetupForArcher(gear, p.name);
      if (!def) return;
      out.push({
        eventId: ev.id,
        participantId: p.id || null,
        archerName: p.name,
        setupId: def.setup_id
      });
    });
  });

  return out;
}

// ---------------------------------------------------------------------------
// Per-Arrow End Entries (pairs Hi->Lo sorted arrows with optional arrow_id)
// ---------------------------------------------------------------------------

export function normalizeArrowEntries(entries, scoringType = "USAA_10") {
  if (!Array.isArray(entries) || entries.length === 0) return [];
  return entries
    .map(e => {
      if (!e || typeof e !== "object") return null;
      const score = cleanStr(e.score, 6).toUpperCase();
      if (!score) return null;
      const arrowId = e.arrow_id !== undefined && e.arrow_id !== null && String(e.arrow_id).trim() !== ""
        ? cleanStr(e.arrow_id, 12)
        : null;
      return { score, arrow_id: arrowId };
    })
    .filter(Boolean)
    .sort((a, b) => arrowSortRank(b.score, scoringType) - arrowSortRank(a.score, scoringType));
}

// ---------------------------------------------------------------------------
// Equipment Comparison Analytics
// ---------------------------------------------------------------------------

const COMPARE_SPEC_FIELDS = [
  ["riser", "Riser"],
  ["draw_weight_otf", "Draw Weight"],
  ["weights_desc", "Weights"],
  ["arrows", "Arrows"],
  ["rest_plunger", "Rest / Plunger"],
  ["string", "String"]
];

export function computeSetupFieldDiffs(selectedSetups = []) {
  const list = Array.isArray(selectedSetups) ? selectedSetups.filter(Boolean) : [];
  if (list.length < 2) return { diffs: [], same: [] };
  const diffs = [];
  const same = [];
  for (const [field, label] of COMPARE_SPEC_FIELDS) {
    const rawVals = list.map(s => cleanStr(s[field], 100) || "—");
    const uniqueNonEmpty = new Set(rawVals.map(v => v.toLowerCase()));
    if (uniqueNonEmpty.size > 1) {
      diffs.push({ field, label, values: rawVals });
    } else if (rawVals[0] !== "—") {
      same.push(label);
    }
  }
  return { diffs, same };
}

export function buildEquipmentComparison(sessions = [], selectedSetups = [], {
  categoryFilter = "ALL",
  cutoffDate = "",
  scoringType = "USAA_10"
} = {}) {
  const setupList = Array.isArray(selectedSetups) ? selectedSetups.filter(Boolean) : [];
  const selectedIds = new Set(setupList.map(s => s.setup_id));
  const colorBySetupId = new Map();
  setupList.forEach((s, idx) => {
    colorBySetupId.set(s.setup_id, COMPARE_PALETTE[idx % COMPARE_PALETTE.length]);
  });

  const isNfaa = isNfaaScoring(scoringType);
  const maxPerArrow = isNfaa ? 5 : 10;
  const goldFloor = isNfaa ? 5 : 9;
  const lowCeiling = isNfaa ? 3 : 7;

  const filteredSessions = (Array.isArray(sessions) ? sessions : []).filter(sess => {
    if (!sess || !sess.setup_id || !selectedIds.has(sess.setup_id)) return false;
    if (categoryFilter !== "ALL" && normalizeSessionCategory(sess) !== categoryFilter) return false;
    if (cutoffDate && String(sess.date || "").slice(0, 10) < cutoffDate) return false;
    if (scoringType && sess.scoring_type && isNfaaScoring(sess.scoring_type) !== isNfaa) return false;
    return true;
  }).sort((a, b) => String(a.date || "").localeCompare(String(b.date || "")) || String(a.event_id || "").localeCompare(String(b.event_id || "")));

  const rows = setupList.map(setup => {
    const matched = filteredSessions.filter(s => s.setup_id === setup.setup_id);
    const vals = [];
    let xs = 0, tens = 0, golds = 0, lows = 0;
    const p50s = [], p90s = [];

    matched.forEach(sess => {
      const ends = Array.isArray(sess.ends) ? sess.ends : [];
      ends.forEach(e => {
        const arrows = parseArrows(e);
        arrows.forEach(tok => {
          const clean = String(tok || "").toUpperCase();
          const v = arrowScoreValue(clean, sess.scoring_type || scoringType);
          vals.push(v);
          if (clean === "X") xs++;
          if (v === maxPerArrow) tens++;
          if (v >= goldFloor) golds++;
          if (v <= lowCeiling) lows++;
        });
      });
      if (sess.target_pattern) {
        const pat = deserializeTargetPattern(sess.target_pattern);
        const st = pat ? computeTargetStats(pat) : null;
        if (st && st.count >= 2 && st.percentiles) {
          p50s.push(st.percentiles.p50);
          p90s.push(st.percentiles.p90);
        }
      }
    });

    const n = vals.length;
    const totalScore = vals.reduce((a, b) => a + b, 0);
    const avg = n > 0 ? totalScore / n : 0;
    const sd = n > 1
      ? Math.sqrt(vals.reduce((acc, v) => acc + Math.pow(v - avg, 2), 0) / n)
      : null;

    return {
      setup,
      color: colorBySetupId.get(setup.setup_id),
      sessionCount: matched.length,
      arrows: n,
      avg: Number(avg.toFixed(2)),
      norm300: Number((avg * 30).toFixed(1)),
      sd: sd !== null ? Number(sd.toFixed(2)) : null,
      goldPct: n > 0 ? Number(((golds / n) * 100).toFixed(1)) : 0,
      tenPct: n > 0 ? Number(((tens / n) * 100).toFixed(1)) : 0,
      lowPct: n > 0 ? Number(((lows / n) * 100).toFixed(1)) : 0,
      avgP50: p50s.length > 0 ? Number((p50s.reduce((a, b) => a + b, 0) / p50s.length).toFixed(2)) : null,
      avgP90: p90s.length > 0 ? Number((p90s.reduce((a, b) => a + b, 0) / p90s.length).toFixed(2)) : null,
      lowSample: n > 0 && n < 90
    };
  });

  const setupNameById = new Map(setupList.map(s => [s.setup_id, s.name]));
  const timelinePoints = filteredSessions
    .filter(s => (Number(s.arrows_shot) || 0) > 0)
    .map(s => ({
      event_id: s.event_id,
      date: String(s.date || ""),
      event_name: s.event_name || "Session",
      category: normalizeSessionCategory(s),
      setup_id: s.setup_id,
      setup_name: setupNameById.get(s.setup_id) || "Preset",
      color: colorBySetupId.get(s.setup_id) || COMPARE_PALETTE[0],
      total_score: Number(s.total_score) || 0,
      arrows_shot: Number(s.arrows_shot) || 0,
      avg_per_arrow: Number(s.avg_per_arrow) || 0,
      arrow_std_dev: Number(s.arrow_std_dev) || 0
    }));

  const fieldDiffs = computeSetupFieldDiffs(setupList);

  return {
    rows,
    timelinePoints,
    fieldDiffs,
    scoringType
  };
}

// ---------------------------------------------------------------------------
// Per-Arrow Score Diagnostic Report (Score-Only, Session-Relative Delta)
// ---------------------------------------------------------------------------

export function buildPerArrowReport(sessions = [], target = null, {
  minShots = 8,
  windowMode = "ALL",
  referenceDate = null
} = {}) {
  const safeMin = Math.max(1, Math.min(50, Number(minShots) || 8));
  const arrowIds = target ? normalizeArrowIds(target.arrow_ids) : [...DEFAULT_ARROW_IDS];
  const targetSetupId = target && target.setup_id ? target.setup_id : null;
  const targetSetId = !targetSetupId && target && target.arrow_set_id ? target.arrow_set_id : null;

  let matchingSessions = (Array.isArray(sessions) ? sessions : []).filter(sess => {
    if (!sess || !Array.isArray(sess.ends)) return false;
    const hasTagged = sess.ends.some(e => Array.isArray(e.arrow_entries) && e.arrow_entries.some(x => x && x.arrow_id));
    if (!hasTagged) return false;
    if (targetSetupId && sess.setup_id !== targetSetupId) return false;
    if (targetSetId && sess.arrow_set_id && sess.arrow_set_id !== targetSetId) return false;
    return true;
  }).sort((a, b) => String(a.date || "").localeCompare(String(b.date || "")));

  if (windowMode === "30" || windowMode === "60" || windowMode === "90") {
    const days = Number(windowMode);
    const ref = referenceDate ? new Date(referenceDate) : new Date();
    const cutoff = new Date(ref.getFullYear(), ref.getMonth(), ref.getDate() - days);
    const cutoffStr = `${cutoff.getFullYear()}-${String(cutoff.getMonth() + 1).padStart(2, "0")}-${String(cutoff.getDate()).padStart(2, "0")}`;
    matchingSessions = matchingSessions.filter(s => String(s.date || "").slice(0, 10) >= cutoffStr);
  } else if (windowMode === "LAST3") {
    matchingSessions = matchingSessions.slice(-3);
  } else if (windowMode === "LAST5") {
    matchingSessions = matchingSessions.slice(-5);
  }

  const byArrow = new Map();
  arrowIds.forEach(aid => byArrow.set(aid, []));

  let totalTaggedShots = 0;
  matchingSessions.forEach(sess => {
    const scoringType = sess.scoring_type || "USAA_10";
    const isNfaa = isNfaaScoring(scoringType);
    const goldFloor = isNfaa ? 5 : 9;
    const lowCeiling = isNfaa ? 3 : 7;

    // Session average across all tagged arrows in that session (or full session avg)
    const sessTaggedVals = [];
    sess.ends.forEach(e => {
      (Array.isArray(e.arrow_entries) ? e.arrow_entries : []).forEach(ent => {
        if (ent && ent.arrow_id && ent.score) {
          sessTaggedVals.push(arrowScoreValue(ent.score, scoringType));
        }
      });
    });
    const sessAvg = sessTaggedVals.length > 0
      ? sessTaggedVals.reduce((a, b) => a + b, 0) / sessTaggedVals.length
      : (Number(sess.avg_per_arrow) || 0);

    sess.ends.forEach(e => {
      (Array.isArray(e.arrow_entries) ? e.arrow_entries : []).forEach(ent => {
        if (!ent || !ent.arrow_id || !ent.score) return;
        const aid = cleanStr(ent.arrow_id, 12);
        if (!byArrow.has(aid)) byArrow.set(aid, []);
        const tok = cleanStr(ent.score, 6).toUpperCase();
        const val = arrowScoreValue(tok, scoringType);
        byArrow.get(aid).push({
          score: tok,
          val,
          delta: val - sessAvg,
          isGold: val >= goldFloor,
          isLow: val <= lowCeiling,
          date: String(sess.date || ""),
          sessionName: sess.event_name || "Session"
        });
        totalTaggedShots++;
      });
    });
  });

  const rows = Array.from(byArrow.entries()).map(([aid, shots]) => {
    const n = shots.length;
    const avg = n > 0 ? shots.reduce((s, x) => s + x.val, 0) / n : 0;
    const meanDelta = n > 0 ? shots.reduce((s, x) => s + x.delta, 0) / n : 0;
    const sd = n > 1
      ? Math.sqrt(shots.reduce((acc, x) => acc + Math.pow(x.val - avg, 2), 0) / n)
      : null;
    const golds = shots.filter(x => x.isGold).length;
    const lows = shots.filter(x => x.isLow).length;
    const dist = { X: 0, "10": 0, "9": 0, "8": 0, low: 0 };
    shots.forEach(x => {
      if (x.score === "X") dist.X++;
      else if (x.score === "10" || x.score === "5") dist["10"]++;
      else if (x.score === "9" || x.score === "4") dist["9"]++;
      else if (x.score === "8") dist["8"]++;
      else dist.low++;
    });

    return {
      arrow_id: aid,
      shots: n,
      avg: Number(avg.toFixed(2)),
      meanDelta: Number(meanDelta.toFixed(2)),
      sd: sd !== null ? Number(sd.toFixed(2)) : null,
      goldPct: n > 0 ? Number(((golds / n) * 100).toFixed(0)) : 0,
      lowPct: n > 0 ? Number(((lows / n) * 100).toFixed(0)) : 0,
      dist,
      tier: "Need Data"
    };
  });

  const qualified = rows
    .filter(r => r.shots >= safeMin)
    .sort((a, b) => (b.meanDelta - a.meanDelta) || (b.avg - a.avg));

  const compCutoff = Math.max(6, Math.ceil(qualified.length * 0.55));
  qualified.forEach((r, idx) => {
    if (r.meanDelta <= -0.45 || r.lowPct >= 22) {
      r.tier = "Inspect";
    } else if (idx < compCutoff && r.meanDelta >= 0) {
      r.tier = "Competition";
    } else {
      r.tier = "Practice";
    }
  });

  const orderedRows = [
    ...qualified,
    ...rows.filter(r => r.shots < safeMin).sort((a, b) => b.shots - a.shots || Number(a.arrow_id) - Number(b.arrow_id))
  ];

  const byIdRows = [...rows].sort((a, b) => {
    const na = Number(a.arrow_id), nb = Number(b.arrow_id);
    if (Number.isFinite(na) && Number.isFinite(nb)) return na - nb;
    return String(a.arrow_id).localeCompare(String(b.arrow_id));
  });

  return {
    sessionCount: matchingSessions.length,
    totalTaggedShots,
    minShots: safeMin,
    rows: orderedRows,
    byIdRows,
    counts: {
      competition: rows.filter(r => r.tier === "Competition").length,
      practice: rows.filter(r => r.tier === "Practice").length,
      inspect: rows.filter(r => r.tier === "Inspect").length,
      needData: rows.filter(r => r.tier === "Need Data").length
    }
  };
}

// ---------------------------------------------------------------------------
// Pure SVG Builders (Equipment Trend & Per-Arrow Diverging Bars)
// ---------------------------------------------------------------------------

export function buildEquipmentTrendSvg(timelinePoints = []) {
  const W = 720, H = 210, padL = 44, padR = 22, padT = 18, padB = 34;
  if (!Array.isArray(timelinePoints) || timelinePoints.length === 0) {
    return `<svg viewBox="0 0 ${W} ${H}" class="w-full h-auto select-none block" role="img" aria-label="Equipment score trend"><text x="${W / 2}" y="${H / 2}" text-anchor="middle" font-size="12" fill="#64748b">Tag sessions with Equipment Presets to see the timeline comparison.</text></svg>`;
  }

  const plotW = W - padL - padR;
  const plotH = H - padT - padB;
  const avgs = timelinePoints.map(p => p.avg_per_arrow);
  const minY = Math.max(0, Math.floor((Math.min(...avgs) - 0.35) * 2) / 2);
  const maxY = Math.min(10, Math.ceil((Math.max(...avgs) + 0.35) * 2) / 2);
  const spanY = Math.max(0.5, maxY - minY);

  const xOf = i => timelinePoints.length === 1 ? padL + plotW / 2 : padL + (i / (timelinePoints.length - 1)) * plotW;
  const yOf = v => padT + plotH - ((v - minY) / spanY) * plotH;

  let body = "";
  for (let i = 0; i <= 4; i++) {
    const val = minY + (spanY * i) / 4;
    const y = yOf(val);
    body += `<line x1="${padL}" y1="${y.toFixed(1)}" x2="${W - padR}" y2="${y.toFixed(1)}" stroke="#cbd5e1" stroke-dasharray="3 3" stroke-width="0.9"/>`;
    body += `<text x="${padL - 7}" y="${(y + 4).toFixed(1)}" text-anchor="end" font-size="11" fill="#64748b">${val.toFixed(1)}</text>`;
  }

  if (timelinePoints.length > 1) {
    const pathD = timelinePoints.map((p, i) => `${i === 0 ? "M" : "L"} ${xOf(i).toFixed(1)} ${yOf(p.avg_per_arrow).toFixed(1)}`).join(" ");
    body += `<path d="${pathD}" fill="none" stroke="#94a3b8" stroke-width="1.8"/>`;
  }

  for (let i = 1; i < timelinePoints.length; i++) {
    if (timelinePoints[i].setup_id !== timelinePoints[i - 1].setup_id) {
      const midX = (xOf(i - 1) + xOf(i)) / 2;
      body += `<line x1="${midX.toFixed(1)}" y1="${padT}" x2="${midX.toFixed(1)}" y2="${H - padB}" stroke="#d97706" stroke-dasharray="4 3" stroke-width="1.2" stroke-opacity="0.7"/>`;
    }
  }

  const labelStep = timelinePoints.length > 12 ? Math.ceil(timelinePoints.length / 8) : 1;
  timelinePoints.forEach((p, i) => {
    const cx = xOf(i);
    const cy = yOf(p.avg_per_arrow);
    body += `<circle data-eq-pt="${i}" class="eq-trend-dot cursor-pointer" cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="6.5" fill="${p.color}" stroke="#ffffff" stroke-width="2"/>`;
    if (i === 0 || i === timelinePoints.length - 1 || i % labelStep === 0) {
      body += `<text x="${cx.toFixed(1)}" y="${H - 12}" text-anchor="middle" font-size="10.5" fill="#64748b">${String(p.date || "").slice(5)}</text>`;
    }
  });

  return `<svg viewBox="0 0 ${W} ${H}" class="w-full min-w-[420px] h-auto select-none block" role="img" aria-label="Score trend colored by equipment preset">${body}</svg>`;
}

export function buildPerArrowDivergingSvg(byIdRows = [], minShots = 8) {
  const rows = Array.isArray(byIdRows) ? byIdRows : [];
  const rowH = 24;
  const topPad = 10;
  const H = Math.max(120, topPad * 2 + rows.length * rowH);
  const W = 310;
  const labelW = 34;
  const chartW = 205;
  const zeroX = labelW + chartW / 2;
  const maxAbs = Math.max(1.0, ...rows.map(r => Math.abs(Number(r.meanDelta) || 0)));

  let body = `<line x1="${zeroX}" y1="${topPad - 4}" x2="${zeroX}" y2="${topPad + rows.length * rowH}" stroke="#cbd5e1" stroke-width="1.4"/>`;
  rows.forEach((r, idx) => {
    const y = topPad + idx * rowH;
    const col = r.tier === "Competition" ? "#059669"
      : r.tier === "Inspect" ? "#e11d48"
      : r.tier === "Practice" ? "#d97706"
      : "#94a3b8";
    body += `<text x="4" y="${y + 15}" font-size="11" font-weight="700" fill="#334155">#${r.arrow_id}</text>`;
    if (r.shots >= minShots) {
      const pxLen = (Math.abs(r.meanDelta) / maxAbs) * (chartW / 2 - 10);
      const bx = r.meanDelta >= 0 ? zeroX : zeroX - pxLen;
      body += `<rect x="${bx.toFixed(1)}" y="${y + 4}" width="${Math.max(3, pxLen).toFixed(1)}" height="14" rx="4" fill="${col}" fill-opacity="0.88"/>`;
      body += `<text x="${(zeroX + chartW / 2 + 6).toFixed(1)}" y="${y + 15}" font-size="11" font-weight="700" fill="#0f172a">${r.meanDelta >= 0 ? "+" : ""}${r.meanDelta.toFixed(2)}</text>`;
    } else {
      body += `<text x="${zeroX + 6}" y="${y + 15}" font-size="10.5" fill="#64748b">${r.shots}/${minShots} shots</text>`;
    }
  });

  return `<svg viewBox="0 0 ${W} ${H}" class="w-full h-auto select-none block" role="img" aria-label="Per-arrow delta vs session average">${body}</svg>`;
}
