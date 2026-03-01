// src/recommend.js
import { compatibilityGraph } from "./data/compatibilityGraph.js";
import { modules } from "./data/modules.js";
import { descriptions } from "./data/descriptions.js";

// Lo añadí porque en pruebas con perfiles tranquilos
// seguían saliendo rutas de senderismo.
const ENABLE_MOOD_GATE = true;

const CHILL_TAGS = new Set(["relax", "onsen", "cultura", "historia", "samurai", "ciudades"]);
const ACTIVE_TAGS = new Set(["senderismo", "montana"]);
const ACTIVE_MODULE_TAGS = new Set(["senderismo", "montana"]);

const TAG_MATCH_BONUS = 1;
const TAG_ZERO_MATCH_PENALTY = 2;

// ---------- helpers simples ----------

function profileHasTag(profile, tag) {
  return (profile.interests ?? []).includes(tag);
}

function profileLikesAny(profile, tagSet) {
  for (const t of profile.interests ?? []) {
    if (tagSet.has(t)) return true;
  }
  return false;
}

function moduleHasAny(m, tagSet) {
  for (const t of m.tags ?? []) {
    if (tagSet.has(t)) return true;
  }
  return false;
}

function breaksMood(profile, m) {
  if (!ENABLE_MOOD_GATE) return false;

  const wantsChill = profileLikesAny(profile, CHILL_TAGS);
  const wantsActive = profileLikesAny(profile, ACTIVE_TAGS);

  if (wantsChill && !wantsActive) {
    if (moduleHasAny(m, ACTIVE_MODULE_TAGS)) return true;
  }
  return false;
}

function countMatchingTags(profile, m) {
  const wanted = new Set(profile.interests ?? []);
  let count = 0;
  for (const t of m.tags ?? []) if (wanted.has(t)) count++;
  return count;
}

function tagScore(profile, m) {
  const n = countMatchingTags(profile, m);
  if (n === 0) return -TAG_ZERO_MATCH_PENALTY;
  return n * TAG_MATCH_BONUS;
}

function fitsProfile(m, profile) {
  if (m.audienceFit && typeof m.audienceFit === "object") {
    const fit = m.audienceFit?.[profile.travelType] ?? 0;
    if (fit <= 0) return false;
  }
  return true;
}

function baseScore(m, profile) {
  let score = 0;

  const interests = new Set(profile.interests ?? []);
  for (const t of m.tags ?? []) if (interests.has(t)) score++;

  score += m.ruralScore ?? 0;

  const fit = m.audienceFit?.[profile.travelType] ?? 1;
  score += fit * 2;

  // Si no sumo aquí, la región preferida a veces ni aparece
  if (profile.preferredRegion && m.region === profile.preferredRegion) score += 8;

  return score;
}

const daysOf = (m) => m.duration ?? 0;

// ---------- costes de conexión ----------

// Con más de 2 saltos empezaban a salir rutas raras
const MAX_HOPS = 2;
const costCache = new Map();

function getConnectionCost(graph, from, to, maxHops = MAX_HOPS) {
  if (!from || !to) return Infinity;
  if (from === to) return 0;

  const key = `${from}->${to}`;
  if (costCache.has(key)) return costCache.get(key);

  let best = Infinity;

  function dfs(node, hops, cost, visited) {
    if (hops > maxHops) return;
    if (cost >= best) return;

    if (node === to) {
      best = cost;
      return;
    }

    for (const edge of graph[node] ?? []) {
      const next = edge?.to;
      const w = edge?.w ?? 0;
      if (!next || visited.has(next)) continue;

      visited.add(next);
      dfs(next, hops + 1, cost + w, visited);
      visited.delete(next);
    }
  }

  dfs(from, 0, 0, new Set([from]));
  costCache.set(key, best);
  return best;
}

function connectionCost(prev, next) {
  return getConnectionCost(
    compatibilityGraph,
    prev?.endHub,
    next?.startHub
  );
}

// ---------- control de región / prefectura ----------

function initRegion(first, profile) {
  return {
    current: first.region ?? null,
    closed: new Set(),
    preferred: profile.preferredRegion ?? null,
  };
}

function regionOk(m, regionState) {
  const r = m.region ?? null;
  if (!r) return true;
  return !regionState.closed.has(r);
}

function moveRegion(m, regionState) {
  const r = m.region ?? null;
  if (!r) return;

  if (regionState.current === null) {
    regionState.current = r;
    return;
  }

  if (r !== regionState.current) {
    regionState.closed.add(regionState.current);
    regionState.current = r;
  }
}

function initPref(first) {
  return {
    active: new Set(first.prefectures ?? []),
    closed: new Set(),
  };
}

function overlaps(setA, arr) {
  for (const x of arr) if (setA.has(x)) return true;
  return false;
}

function prefOk(m, prefState) {
  const prefs = m.prefectures ?? [];
  if (prefs.length === 0) return true;
  return !overlaps(prefState.closed, prefs);
}

function movePref(m, prefState) {
  const prefs = m.prefectures ?? [];
  if (prefs.length === 0) return;

  if (overlaps(prefState.active, prefs)) {
    for (const p of prefs) prefState.active.add(p);
  } else {
    for (const p of prefState.active) prefState.closed.add(p);
    prefState.active = new Set(prefs);
  }
}

// ---------- elegir siguiente módulo ----------

