import { useEffect, useState } from "react";
import { apiFetch, auth } from "../utils/api";
import "./auth.css";

export default function Perfil() {
  const [routes, setRoutes] = useState([]);
  const [err, setErr] = useState("");

  async function load() {
    setErr("");
    try {
      const list = await apiFetch("/routes");
      setRoutes(list);
    } catch (e) {
      setErr(e.message);
    }
  }

  async function remove(id) {
    await apiFetch(`/routes/${id}`, { method: "DELETE" });
    load();
  }

  function logout() {
    auth.clear();
    window.location.href = "/login";
  }

  useEffect(() => {
    if (!auth.getToken()) window.location.href = "/login";
    else load();
  }, []);

  return (
    <div className="profile-wrap">
      <div className="profile-head">
        <div>
          <h2 className="auth-title" style={{ margin: 0 }}>Mi perfil</h2>
          <p className="auth-subtitle" style={{ margin: "6px 0 0 0" }}>
            Aquí puedes consultar y gestionar tus rutas guardadas.
          </p>
        </div>

        <button className="btn btn-ghost btn-sm" onClick={logout}>Cerrar sesión</button>
      </div>

      <div className="card">
        <h3 style={{ margin: 0 }}>Rutas guardadas</h3>

        {err && <div className="error">{err}</div>}

        {routes.length === 0 ? (
          <p className="route-meta" style={{ marginTop: 10 }}>
            No hay rutas guardadas todavía.
          </p>
        ) : (
          <div className="routes-list">
            {routes.map((r) => (
              <div className="route-item" key={r.id}>
                <div>
                  <div style={{ fontWeight: 700 }}>{r.title}</div>
                  <div className="route-meta">{r.created_at}</div>
                </div>

                <div className="row" style={{ justifyContent: "flex-end" }}>
                  <a className="auth-link" href={`/ruta/${r.id}`}>Ver</a>
                  <button className="btn btn-sm btn-danger" onClick={() => remove(r.id)}>
                    Borrar
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}