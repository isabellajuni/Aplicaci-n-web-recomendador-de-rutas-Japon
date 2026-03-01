import { useEffect, useMemo, useRef, useState } from "react";
import { useParams } from "react-router-dom";
import { apiFetch } from "../utils/api";
import MapPanel from "../components/MapPanel.jsx";
import { getMapPoints } from "../utils/getMapPoints.js";
import { modules } from "../data/modules.js";
import { descriptions } from "../data/descriptions.js";

export default function RutaGuardada() {
  const { id } = useParams();
  const [result, setResult] = useState(null);
  const [activePointId, setActivePointId] = useState(null);
  const mapRef = useRef(null);

  useEffect(() => {
    async function load() {
      const data = await apiFetch(`/routes/${id}`);
      setResult(data.itinerary);
    }
    load();
  }, [id]);

  const byId = useMemo(() => new Map(modules.map((m) => [m.id, m])), []);

  const segments = useMemo(() => {
    const route = result?.route;
    if (!Array.isArray(route)) return [];

    return route.map((step, idx) => {
      const moduleId = step.moduleId;
      const desc = descriptions?.[moduleId] ?? null;
      const mod = byId.get(moduleId) ?? null;

      const segmentId = `${moduleId}:${idx}`;

      const highlightsRaw = desc?.highlights ?? [];
      const highlights = highlightsRaw.map((h, i) => ({
        ...h,
        _pid: `${segmentId}:${i}:${h.place}`
      }));

      return {
        segmentId,
        moduleId,
        title: step.title ?? desc?.title ?? moduleId,
        summary: step.summary ?? desc?.summary ?? null,
        fromDay: step.fromDay,
        toDay: step.toDay,
        tags: mod?.tags ?? [],
        highlights
      };
    });
  }, [result, byId]);

  const points = useMemo(() => {
    return getMapPoints(segments);
  }, [segments]);

  if (!result) return <div>Cargando...</div>;

  return (
    <div style={{ padding: 40 }}>
      <h2>Ruta guardada</h2>

      {segments.map((seg) => (
        <div key={seg.segmentId}>
          <h3>{seg.title}</h3>
          <p>{seg.summary}</p>
        </div>
      ))}

      <div style={{ height: 400 }}>
        <MapPanel
          points={points}
          activePointId={activePointId}
          onPointClick={(pid) => setActivePointId(pid)}
        />
      </div>
    </div>
  );
}