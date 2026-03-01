import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <section className="section">
      <div className="container">
        <h2>404</h2>
        <p className="muted">Esta página no existe.</p>
        <Link className="btn" to="/">
          Volver al inicio
        </Link>
      </div>
    </section>
  );
}
