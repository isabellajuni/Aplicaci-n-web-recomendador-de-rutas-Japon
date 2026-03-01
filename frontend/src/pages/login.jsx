import { useState } from "react";
import { Link } from "react-router-dom";
import { apiFetch, auth } from "../utils/api";
import "./auth.css";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState("");

  async function onSubmit(e) {
    e.preventDefault();
    setErr("");
    try {
      const out = await apiFetch("/auth/login", {
        method: "POST",
        body: JSON.stringify({ email, password }),
      });
      auth.setToken(out.token);
      window.location.href = "/perfil";
    } catch (e) {
      setErr(e.message);
    }
  }

  return (
    <div className="auth-page">
      <div className="auth-card">
        <h2 className="auth-title">Login</h2>
        <p className="auth-subtitle">Accede para guardar y consultar tus rutas.</p>

        <form className="form" onSubmit={onSubmit}>
          <div className="field">
            <span className="label">Email</span>
            <input className="input" value={email} onChange={(e) => setEmail(e.target.value)} />
          </div>

          <div className="field">
            <span className="label">Password</span>
            <input className="input" type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
          </div>

          <button className="btn btn-primary" type="submit">Entrar</button>
        </form>

        {err && <div className="error">{err}</div>}

        <div style={{ marginTop: 16 }}>
          ¿No tienes cuenta?{" "}
          <Link className="auth-link" to="/register">Crear cuenta</Link>
        </div>
      </div>
    </div>
  );
}