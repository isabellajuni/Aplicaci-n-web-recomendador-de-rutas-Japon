import { Link } from "react-router-dom";

// Portadas
import tohokuCover from "../assets/Tohoku/tohoku.jpg";
import kyushuCover from "../assets/Kyushu/kyushu.jpg";
import hokkaidoCover from "../assets/Hokkaido/hokkaido.jpg";

export default function Itinerarios() {
  const presets = [
    {
      title: "Tōhoku en 15 días",
      desc: "Norte auténtico: templos de montaña, pueblos samurái, onsen rurales y paisajes volcánicos. Ruta profunda y poco masificada.",
      link: "/itinerarios/tohoku-15-dias",
      img: tohokuCover,
    },
    {
      title: "Kyūshū en 12 días (sin Fukuoka)",
      desc: "Volcanes activos, gargantas sagradas y cultura portuaria. Un recorrido completo por el sur más diverso de Japón.",
      link: "/itinerarios/kyushu-12-dias",
      img: kyushuCover,
    },
    {
      title: "Hokkaidō en 7 días",
      desc: "Paisaje abierto, costa tranquila y montaña volcánica. Ruta equilibrada por el norte más natural de Japón.",
      link: "/itinerarios/hokkaido-7-dias",
      img: hokkaidoCover,
    },
  ];

  return (
    <section className="section">
      <div className="container">
        <h2 className="h2">Itinerarios</h2>
        <p className="muted" style={{ marginTop: 8, maxWidth: "70ch" }}>
          Rutas diseñadas para inspirarte. Cada una puede adaptarse completamente a tus días,
          tu ritmo y tu forma de viajar.
        </p>

        <div className="grid" style={{ marginTop: 24 }}>
          {presets.map((p) => (
            <Link to={p.link} key={p.title} className="cardSoft mediaCard">
              <img src={p.img} alt={p.title} />

              <div className="card" style={{ border: "none", boxShadow: "none" }}>
                <div className="cardTitle">{p.title}</div>
                <div className="cardDesc">{p.desc}</div>
                <div className="cardPrice">Ver itinerario →</div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}