import { useEffect, useMemo, useState } from "react";

const API_BASE = "http://localhost:3000";

const TRAVEL_TYPES = [
  { value: "solo", label: "Solo" },
  { value: "pareja", label: "Pareja" },
  { value: "amigos", label: "Amigos" },
  { value: "familia", label: "Familia" },
];

const REGIONS = [
  { value: "", label: "Sin preferencia" },
  { value: "Hokkaido", label: "Hokkaido" },
  { value: "Tohoku", label: "Tohoku" },
  { value: "Kanto", label: "Kanto" },
  { value: "Chubu", label: "Chubu" },
  { value: "Kansai", label: "Kansai" },
  { value: "Chugoku", label: "Chugoku" },
  { value: "Shikoku", label: "Shikoku" },
  { value: "Kyushu", label: "Kyushu" },
];

function clampInt(n, min, max) {
  const x = Number.parseInt(String(n), 10);
  if (Number.isNaN(x)) return min;
  return Math.max(min, Math.min(max, x));
}

export default function RecommenderForm({ onResult, onError }) {
  const [loadingTags, setLoadingTags] = useState(true);
  const [tags, setTags] = useState([]);
  const [tagsError, setTagsError] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState("");

  const [tripDays, setTripDays] = useState(12);
  const [travelType, setTravelType] = useState("solo");
  const [preferredRegion, setPreferredRegion] = useState("");
  const [selectedTags, setSelectedTags] = useState([]);

  const isPeregrinacionSelected = useMemo(
    () => selectedTags.includes("peregrinacion"),
    [selectedTags]
  );

  useEffect(() => {
    let alive = true;

    async function loadTags() {
      try {
        setLoadingTags(true);
        setTagsError("");
        const res = await fetch(`${API_BASE}/tags`);
        if (!res.ok) throw new Error(`Error cargando tags (${res.status})`);
        const data = await res.json();
        const incoming = Array.isArray(data?.tags) ? data.tags : [];
        if (alive) setTags(incoming);
      } catch (e) {
        if (alive) setTagsError(e?.message || "Error cargando tags");
      } finally {
        if (alive) setLoadingTags(false);
      }
    }

    loadTags();
    return () => {
      alive = false;
    };
  }, []);

  function emitError(msg) {
    setFormError(msg);
    if (typeof onError === "function") onError(msg);
  }

  function toggleTag(tag) {
    setFormError("");

    setSelectedTags((prev) => {
      const has = prev.includes(tag);

      if (has) return prev.filter((t) => t !== tag);

      // Si se marca "peregrinacion": debe ser unico + no se puede marcar nada mas
      if (tag === "peregrinacion") return ["peregrinacion"];      
      if (prev.includes("peregrinacion")) {
        emitError("Si eliges 'peregrinacion', debe ser el único interés.");
        return prev;
      }

      // max 3 tags por ruta
      if (prev.length >= 3) {
        emitError("Máximo 3 intereses.");
        return prev;
      }

      return [...prev, tag];
    });
  }

  function validateBeforeSubmit() {
    const days = clampInt(tripDays, 1, 15);
    if (days < 1 || days > 15) return "Los días deben estar entre 1 y 15.";

    if (!travelType) return "Selecciona el tipo de viaje.";

    if (selectedTags.length > 3) return "Máximo 3 intereses.";

    if (selectedTags.includes("peregrinacion") && selectedTags.length !== 1) {
      return "Si eliges 'peregrinacion', debe ser el único interés.";
    }

    return "";
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setFormError("");
   
    const days = clampInt(tripDays, 1, 15);
    setTripDays(days);

    const err = validateBeforeSubmit();
    if (err) return emitError(err);

    const payload = {
      tripDays: days,
      travelType,
      preferredRegion: preferredRegion || undefined,
      interests: selectedTags,
    };

    try {
      setSubmitting(true);
      const res = await fetch(`${API_BASE}/recommend`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        const msg = data?.error || `Error generando recomendación (${res.status})`;
        emitError(msg);
        return;
      }

      if (typeof onResult === "function") onResult(data);
    } catch (e2) {
      emitError(e2?.message || "Error de red llamando al backend");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="card">
      <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", gap: 12 }}>
        <div>
          <div style={{ fontWeight: 700, marginBottom: 6 }}>Genera tu ruta</div>
          <div className="muted" style={{ lineHeight: 1.5 }}>
            Selecciona días, tipo y hasta 3 intereses. Si eliges <b>peregrinacion</b>, debe ser único.
          </div>
        </div>
        <div className="muted" style={{ fontSize: 12 }}>
          API: {API_BASE}
        </div>
      </div>

      <form onSubmit={handleSubmit} style={{ marginTop: 16, display: "grid", gap: 14 }}>
        
        <div style={{ display: "grid", gap: 6 }}>
          <label style={{ fontWeight: 600 }}>Días del viaje (1–15)</label>
          <div style={{ display: "flex", gap: 10, alignItems: "center", flexWrap: "wrap" }}>
            <input
              type="range"
              min={1}
              max={15}
              value={clampInt(tripDays, 1, 15)}
              onChange={(e) => setTripDays(clampInt(e.target.value, 1, 15))}
              style={{ flex: "1 1 260px" }}
            />
            <input
              type="number"
              min={1}
              max={15}
              value={tripDays}
              onChange={(e) => setTripDays(clampInt(e.target.value, 1, 15))}
              style={{
                width: 90,
                padding: "10px 12px",
                border: "1px solid var(--border)",
                borderRadius: 12,
                background: "var(--card)",
                color: "var(--text)",
              }}
            />
          </div>
        </div>

       
        <div style={{ display: "grid", gap: 6 }}>
          <label style={{ fontWeight: 600 }}>Tipo de viaje</label>
          <select
            value={travelType}
            onChange={(e) => setTravelType(e.target.value)}
            style={{
              padding: "10px 12px",
              border: "1px solid var(--border)",
              borderRadius: 12,
              background: "var(--card)",
              color: "var(--text)",
            }}
          >
            {TRAVEL_TYPES.map((t) => (
              <option key={t.value} value={t.value}>
                {t.label}
              </option>
            ))}
          </select>
        </div>

        
        <div style={{ display: "grid", gap: 6 }}>
          <label style={{ fontWeight: 600 }}>Región preferida (opcional)</label>
          <select
            value={preferredRegion}
            onChange={(e) => setPreferredRegion(e.target.value)}
            style={{
              padding: "10px 12px",
              border: "1px solid var(--border)",
              borderRadius: 12,
              background: "var(--card)",
              color: "var(--text)",
            }}
          >
            {REGIONS.map((r) => (
              <option key={r.value} value={r.value}>
                {r.label}
              </option>
            ))}
          </select>
          <div className="muted" style={{ fontSize: 12 }}>
            * Es una preferencia “soft”: bonifica si hay módulos en esa región.
          </div>
        </div>

      
        <div style={{ display: "grid", gap: 8 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: 10 }}>
            <label style={{ fontWeight: 600 }}>Intereses (máx. 3)</label>
            <div className="muted" style={{ fontSize: 12 }}>
              {selectedTags.length}/3
            </div>
          </div>

          {loadingTags ? (
            <div className="muted">Cargando intereses…</div>
          ) : tagsError ? (
            <div style={{ color: "var(--accent)", fontWeight: 600 }}>
              {tagsError} — ¿está corriendo el backend?
            </div>
          ) : (
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: 8,
              }}
            >
              {tags.map((t) => {
                const active = selectedTags.includes(t);
                const disabled =
                  (!active && selectedTags.length >= 3) ||
                  (isPeregrinacionSelected && t !== "peregrinacion" && !active);

                return (
                  <button
                    key={t}
                    type="button"
                    onClick={() => toggleTag(t)}
                    disabled={disabled}
                    title={
                      disabled
                        ? isPeregrinacionSelected && t !== "peregrinacion"
                          ? "Con 'peregrinacion' no puedes añadir otros intereses"
                          : "Máximo 3 intereses"
                        : ""
                    }
                    style={{
                      borderRadius: 999,
                      padding: "8px 12px",
                      border: "1px solid " + (active ? "var(--text)" : "var(--border)"),
                      background: active ? "var(--text)" : "var(--card)",
                      color: active ? "var(--bg)" : "var(--text)",
                      fontWeight: 600,
                      cursor: disabled ? "not-allowed" : "pointer",
                      opacity: disabled ? 0.55 : 1,
                    }}
                  >
                    {t}
                  </button>
                );
              })}
            </div>
          )}

          {isPeregrinacionSelected && (
            <div className="muted" style={{ fontSize: 12 }}>
              Con <b>peregrinacion</b> activado, el sistema fuerza Shikoku y evita mezcla de intereses.
            </div>
          )}
        </div>

     
        {formError ? (
          <div style={{ color: "var(--accent)", fontWeight: 700 }}>{formError}</div>
        ) : null}

        
        <div style={{ display: "flex", gap: 10, alignItems: "center", flexWrap: "wrap" }}>
          <button className="btn" type="submit" disabled={submitting || loadingTags || Boolean(tagsError)}>
            {submitting ? "Generando…" : "Generar ruta"}
          </button>
          <button
            className="btn ghost"
            type="button"
            onClick={() => {
              setFormError("");
              setTripDays(12);
              setTravelType("solo");
              setPreferredRegion("");
              setSelectedTags([]);
            }}
            disabled={submitting}
          >
            Reset
          </button>
        </div>
      </form>
    </div>
  );
}
