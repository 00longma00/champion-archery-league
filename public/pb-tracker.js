// Pure condition-bounded Personal Best (PB) engine shared by firebase-adapter.js,
// scoring.html, and unit tests. Zero Firebase or DOM dependencies.
//
// Design rules:
//  - Practice, League, and Competition are strictly separated.
//  - PBs are bounded to exact session conditions (scoring type, rounds×ends×arrows,
//    distance, target face, and bow discipline) — never bundled across different
//    arrow counts or end structures (e.g. 10×3 vs 5×6 vs 2×10×3).
//  - Specific equipment/loadout is recorded as metadata on each PB rather than
//    splitting the PB bucket.
//  - Debut completed sessions establish the archer's baseline (shown on their
//    Archer PB Card), while `isNewPb: true` triggers only when beating a prior
//    completed session in that exact condition.

import { archerDirectory } from "./archer-names.js";
import {
  normalizeSessionCategory,
  isTestLeagueEventName,
  scoreTotals,
  computeArrowStats
} from "./scoring-data.js";

const KNOWN_DISCIPLINES = new Set(["BAREBOW", "OLYMPIC_RECURVE", "TRADITIONAL", "COMPOUND"]);

export function normalizePbCategory(evOrCategory, fallback = "League") {
  if (typeof evOrCategory === "string") {
    const raw = evOrCategory.trim().toLowerCase();
    if (raw === "league") return "League";
    if (raw === "competition" || raw === "comp" || raw === "tournament") return "Competition";
    if (raw === "practice") return "Practice";
    return fallback;
  }
  if (evOrCategory && typeof evOrCategory === "object" && evOrCategory.session_category) {
    return normalizeSessionCategory(evOrCategory);
  }
  return fallback;
}

export function normalizePbScoringType(raw) {
  const s = String(raw || "USAA_10").trim().toUpperCase();
  if (s.startsWith("NFAA")) return "NFAA_BLUEFACE";
  return s || "USAA_10";
}

export function normalizePbDistance(raw) {
  const clean = String(raw ?? "").trim().replace(/\s+/g, "");
  return clean ? clean.toLowerCase() : "18m";
}

export function displayPbDistance(raw) {
  const clean = String(raw ?? "").trim();
  return clean || "18m";
}

function isStandardMultiColorFace(lower) {
  if (!lower) return true;
  if (/(5[-\s]?spot|blue\s?face|nfaa|60\s?cm|80\s?cm|122\s?cm)/.test(lower)) {
    return false;
  }
  return /(multi[-\s]?colou?r|full[-\s]?size|full\s+face|single[-\s]?spot|3[-\s]?spot|vegas|^40\s?cm(\s+face)?$)/.test(lower);
}

export function normalizePbTargetFace(raw) {
  const clean = String(raw ?? "").trim().replace(/\s+/g, " ");
  const lower = clean.toLowerCase();
  if (isStandardMultiColorFace(lower)) return "multi-color face";
  return lower;
}

export function displayPbTargetFace(raw) {
  const clean = String(raw ?? "").trim().replace(/\s+/g, " ");
  if (isStandardMultiColorFace(clean.toLowerCase())) return "Multi-color face";
  return clean;
}

export function normalizePbBowDiscipline(raw) {
  const s = String(raw || "BAREBOW").trim().toUpperCase().replace(/[\s-]+/g, "_");
  if (KNOWN_DISCIPLINES.has(s)) return s;
  if (s.includes("OLYMPIC") || s === "RECURVE") return "OLYMPIC_RECURVE";
  if (s.includes("TRAD")) return "TRADITIONAL";
  if (s.includes("COMP")) return "COMPOUND";
  return "BAREBOW";
}

export function isValidPbArrowCount(expectedArrows) {
  const n = Number(expectedArrows) || 0;
  return n >= 30 && n % 30 === 0;
}

export function buildSessionLayout({ rounds = 1, endsPerRound = 10, arrowsPerEnd = 3 } = {}) {
  const r = Math.max(1, Number(rounds) || 1);
  const e = Math.max(1, Number(endsPerRound) || 10);
  const a = Math.max(1, Number(arrowsPerEnd) || 3);
  return `${r * e * a} Arr`;
}

export function maxPossibleForFormat({ scoringType = "USAA_10", rounds = 1, endsPerRound = 10, arrowsPerEnd = 3 } = {}) {
  const r = Math.max(1, Number(rounds) || 1);
  const e = Math.max(1, Number(endsPerRound) || 10);
  const a = Math.max(1, Number(arrowsPerEnd) || 3);
  const maxArrow = normalizePbScoringType(scoringType).startsWith("NFAA") ? 5 : 10;
  return r * e * a * maxArrow;
}

