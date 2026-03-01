import { useState } from "react";
import { Link } from "react-router-dom";
import { apiFetch, auth } from "../utils/api";
import "./auth.css";

export default function Register() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState("");

  async function onSubmit(e) {
    e.preventDefault();
    setErr("");

    try {
      const out = await apiFetch("/auth/register", {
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
        <h2 className="auth-title">Registro</h2>
        <p className="auth-subtitle">Crea tu cuenta para guardar rutas en tu perfil.</p>

        <form className="form" onSubmit={onSubmit}>
          <div className="field">
            <span className="label">Email</span>
            <input className="input" value={email} onChange={(e) => setEmail(e.target.value)} />
          </div>

          <div className="field">
            <span className="label">Password (mín. 6)</span>
            <input className="input" type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
          </div>

          <div className="row">
            <button className="btn btn-primary" type="submit">Crear cuenta</button>
            <Link className="auth-link" to="/login">Ya tengo cuenta</Link>
          </div>
        </form>

        {err && <div className="error">{err}</div>}
      </div>
    </div>
  );
}