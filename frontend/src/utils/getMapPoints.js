// src/utils/getMapPoints.js
import { placeCoords } from "../data/placesCoords";

// Normalizo strings porque el match exacto me fallaba por tildes, guiones y cosas varias
export function normalizePlace(str = "") {
  return String(str)
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[’'`´]/g, "")
    .replace(/[()\[\]{}]/g, " ")
    .replace(/[–—\-]/g, " ")
    .replace(/[.:,;!?/\\]/g, " ")
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

// saco variantes básicas porque muchos sitios vienen como "X (Y)"
function getVariants(place = "") {
  const raw = String(place).trim();
  if (!raw) return [];

  const out = new Set([raw]);

  if (raw.includes("(")) out.add(raw.split("(")[0].trim());

  const inside = raw.match(/\(([^)]+)\)/)?.[1]?.trim();
  if (inside) out.add(inside);

  out.add(raw.replace(/-/g, " ").trim());
  if (inside) out.add(inside.replace(/-/g, " ").trim());

  return Array.from(out).map((v) => v.replace(/\s+/g, " ").trim());
}

const STOPWORDS = new Set([
  "costa", "playa", "playas", "mar", "bahia", "bahias", "acantilados", "cala", "calas",
  "mirador", "miradores", "pueblo", "pueblos", "ciudad", "ciudades",
  "naturaleza", "paisaje", "paisajes", "ruta", "rutas", "sendero", "senderos",
  "valle", "valles", "rio", "rios", "lago", "lagos", "bosque", "bosques",
  "onsen", "templo", "templos", "santuario", "santuarios",
  "zona", "entorno", "tramo", "tramos", "paradas", "local", "locales",
  "y", "de", "del", "la", "el", "los", "las", "en", "por", "para", "con", "sin", "un", "una",
]);

function getAnchors(norm) {
  return norm
    .split(" ")
    .filter((t) => t.length >= 4)
    .filter((t) => !STOPWORDS.has(t));
}

// no es fuzzy fino, pero evita falsos positivos que me estaban rompiendo el mapa
function score(qAnchors, kAnchors) {
  let common = 0;
  for (const t of qAnchors) if (kAnchors.includes(t)) common++;

  if (common < 2) return -Infinity;

  return Math.round((common / qAnchors.length) * 1000) + common * 50;
}

function isSegments(input) {
  return Array.isArray(input) && typeof input[0]?.segmentId === "string";
}

function normalizeInput(input) {
  if (isSegments(input)) {
    return input.map((s) => ({
      moduleId: s.moduleId ?? "UNKNOWN",
      segmentId: s.segmentId ?? null,
      title: s.title ?? "",
      highlights: Array.isArray(s.highlights) ? s.highlights : [],
    }));
  }

  return (Array.isArray(input) ? input : []).map((m) => ({
    moduleId: m?.id ?? "UNKNOWN",
    segmentId: null,
    title: m?.title ?? "",
    highlights: Array.isArray(m?.highlights) ? m.highlights : [],
  }));
}

export function getMapPoints(input = [], { debug = true } = {}) {
  const stream = normalizeInput(input);
  const keys = Object.keys(placeCoords || {});

  const normMap = new Map();
  for (const k of keys) {
    const n = normalizePlace(k);
    if (!normMap.has(n)) normMap.set(n, k);
  }

  const keyData = keys.map((k) => {
    const norm = normalizePlace(k);
    return { key: k, anchors: getAnchors(norm) };
  });

  const MIN_SCORE = 900;

  if (debug) {
    let total = 0;
    for (const s of stream) total += s.highlights.length;
    console.log("[map] modules:", stream.length, "highlights:", total);
  }

  const points = [];
  const missing = [];

  function resolve(place) {
    const variants = getVariants(place);
    const norms = variants.map(normalizePlace).filter(Boolean);

    for (const q of norms) {
      if (normMap.has(q)) return { key: normMap.get(q), score: 2000 };
    }

    let bestKey = null;
    let bestScore = -Infinity;

    for (const q of norms) {
      const qAnchors = getAnchors(q);
      if (qAnchors.length < 2) continue;

      for (const k of keyData) {
        const s = score(qAnchors, k.anchors);
        if (s > bestScore) {
          bestScore = s;
          bestKey = k.key;
        }
      }
    }

    if (!bestKey || bestScore < MIN_SCORE) return null;
    return { key: bestKey, score: bestScore };
  }

  for (const item of stream) {
    for (const h of item.highlights) {
      const placeRaw = h?.place ?? "";
      const found = resolve(placeRaw);

      if (!found) {
        missing.push({ module: item.moduleId, segment: item.segmentId, place: placeRaw });
        continue;
      }

      const coords = placeCoords[found.key];
      if (!coords) {
        missing.push({ module: item.moduleId, segment: item.segmentId, place: placeRaw });
        continue;
      }

      if (debug) {
        console.log(
          `[map] ${placeRaw} -> ${found.key} (${found.score})`
        );
      }

      points.push({
        id: h?._pid || `${item.moduleId}__${found.key}`,
        moduleId: item.moduleId,
        segmentId: item.segmentId,
        place: found.key,
        label: placeRaw,
        focus: h?.focus ?? "",
        title: placeRaw || found.key,
        sub: item.title,
        lat: coords.lat,
        lng: coords.lng,
      });
    }
  }

  if (missing.length) {
    console.warn("[map] missing coords:", missing);
  }

  const seen = new Set();
  return points.filter((p) => {
    if (seen.has(p.id)) return false;
    seen.add(p.id);
    return true;
  });
}