export function buildPbCondition(ev = {}, participant = {}, defaultCategory = "League") {
  const category = normalizePbCategory(ev.session_category ? ev : defaultCategory, defaultCategory);
  const scoringType = normalizePbScoringType(ev.scoring_type);
  const rounds = Math.max(1, Number(ev.rounds) || 1);
  const endsPerRound = Math.max(1, Number(ev.ends_per_round) || 10);
  const arrowsPerEnd = Math.max(1, Number(ev.arrows_per_end) || 3);
  const distanceNorm = normalizePbDistance(ev.distance);
  const distanceLabel = displayPbDistance(ev.distance);
  const targetFaceNorm = normalizePbTargetFace(ev.target_face);
  const targetFaceLabel = displayPbTargetFace(ev.target_face);
  const bowDiscipline = normalizePbBowDiscipline(participant.bow_category || ev.bow_category);
  const expectedEnds = rounds * endsPerRound;
  const expectedArrows = expectedEnds * arrowsPerEnd;
  const sessionLayout = `${expectedArrows} Arr`;
  const maxPossible = maxPossibleForFormat({ scoringType, rounds, endsPerRound, arrowsPerEnd });

  const key = [
    category.toLowerCase(),
    scoringType,
    distanceNorm,
    targetFaceNorm,
    bowDiscipline
  ].join("|");

  return {
    key,
    category,
    scoringType,
    scoringLabel: scoringType.startsWith("NFAA") ? "NFAA Blueface" : "USAA 10-Ring",
    rounds,
    endsPerRound,
    arrowsPerEnd,
    sessionLayout,
    expectedEnds,
    expectedArrows,
    maxPossible,
    distance: distanceLabel,
    distanceNorm,
    targetFace: targetFaceLabel,
    targetFaceNorm,
    bowDiscipline
  };
}

// Exact cross-multiplied comparison of score/arrows so 30-arrow and 60-arrow
// sessions compare fairly by per-arrow average without floating-point drift.
export function isHigherPbRate(scoreA, arrowsA, scoreB, arrowsB) {
  const aArr = Number(arrowsA) || 0;
  const bArr = Number(arrowsB) || 0;
  if (aArr <= 0 || bArr <= 0) return false;
  return (Number(scoreA) || 0) * bArr > (Number(scoreB) || 0) * aArr;
}

export function formatPbConditionShort(cond) {
  if (!cond) return "";
  return `${cond.category} · ${cond.distance} · ${cond.sessionLayout}`;
}

export function formatPbConditionFull(cond) {
  if (!cond) return "";
  return `${cond.category} · ${cond.scoringLabel} ${cond.sessionLayout} · ${cond.distance} · ${cond.targetFace}`;
}

// Chronological comparator (oldest first) so PB progression walks forward in time.
function compareChronological(a, b) {
  const dc = String(a.date || "").localeCompare(String(b.date || ""));
  if (dc !== 0) return dc;
  const cc = String(a.createdAt || "").localeCompare(String(b.createdAt || ""));
  if (cc !== 0) return cc;
  return String(a.eventId || "").localeCompare(String(b.eventId || ""));
}

// Build a normalized PB entry from an event, participant, and their ends.
export function buildPbEntry({
  event,
  participant,
  ends = [],
  defaultCategory = "League",
  rosterBadges = null,
  equipment = null
} = {}) {
  if (!event || !participant) return null;
  const category = normalizePbCategory(event.session_category ? event : defaultCategory, defaultCategory);
  if (category === "League" && isTestLeagueEventName(event.name)) return null;

  const archerName = archerDirectory.display(participant.name);
  const archerKey = archerDirectory.key(archerName);
  if (!archerKey) return null;

  const condition = buildPbCondition(event, participant, defaultCategory);
  // Only count standard 30-arrow increment sessions (30, 60, 90, ...); filter out odd sessions.
  if (!isValidPbArrowCount(condition.expectedArrows)) return null;

  const t = scoreTotals(ends, condition.arrowsPerEnd);
  const arrowStats = computeArrowStats(ends, condition.scoringType);
  const isComplete = t.arrows >= condition.expectedArrows && t.completedEnds >= condition.expectedEnds;

  const avatarId = (rosterBadges && rosterBadges.get(archerKey)) || participant.avatar_id || null;

  return {
    eventId: String(event.id || ""),
    rawLeagueId: event.raw_league_id ? String(event.raw_league_id) : null,
    isPrivateSource: Boolean(event.is_private_source),
    participantId: String(participant.id || ""),
    eventName: String(event.name || "Scoring Session"),
    date: String(event.date || ""),
    createdAt: String(event.created_at || ""),
    archerKey,
    archerName,
    avatarId,
    condition,
    score: t.score,
    maxPossible: condition.maxPossible,
    arrowsShot: t.arrows,
    endsCompleted: t.completedEnds,
    isComplete,
    avgPerArrow: t.arrows > 0 ? Number((t.score / t.arrows).toFixed(2)) : 0,
    xCount: t.xs,
    tenCount: t.tens,
    pureTenCount: arrowStats.pureTens,
    nineCount: arrowStats.nines,
    stdDev: arrowStats.stdDev,
    setupId: participant.setup_id || null,
    equipment: equipment || null
  };
}

