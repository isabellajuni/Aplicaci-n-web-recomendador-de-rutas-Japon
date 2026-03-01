import { useMemo, useRef, useState } from "react";
import RecommenderForm from "../components/RecommenderForm.jsx";
import MapPanel from "../components/MapPanel.jsx";
import { getMapPoints } from "../utils/getMapPoints.js";
import { modules } from "../data/modules.js";
import { descriptions } from "../data/descriptions.js";
import heroImg from "../assets/japanese-inscriptions-hanging-temple.jpg";
import { apiFetch, auth } from "../utils/api.js";

function Hero() {
  return (
    <header className="rx-hero">
      <img className="rx-hero__img" src={heroImg} alt="" />
      <div className="rx-hero__overlay" />
      <div className="rx-hero__inner">
        <h1 className="rx-hero__title">Recomendador de rutas</h1>
        <p className="rx-hero__subtitle">
          Una propuesta pensada para que el viaje fluya con lógica, ritmo y personalidad.
        </p>
        <a className="rx-hero__cta" href="#form">
          Generar ruta
        </a>
      </div>
    </header>
  );
}

function EmptyState() {
  return (
    <div className="rx-empty">
      <div className="rx-empty__title">Aún no hay ruta</div>
      <div className="rx-empty__text">
        Rellena el formulario y aparecerán los tramos con highlights.
      </div>
    </div>
  );
}

function RouteCard({ seg, onPickHighlight }) {
  return (
    <article className="rx-card">
      <div className="rx-card__bar" />

      <div className="rx-card__top">
        <div className="rx-days">
          <div className="rx-days__label">Días</div>
          <div className="rx-days__range">
            {seg.fromDay}–{seg.toDay}
          </div>
        </div>

        <div className="rx-tagsText">{(seg.tags ?? []).slice(0, 4).join(" · ")}</div>
      </div>

      <h3 className="rx-card__title">{seg.title}</h3>
      {seg.summary ? <p className="rx-card__summary">{seg.summary}</p> : null}

      <div className="rx-highGrid">
        {(seg.highlights ?? []).map((h) => (
          <button
            key={h._pid}
            type="button"
            className="rx-highlight"
            onClick={() => onPickHighlight(h._pid)}
            title="Ver en el mapa"
          >
            <div className="rx-highlight__row">
              <div className="rx-highlight__place">{h.place}</div>
            </div>
            {h.focus ? <div className="rx-highlight__focus">{h.focus}</div> : null}
          </button>
        ))}
      </div>
    </article>
  );
}

export default function Recomendador() {
  const [result, setResult] = useState(null);
  const [activePointId, setActivePointId] = useState(null);
  const mapRef = useRef(null);

  const byId = useMemo(() => new Map(modules.map((m) => [m.id, m])), []);

  const segments = useMemo(() => {
    const route = result?.route;
    if (!Array.isArray(route) || route.length === 0) return [];

    return route
      .map((step, idx) => {
        const moduleId = step?.moduleId;
        if (!moduleId) return null;

        const desc = descriptions?.[moduleId] ?? null;
        const mod = byId.get(moduleId) ?? null;

        const fromDay = Number(step.fromDay);
        const toDay = Number(step.toDay);

        const segmentId = `${moduleId}:${fromDay}-${toDay}:${idx}`;

        const highlightsRaw = Array.isArray(desc?.highlights) ? desc.highlights : [];
        const highlights = highlightsRaw.map((h, i) => ({
          ...h,
          _pid: `${segmentId}:${i}:${h.place}`,
        }));

        return {
          segmentId,
          moduleId,
          title: step.title ?? desc?.title ?? moduleId,
          summary: step.summary ?? desc?.summary ?? null,
          fromDay,
          toDay,
          tags: mod?.tags ?? [],
          highlights,
        };
      })
      .filter(Boolean);
  }, [result, byId]);

  const points = useMemo(() => {
    if (!segments.length) return [];
    return getMapPoints(segments, { debug: true });
  }, [segments]);

  const onPickHighlight = (pid) => {
    setActivePointId(pid);
    mapRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

    async function saveRoute() {
    
    if (!auth.getToken()) {
      window.location.href = "/login";
      return;
    }
    if (!result || !segments.length) return;

    try {
     
      const title = `Ruta generada - ${new Date().toLocaleDateString()}`;

      await apiFetch("/routes", {
        method: "POST",
        body: JSON.stringify({
          title,
          inputs: result?.inputs ?? {}, 
          itinerary: result,            
        }),
      });

      alert("Ruta guardada");
    } catch (e) {
      alert("No se pudo guardar: " + e.message);
    }
  }

  return (
    <section className="rx-page">
      <Hero />

      <div className="container rx-container">
        <section id="form" className="rx-section">
          <div className="rx-head">
            <h2 className="rx-h2">Cuéntame tu viaje ideal</h2>
            <p className="rx-lead">
              Cuéntame qué tipo de viaje buscas y te propondré un recorrido equilibrado y coherente.
            </p>
          </div>

          <div className="rx-formCard">
            <RecommenderForm
              onResult={(r) => {
                setResult(r);
                setActivePointId(null);
              }}
            />
          </div>
        </section>

        <section className="rx-section">
          <div
            className="rx-head"
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              gap: 16,
            }}
          >
            <h2 className="rx-h2">Tu ruta</h2>

            {segments.length > 0 ? (
              <button type="button" className="rx-hero__cta" onClick={saveRoute}>
                Guardar ruta
              </button>
            ) : null}
          </div>

          {!segments.length ? (
            <EmptyState />
          ) : (
            <div className="rx-grid2">
              {segments.map((seg) => (
                <RouteCard key={seg.segmentId} seg={seg} onPickHighlight={onPickHighlight} />
              ))}
            </div>
          )}
        </section>

        {result ? (
          <section className="rx-section" ref={mapRef}>
            <div className="rx-head">
              <h2 className="rx-h2">Mapa</h2>
            </div>

            <div className="rx-mapFrame">
              <MapPanel
                points={points}
                activePointId={activePointId}
                onPointClick={(pid) => setActivePointId(pid)}
              />
            </div>
          </section>
        ) : null}
      </div>
    </section>
  );
}
