import { Link } from "react-router-dom";
import heroImg from "../assets/sakuracastillo.jpg";
import isabellaImg from "../assets/isabella.png";
import tohokuCover from "../assets/Tohoku/tohoku.jpg";
import kyushuCover from "../assets/Kyushu/kyushu.jpg";
import hokkaidoCover from "../assets/Hokkaido/hokkaido.jpg";

export default function Home() {
  return (
    <>
     
      <section className="heroImage">
        <img className="heroBg" src={heroImg} alt="Japón — sakura y castillo" />
        <div className="heroOverlay" />

        <div className="container heroContent">
          <div className="heroCenter">
            <h1 className="heroTitle">
              Sal de lo típico.
              <br />
              Japón, de verdad.
            </h1>

            <p className="heroLead">
              Huye de las masificaciones y descubre rutas con sentido: pueblos, naturaleza, cultura y ritmo real.
              Diseñamos itinerarios que encajan contigo — no con las guías de siempre.
            </p>

            <div className="heroActions">
              <Link className="btn" to="/recomendador">
                Diseña tu viaje a medida
              </Link>

              <Link className="btn ghost heroGhost" to="/itinerarios">
                Ver itinerarios
              </Link>
            </div>
          </div>
        </div>
      </section>

      
      <section className="section">
        <div className="container">
          <div className="sectionIntro">
            <div className="symbolAccent">「旅」</div>

            <div className="sectionIntroBody">
              <div className="sectionIntroTitleRow">
                <div className="sectionIntroWord">Tabi</div>
                <div className="sectionIntroSub">— viaje, camino</div>
              </div>

              <p className="sectionText">
                En Japoneko creemos en un turismo con sentido: rutas que evitan la masificación, reparten el flujo de
                visitantes y dan valor a comunidades y comercios locales.
              </p>

              <p className="sectionText">
                Déjame ayudarte a descubrir tu propio <strong>tabi</strong> en Japón.
              </p>
            </div>
          </div>

          <div className="dividerAccent"></div>

          <div className="centerActions">
            <Link className="btn redOutline" to="/recomendador">
              Empieza tu viaje
            </Link>
          </div>
        </div>
      </section>

      
      <section className="section">
        <div className="container">
          <div className="splitSection">
            
            <div className="homeAvatarWrap">
              <img src={isabellaImg} alt="Isabella Juni" className="homeAvatarImg" />
            </div>

            
            <div>
              <div className="accentTitle">Konnichiwa, soy Isabella Juni</div>

              <p className="muted sectionText aboutTextBlock">
                Durante los últimos años he recorrido Japón de mil maneras: templos silenciosos al amanecer, aldeas en las
                montañas, onsen escondidos y mercados locales donde el tiempo parece detenerse. Y cuanto más viajaba, más
                claro lo veía: los mismos lugares se llenan hasta el límite, mientras otros rincones increíbles quedan
                fuera del mapa.
              </p>

              <p className="muted sectionText aboutTextBlock">
                Japoneko nace para cambiar eso. Diseñamos itinerarios que te sacan de lo típico y te acercan al Japón menos
                turístico, con un ritmo más humano y conexiones realistas. Así tu experiencia es más auténtica… y el
                impacto del turismo se reparte mejor.
              </p>

              <p className="muted sectionText aboutTextBlock">
                Nuestro objetivo es sencillo: ayudarte a descubrir lugares que merecen ser conocidos, apoyar negocios y
                comunidades locales, y viajar de forma más respetuosa con el país que visitas.
              </p>
            </div>
          </div>
        </div>
      </section>

      
      <section className="section softSection">
        <div className="container">
          <div className="sectionIntro sectionIntroCenter">
            <div className="symbolAccent">「一期一会」</div>

            <div className="sectionIntroBody">
              <div className="sectionIntroTitleRow">
                <div className="sectionIntroWord">Ichigo ichie</div>
                <div className="sectionIntroSub">— un encuentro, una oportunidad irrepetible</div>
              </div>

              <p className="sectionText">
                En japonés, <strong>tabi</strong> significa mucho más que “viaje”: es un recorrido vital, lleno de
                descubrimientos y momentos irrepetibles.
              </p>

              <p className="sectionText">
                En Japoneko creemos en un turismo con sentido: rutas que evitan la masificación, reparten el flujo de
                visitantes y dan valor a comunidades y comercios locales.
              </p>
            </div>
          </div>
        </div>
      </section>

      
      <section className="section">
        <div className="container">
          <div className="sectionHeaderRow">
            <h2 className="h2">Itinerarios recomendados</h2>
            <Link className="linkAccent" to="/itinerarios">
              Ver todos →
            </Link>
          </div>

          <div className="grid">
            
            <Link to="/itinerarios/tohoku-15-dias" className="cardSoft mediaCard">
              <img src={tohokuCover} alt="Tōhoku en 15 días" />
              <div className="card" style={{ border: "none", boxShadow: "none" }}>
                <div className="cardTitle">Tōhoku en 15 días</div>
                <div className="cardDesc">
                  Norte auténtico: templos de montaña, pueblos samurái, onsen rurales y paisajes volcánicos.
                </div>
                <div className="cardPrice">Ver itinerario →</div>
              </div>
            </Link>

           
            <Link to="/itinerarios/kyushu-12-dias" className="cardSoft mediaCard">
              <img src={kyushuCover} alt="Kyūshū en 12 días (sin Fukuoka)" />
              <div className="card" style={{ border: "none", boxShadow: "none" }}>
                <div className="cardTitle">Kyūshū en 12 días (sin Fukuoka)</div>
                <div className="cardDesc">
                  Volcanes, onsen y ciudades con carácter: Kagoshima, Aso, Unzen, Nagasaki, Yufuin y Beppu.
                </div>
                <div className="cardPrice">Ver itinerario →</div>
              </div>
            </Link>

            
            <Link to="/itinerarios/hokkaido-7-dias" className="cardSoft mediaCard">
              <img src={hokkaidoCover} alt="Hokkaidō en 7 días" />
              <div className="card" style={{ border: "none", boxShadow: "none" }}>
                <div className="cardTitle">Hokkaidō en 7 días</div>
                <div className="cardDesc">
                  Ruta equilibrada: Sapporo, Otaru, paisaje rural, Daisetsuzan y cierre termal en Jozankei.
                </div>
                <div className="cardPrice">Ver itinerario →</div>
              </div>
            </Link>
          </div>
        </div>
      </section>

     
      <section className="section">
        <div className="container">
          <div className="ctaCard">
            <div>
              <div className="ctaTitle">¿Lista para tu ruta?</div>
              <div className="muted" style={{ lineHeight: 1.7 }}>
                Diseña tu viaje ideal combinando destinos, ritmo y preferencias. Obtén una propuesta estructurada lista
                para convertir en experiencia real.
              </div>
            </div>

            <div className="actionsRow">
              <Link className="btn" to="/recomendador">
                Crear mi itinerario
              </Link>

              <Link className="btn ghost" to="/itinerarios">
                Inspirarme
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