function scoreWithLogistics(profile, last, m, penalty, bonus0, bonus1) {
  const c = connectionCost(last, m);
  if (c === Infinity) return -1e9;

  const bonus = c === 0 ? bonus0 : c === 1 ? bonus1 : 0;
  return (m._baseScore ?? 0) + tagScore(profile, m) + bonus - c * penalty;
}

function chooseNext(profile, last, options, penalty, bonus0, bonus1) {
  let best = null;
  let bestScore = -Infinity;

  for (const m of options) {
    const s = scoreWithLogistics(profile, last, m, penalty, bonus0, bonus1);

    if (s > bestScore) {
      bestScore = s;
      best = m;
    } else if (s === bestScore && best) {
      const c1 = connectionCost(last, m);
      const c2 = connectionCost(last, best);
      if (c1 < c2) best = m;
    }
  }

  return best;
}

// ---------- API ----------

export function recommendRoute(profile) {
  const targetDays = profile.tripDays;

  // Sin esto, peregrinación se iba fuera de Shikoku
  const forcedRegion = profileHasTag(profile, "peregrinacion") ? "Shikoku" : null;
  const allowRepeatAlways = Boolean(forcedRegion);

  const allModules = modules
    .filter((m) => fitsProfile(m, profile))
    .filter((m) => (forcedRegion ? m.region === forcedRegion : true))
    .filter((m) => !breaksMood(profile, m))
    .map((m) => ({
      ...m,
      _baseScore: baseScore(m, profile),
    }))
    .sort((a, b) => b._baseScore - a._baseScore);

  if (allModules.length === 0) {
    return {
      requestedDays: targetDays,
      totalDays: 0,
      deviationDays: -targetDays,
      totalConnectionCost: 0,
      route: [],
    };
  }

  const startCandidates = forcedRegion
    ? [allModules[0]]
    : allModules.slice(0, 6);

  function buildRoute(start) {
    const routeTmp = [start];
    const usedIds = new Set([start.id]);
    let totalDays = daysOf(start);

    const regionState = initRegion(start, profile);
    const prefState = initPref(start);

    const usedStarts = new Set([start.startHub]);
    const usedEnds = new Set([start.endHub]);

    const penalty = 7;
    const bonus0 = 8;
    const bonus1 = 4;

    const minDays = Math.max(0, targetDays - 2);
    const softMax = targetDays + 2;
    const hardMax = targetDays + 5;

    function buildOptions({ sameRegion, allowRepeat }) {
      const last = routeTmp[routeTmp.length - 1];
      const out = [];

      for (const m of allModules) {
        if (usedIds.has(m.id)) continue;
        if (sameRegion && regionState.current && m.region !== regionState.current) continue;

        if (!allowRepeat && !allowRepeatAlways) {
          if (usedStarts.has(m.startHub)) continue;
          if (usedEnds.has(m.endHub)) continue;
        }

        if (totalDays + daysOf(m) > hardMax) continue;
        if (!regionOk(m, regionState)) continue;
        if (!prefOk(m, prefState)) continue;
        if (connectionCost(last, m) === Infinity) continue;

        out.push(m);
      }
      return out;
    }

    while (totalDays < hardMax) {
      const last = routeTmp[routeTmp.length - 1];

      let options = buildOptions({ sameRegion: true, allowRepeat: false });
      let next = chooseNext(profile, last, options, penalty, bonus0, bonus1);

      if (!next) {
        options = buildOptions({ sameRegion: false, allowRepeat: false });
        next = chooseNext(profile, last, options, penalty, bonus0, bonus1);
      }

      if (!next && totalDays < minDays) {
        options = buildOptions({ sameRegion: false, allowRepeat: true });
        next = chooseNext(profile, last, options, penalty, bonus0, bonus1);
      }

      if (!next) break;

      routeTmp.push(next);
      usedIds.add(next.id);
      totalDays += daysOf(next);

      usedStarts.add(next.startHub);
      usedEnds.add(next.endHub);

      movePref(next, prefState);
      moveRegion(next, regionState);

      if (totalDays >= minDays && totalDays > softMax) break;
    }

    if (totalDays < minDays || totalDays > hardMax) return null;

    let day = 1;
    let totalConnCost = 0;

    const route = routeTmp.map((m, i) => {
      let cost = 0;

      if (i > 0) {
        const c = connectionCost(routeTmp[i - 1], m);
        if (c < Infinity) {
          cost = c;
          totalConnCost += c;
        }
      }

      const fromDay = day;
      const toDay = day + daysOf(m) - 1;
      day = toDay + 1;

      const desc = descriptions?.[m.id] ?? null;

      return {
        moduleId: m.id,
        fromDay,
        toDay,
        duration: daysOf(m),
        title: desc?.title ?? m.id,
        summary: desc?.summary ?? null,
        start: m.startHub,
        end: m.endHub,
        connectedFromPrev: i === 0 || cost >= 0,
        transferCostFromPrev: cost,
      };
    });

    return {
      requestedDays: targetDays,
      totalDays,
      deviationDays: totalDays - targetDays,
      totalConnectionCost: totalConnCost,
      route,
    };
  }

  for (const start of startCandidates) {
    const result = buildRoute(start);
    if (result) return result;
  }

  return {
    requestedDays: targetDays,
    totalDays: 0,
    deviationDays: -targetDays,
    totalConnectionCost: 0,
    route: [],
    explanation: [
      "Probé varios puntos de inicio y con las restricciones actuales no encajó ninguno.",
    ],
  };
}