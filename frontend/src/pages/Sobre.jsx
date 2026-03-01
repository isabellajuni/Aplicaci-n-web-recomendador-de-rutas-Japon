// src/pages/Sobre.jsx
import "./sobre.css";

import heroImg from "../assets/torii-beach-naoshima-island-sunlight-japan.jpg";
import womanImg from "../assets/woman-wearing-orange-white-kimono-dress-standing-near-house.jpg";
import facesImg from "../assets/asian-touristic-attraction-place.jpg";

export default function Sobre() {
  return (
    <main className="aboutV2">
     
      <header className="aboutHero">
        <img className="aboutHero__bg" src={heroImg} alt="" />
        <div className="aboutHero__overlay" />

        <div className="container aboutHero__inner">
          <p className="aboutHero__kicker">Sobre el proyecto</p>
          <h1 className="aboutHero__title">Viajar mejor, sin saturar lo de siempre</h1>
          <p className="aboutHero__lead">
            El problema no es que Japón tenga “demasiados” turistas. Es que muchos viajes se concentran en los mismos
            lugares. Aquí la idea es simple: <strong>repartir</strong> mejor el turismo con rutas coherentes, humanas y
            con alternativas rurales que encajan contigo.
          </p>

          <div className="aboutHero__actions">
            <a className="btn" href="/recomendador">Probar recomendador</a>
            <a className="btn ghost heroGhost" href="/itinerarios">Ver itinerarios</a>
          </div>
        </div>
      </header>

     
      <section className="aboutYume section">
        <div className="container">
          <div className="aboutKickerRow">
            <div className="aboutKanji">「夢」</div>
            <div className="aboutKickerText">
              <span className="aboutWord">Yume</span>
              <span className="aboutDash">—</span>
              <span className="aboutMeaning">sueño</span>
            </div>
          </div>

          <div className="aboutYumeText">
            <p className="aboutP">
              En japonés, <strong>yume</strong> significa mucho más que soñar dormido: es imaginar un deseo que merece
              hacerse realidad.
            </p>
            <p className="aboutP">
              Este proyecto nace para convertir ese <strong>yume</strong> en un viaje auténtico: con un itinerario que
              tenga sentido, que evite desplazamientos absurdos y que reduzca presión sobre zonas ya saturadas.
            </p>
          </div>

          <div className="aboutRedLine" />
        </div>
      </section>

      
      <section className="section">
        <div className="container">
          <div className="aboutTwoCol">
            <div className="aboutLeft">
              <h2 className="aboutH2">
                El problema: Japón se visita de forma <span className="aboutAccent">desigual</span>
              </h2>

              <p className="aboutP">
                Japón atrae a millones de viajeros, pero gran parte termina recorriendo el mismo mapa: grandes ciudades y
                dos o tres “imprescindibles”. El efecto es previsible: algunos puntos se saturan mientras regiones enteras,
                con cultura, naturaleza y servicios, quedan fuera del circuito.
              </p>

              <p className="aboutP">
                El <strong>sobreturismo</strong> no es solo una molestia para el viajero. También impacta en la vida local:
                congestión en transporte, presión sobre espacios públicos y barrios residenciales, aumento de costes y una
                pérdida progresiva de calma.
              </p>

              <div className="aboutQuestions">
                <p>¿Cómo encajo todo en un solo viaje sin acabar agotada?</p>
                <p>¿Cómo elijo bien, sin repetir siempre lo mismo?</p>
                <p>¿Cómo descubro lugares preciosos sin generar un problema para la población local?</p>
              </div>

              <p className="aboutP aboutStrongP">
                La solución es una planificación mejor: <strong>rutas con lógica</strong>, ritmo humano y destinos alternativos
                que encajan con tu estilo de viaje.
              </p>
            </div>

            <aside className="aboutRight">
              <div className="aboutPortraitCard">
                <img className="aboutPortraitImg" src={womanImg} alt="Viaje con calma" />
              </div>
            </aside>
          </div>
        </div>
      </section>

     
      <section className="aboutFaces">
        <img className="aboutFaces__bg" src={facesImg} alt="" />
        <div className="aboutFaces__overlay" />

        <div className="container aboutFaces__inner">
          <h2 className="aboutFaces__title">Japón tiene mil caras</h2>
          <p className="aboutFaces__p">
            Quizás el tuyo sea el viaje de los cerezos en flor, o el de los momiji en otoño.
          </p>
          <p className="aboutFaces__p">
            Quizás quieras sentir el rugido de la ciudad… o la calma de un onsen en la montaña.
          </p>
          <p className="aboutFaces__p">
            O quizás quieras una mezcla de todo. Sea como sea, el sistema te ayuda a darle forma con coherencia.
          </p>
        </div>
      </section>

      
      <section className="section">
        <div className="container">
          <div className="aboutStepsHead">
            <h2 className="aboutH2">Así empieza tu aventura:</h2>
            <p className="aboutP muted">Así es como avanza la propuesta dentro de la aplicación:</p>
          </div>

          <div className="aboutSteps">
            <Step n="01" title="El punto de partida">
              Eliges días, tipo de viaje y hasta 3 intereses. Ese perfil marca el ritmo y el tono del itinerario.
            </Step>
            <Step n="02" title="Selección de módulos">
              Se seleccionan módulos compatibles (duración, región y etiquetas) para evitar propuestas incoherentes.
            </Step>
            <Step n="03" title="Orden con lógica de ruta">
              Se prioriza continuidad territorial para reducir saltos, y se equilibran intensidades para que el viaje fluya.
            </Step>
            <Step n="04" title="Resultado por días">
              Obtienes bloques del tipo “Días 1–3”, con resumen y highlights, listos para visualizar en el mapa.
            </Step>
            <Step n="05" title="Ajuste y personalización">
              La ruta es un punto de partida: puedes cambiar preferencias y regenerar hasta dar con tu versión ideal.
            </Step>
          </div>
        </div>
      </section>
    </main>
  );
}

function Step({ n, title, children }) {
  return (
    <article className="aboutStep">
      <div className="aboutStep__n">{n}</div>
      <div className="aboutStep__body">
        <div className="aboutStep__title">{title}</div>
        <div className="aboutStep__text">{children}</div>
      </div>
    </article>
  );
}