// Compute condition-bounded PB history and per-archer PB cards from a list of entries.
export function computePbRecords(entries = [], { recentDays = 14, nowMs = Date.now() } = {}) {
  const valid = (Array.isArray(entries) ? entries : []).filter(e => e && e.archerKey && e.condition && e.isComplete);

  // Deduplicate by (eventId, archerKey) keeping the entry with more arrows / higher score
  // (also handles league:<id> vs raw <id> if both appear).
  const dedupMap = new Map();
  for (const e of valid) {
    const canonEvent = e.rawLeagueId || e.eventId;
    const dk = `${canonEvent}__${e.archerKey}__${e.condition.key}`;
    const prev = dedupMap.get(dk);
    if (!prev || e.arrowsShot > prev.arrowsShot || (e.arrowsShot === prev.arrowsShot && e.score > prev.score)) {
      dedupMap.set(dk, e);
    }
  }

  const ordered = Array.from(dedupMap.values()).sort(compareChronological);

  // Track running best per (archerKey, conditionKey)
  const bestByBucket = new Map(); // `${archerKey}||${conditionKey}` -> best record
  const bySessionKey = {};        // `${eventId}__${archerKey}` -> pb result
  const byEventNewPbCount = {};   // eventId -> count of new PBs in that event
  const archerMeta = new Map();   // archerKey -> latest display metadata

  const recentCutoffMs = nowMs - recentDays * 24 * 60 * 60 * 1000;

  for (const e of ordered) {
    archerMeta.set(e.archerKey, {
      archerKey: e.archerKey,
      name: e.archerName,
      avatarId: e.avatarId || (archerMeta.get(e.archerKey)?.avatarId || null),
      bowDiscipline: e.condition.bowDiscipline
    });

    const bucketKey = `${e.archerKey}||${e.condition.key}`;
    const prevBest = bestByBucket.get(bucketKey) || null;

    let isBaseline = false;
    let isNewPb = false;
    let prevPb = null;
    let prevPbArrows = null;
    let prevPbMaxPossible = null;
    let prevPbAvg = null;
    let prevPbDate = null;
    let delta = null;

    if (!prevBest) {
      isBaseline = true;
    } else if (isHigherPbRate(e.score, e.arrowsShot, prevBest.score, prevBest.arrowsShot)) {
      isNewPb = true;
      prevPb = prevBest.score;
      prevPbArrows = prevBest.arrowsShot;
      prevPbMaxPossible = prevBest.maxPossible;
      prevPbAvg = prevBest.avgPerArrow;
      prevPbDate = prevBest.date;
      delta = prevBest.arrowsShot === e.arrowsShot ? (e.score - prevBest.score) : null;
    }

    const record = {
      eventId: e.eventId,
      rawLeagueId: e.rawLeagueId,
      isPrivateSource: Boolean(e.isPrivateSource),
      participantId: e.participantId,
      eventName: e.eventName,
      date: e.date,
      archerKey: e.archerKey,
      archerName: e.archerName,
      avatarId: e.avatarId,
      score: e.score,
      arrowsShot: e.arrowsShot,
      maxPossible: e.maxPossible,
      avgPerArrow: e.avgPerArrow,
      xCount: e.xCount,
      tenCount: e.tenCount,
      pureTenCount: e.pureTenCount,
      nineCount: e.nineCount,
      stdDev: e.stdDev,
      condition: e.condition,
      conditionKey: e.condition.key,
      conditionShort: formatPbConditionShort(e.condition),
      conditionFull: formatPbConditionFull(e.condition),
      setupId: e.setupId,
      equipment: e.equipment,
      isBaseline,
      isNewPb,
      isAllTimeBest: false,
      prevPb,
      prevPbArrows,
      prevPbMaxPossible,
      prevPbAvg,
      prevPbDate,
      delta,
      currentBestScore: prevBest ? (isNewPb ? e.score : prevBest.score) : e.score
    };

    if (isBaseline || isNewPb) {
      if (prevBest) prevBest.isAllTimeBest = false;
      record.isAllTimeBest = true;
      bestByBucket.set(bucketKey, record);
    }

    const sessionKeys = [`${e.eventId}__${e.archerKey}`];
    if (e.rawLeagueId) {
      sessionKeys.push(`${e.rawLeagueId}__${e.archerKey}`);
      sessionKeys.push(`league:${e.rawLeagueId}__${e.archerKey}`);
    }
    sessionKeys.forEach(sk => { bySessionKey[sk] = record; });

    if (isNewPb) {
      byEventNewPbCount[e.eventId] = (byEventNewPbCount[e.eventId] || 0) + 1;
      if (e.rawLeagueId) {
        byEventNewPbCount[e.rawLeagueId] = (byEventNewPbCount[e.rawLeagueId] || 0) + 1;
        byEventNewPbCount[`league:${e.rawLeagueId}`] = (byEventNewPbCount[`league:${e.rawLeagueId}`] || 0) + 1;
      }
    }
  }

  // Group all-time bests per archer to build the scrollable Archer PB Cards.
  // Default front-of-card order: League PBs first, then Competition, then Practice.
  const categoryRank = { League: 0, Competition: 1, Practice: 2 };
  const pbsByArcher = new Map();
  for (const rec of bestByBucket.values()) {
    if (!pbsByArcher.has(rec.archerKey)) pbsByArcher.set(rec.archerKey, []);
    pbsByArcher.get(rec.archerKey).push(rec);
  }

  const archerCards = [];
  for (const [archerKey, pbs] of pbsByArcher.entries()) {
    pbs.sort((a, b) => {
      const ca = categoryRank[a.condition?.category] ?? 3;
      const cb = categoryRank[b.condition?.category] ?? 3;
      if (ca !== cb) return ca - cb;
      return String(b.date || "").localeCompare(String(a.date || ""))
        || (b.avgPerArrow - a.avgPerArrow)
        || a.conditionKey.localeCompare(b.conditionKey);
    });
    const meta = archerMeta.get(archerKey) || { archerKey, name: pbs[0].archerName, avatarId: pbs[0].avatarId, bowDiscipline: pbs[0].condition.bowDiscipline };
    const latestPbDate = pbs[0]?.date || "";
    const hasRecentNewPb = pbs.some(p => {
      if (!p.isNewPb || !p.date) return false;
      const ms = Date.parse(`${p.date}T12:00:00Z`);
      return Number.isFinite(ms) && ms >= recentCutoffMs;
    });
    const bestAvg = pbs.reduce((m, p) => Math.max(m, Number(p.avgPerArrow) || 0), 0);
    const bestScore = pbs[0]?.score || 0;

    archerCards.push({
      archerKey,
      name: meta.name,
      avatarId: meta.avatarId,
      bowDiscipline: pbs[0]?.condition?.bowDiscipline || meta.bowDiscipline || "BAREBOW",
      latestPbDate,
      bestScore,
      bestAvg,
      pbCount: pbs.length,
      hasRecentNewPb,
      pbs
    });
  }

  // Sort cards: recent new PBs first, then highest avg/arrow, then alphabetical
  archerCards.sort((a, b) =>
    (Number(b.hasRecentNewPb) - Number(a.hasRecentNewPb))
    || (b.bestAvg - a.bestAvg)
    || a.name.localeCompare(b.name)
  );
  archerCards.forEach((card, idx) => {
    card.cardNo = `#${String(idx + 1).padStart(2, "0")}`;
  });

  // Also expose current best map keyed by `${archerKey}||${conditionKey}` for live evaluation
  const bestByBucketObj = {};
  for (const [k, v] of bestByBucket.entries()) {
    bestByBucketObj[k] = v;
  }

  return {
    bySessionKey,
    byEventNewPbCount,
    bestByBucket: bestByBucketObj,
    archerCards
  };
}

