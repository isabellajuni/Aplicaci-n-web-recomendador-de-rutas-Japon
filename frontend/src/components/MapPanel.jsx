import { GoogleMap, Marker, useJsApiLoader } from "@react-google-maps/api";
import { useMemo, useCallback, useEffect } from "react";

export default function MapPanel({ points = [] }) {
  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY;

  const { isLoaded } = useJsApiLoader({
    id: "script-loader",
    googleMapsApiKey: apiKey,
    libraries: ["maps"],
  });

  const safePoints = useMemo(
    () =>
      (points ?? []).filter(
        (p) => p && Number.isFinite(p.lat) && Number.isFinite(p.lng)
      ),
    [points]
  );

  //DEBUG
  useEffect(() => {
    console.log("========== MAP DEBUG ==========");
    console.log("RAW points:", points);
    console.log("RAW length:", points?.length);
    console.log("SAFE points:", safePoints);
    console.log("SAFE length:", safePoints.length);

    const invalid = (points ?? []).filter(
      (p) =>
        !p ||
        !Number.isFinite(p.lat) ||
        !Number.isFinite(p.lng)
    );

    console.log("INVALID points:", invalid);
    console.log("================================");
  }, [points, safePoints]);
  //END DEBUG

  const defaultCenter = { lat: 35.6812, lng: 139.7671 };

  const center = useMemo(
    () =>
      safePoints.length
        ? { lat: safePoints[0].lat, lng: safePoints[0].lng }
        : defaultCenter,
    [safePoints]
  );

  const onLoad = useCallback(
    (map) => {
      if (!safePoints.length) return;

      const bounds = new window.google.maps.LatLngBounds();
      safePoints.forEach((p) =>
        bounds.extend({ lat: p.lat, lng: p.lng })
      );

      map.fitBounds(bounds);
      if (safePoints.length === 1) map.setZoom(11);
    },
    [safePoints]
  );

  if (!apiKey)
    return <div className="muted">Falta VITE_GOOGLE_MAPS_API_KEY</div>;
  if (!isLoaded) return <div>Loading...</div>;

  return (
    <div
      style={{
        height: 520,
        width: "100%",
        borderRadius: 16,
        overflow: "hidden",
      }}
    >
      <GoogleMap
        mapContainerStyle={{ height: "100%", width: "100%" }}
        center={center}
        zoom={10}
        onLoad={onLoad}
      >
        {safePoints.map((p, i) => (
          <Marker
            key={p.id || `${p.lat}-${p.lng}-${i}`}
            position={{ lat: p.lat, lng: p.lng }}
          />
        ))}
      </GoogleMap>
    </div>
  );
}