// Overlay the currently open live event's scores onto a cached PB index so an
// archer who just finished their last end immediately gets their holographic PB
// highlight without waiting for a full Firestore re-fetch.
export function resolveLiveParticipantPb(pbIndex, event, participant, { defaultCategory = "League", equipment = null } = {}) {
  if (!pbIndex || !event || !participant) return null;
  const archerKey = archerDirectory.key(participant.name);
  if (!archerKey) return null;

  const sessionKey = `${event.id}__${archerKey}`;
  const rawSessionKey = event.raw_league_id ? `${event.raw_league_id}__${archerKey}` : null;
  const cached = pbIndex.bySessionKey?.[sessionKey] || (rawSessionKey ? pbIndex.bySessionKey?.[rawSessionKey] : null) || null;

  const condition = buildPbCondition(event, participant, defaultCategory);
  if (!isValidPbArrowCount(condition.expectedArrows)) return null;
  const arrowsShot = Number(participant.arrows_shot) || 0;
  const endsCompleted = Number(participant.ends_completed) || 0;
  const score = Number(participant.running_total) || 0;
  const avgPerArrow = arrowsShot > 0 ? Number((score / arrowsShot).toFixed(2)) : 0;
  const isComplete = arrowsShot >= condition.expectedArrows && endsCompleted >= condition.expectedEnds;

  // If the cached record matches this exact score & completion, return it directly.
  if (cached && isComplete && cached.score === score && cached.conditionKey === condition.key) {
    return equipment && !cached.equipment ? { ...cached, equipment } : cached;
  }

  if (!isComplete) {
    // Not yet finished: still expose prior PB reference if one exists for this condition
    const bucketKey = `${archerKey}||${condition.key}`;
    const existingBest = pbIndex.bestByBucket?.[bucketKey] || null;
    if (!existingBest || existingBest.eventId === event.id) return null;
    return {
      isNewPb: false,
      isBaseline: false,
      isAllTimeBest: false,
      score,
      arrowsShot,
      avgPerArrow,
      prevPb: existingBest.score,
      prevPbArrows: existingBest.arrowsShot,
      prevPbMaxPossible: existingBest.maxPossible,
      prevPbAvg: existingBest.avgPerArrow,
      currentBestScore: existingBest.score,
      delta: null,
      condition,
      conditionKey: condition.key,
      conditionShort: formatPbConditionShort(condition),
      conditionFull: formatPbConditionFull(condition),
      equipment: equipment || null
    };
  }

  // Completed live right now and either new or score changed since index was cached:
  const bucketKey = `${archerKey}||${condition.key}`;
  const existingBest = pbIndex.bestByBucket?.[bucketKey] || null;

  let priorBestScore = null;
  let priorBestArrows = null;
  let priorBestMaxPossible = null;
  let priorBestAvg = null;
  let priorBestDate = null;
  if (cached && cached.conditionKey === condition.key) {
    priorBestScore = cached.prevPb;
    priorBestArrows = cached.prevPbArrows || condition.expectedArrows;
    priorBestMaxPossible = cached.prevPbMaxPossible || condition.maxPossible;
    priorBestAvg = cached.prevPbAvg ?? null;
    priorBestDate = cached.prevPbDate || null;
  } else if (existingBest && existingBest.eventId !== event.id && existingBest.rawLeagueId !== event.raw_league_id) {
    priorBestScore = existingBest.score;
    priorBestArrows = existingBest.arrowsShot || existingBest.condition?.expectedArrows || condition.expectedArrows;
    priorBestMaxPossible = existingBest.maxPossible;
    priorBestAvg = existingBest.avgPerArrow;
    priorBestDate = existingBest.date || null;
  }

  const isNewPb = priorBestScore !== null && isHigherPbRate(score, arrowsShot, priorBestScore, priorBestArrows);
  const isBaseline = priorBestScore === null;

  return {
    eventId: String(event.id || ""),
    participantId: String(participant.id || ""),
    eventName: String(event.name || "Scoring Session"),
    date: String(event.date || ""),
    archerKey,
    archerName: archerDirectory.display(participant.name),
    score,
    arrowsShot,
    avgPerArrow,
    maxPossible: condition.maxPossible,
    condition,
    conditionKey: condition.key,
    conditionShort: formatPbConditionShort(condition),
    conditionFull: formatPbConditionFull(condition),
    equipment: equipment || null,
    isBaseline,
    isNewPb,
    isAllTimeBest: isBaseline || isNewPb,
    prevPb: priorBestScore,
    prevPbArrows: priorBestArrows,
    prevPbMaxPossible: priorBestMaxPossible,
    prevPbAvg: priorBestAvg,
    prevPbDate: priorBestDate,
    delta: isNewPb && priorBestArrows === arrowsShot ? (score - priorBestScore) : null,
    currentBestScore: priorBestScore !== null ? (isNewPb ? score : priorBestScore) : score
  };
}
