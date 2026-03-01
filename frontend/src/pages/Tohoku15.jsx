// src/pages/Tohoku15.jsx
import "./rutas.css";

import heroImg from "../assets/Tohoku/tohoku.jpg";
import sendaiImg from "../assets/Tohoku/sendai.jpg";
import matsushimaImg from "../assets/Tohoku/matsushima.jpg";
import yamaderaImg from "../assets/Tohoku/yamadera.jpg";
import hiraizumiImg from "../assets/Tohoku/hiraizumi.jpg";
import gargantaImg from "../assets/Tohoku/garganta.jpg";
import moriokaImg from "../assets/Tohoku/morioka.jpg";
import nyutoImg from "../assets/Tohoku/nyuto.jpg";
import kakunodateImg from "../assets/Tohoku/kakunodate.jpg";
import aomoriImg from "../assets/Tohoku/aomori.jpg";
import inariImg from "../assets/Tohoku/inari.jpg";
import towadaImg from "../assets/Tohoku/towada.jpg";
import osorezanImg from "../assets/Tohoku/Osorezan.jpg";
import hirosakiImg from "../assets/Tohoku/hirosaki.jpg";
import ginzanImg from "../assets/Tohoku/ginzan onsen.jpg";

const days = [
  {
    day: 1,
    line2: "Sendai (llegada)",
    img: sendaiImg,
    text: (
      <>
        Aterrizas en <strong>Sendai</strong>, la entrada natural a Tōhoku. Dejas el equipaje y sales a “romper” el viaje
        sin prisas: un paseo por <strong>Jozenji-dori</strong>, primeras compras útiles y esa sensación de Japón real, sin
        maquillaje. Si te encaja, visita <strong>Zuihoden</strong> entre cedros. Noche fácil: <strong>gyutan</strong> en
        izakaya de barrio y a descansar, mañana empieza lo bueno.
      </>
    ),
  },
  {
    day: 2,
    line2: "Matsushima",
    img: matsushimaImg,
    text: (
      <>
        Excursión a la bahía de <strong>Matsushima</strong>, un clásico del norte por una razón: islotes cubiertos de pinos
        sobre un mar tranquilo. Barco corto, aire salado y tempo relajado. Visita a <strong>Zuigan-ji</strong> y paseo por
        el frente marítimo sin correr. Ideal para un día bonito, fácil y muy fotogénico.
      </>
    ),
  },
  {
    day: 3,
    line2: "Yamadera",
    img: yamaderaImg,
    text: (
      <>
        Día de templo de montaña: <strong>Yamadera</strong>. Subes escalones entre cedros, parando cuando te lo pide el
        cuerpo, con miradores que van abriendo el valle. Arriba, pabellones colgados sobre la roca y una vista que te
        resetea. Es “Japón espiritual” sin postureo: silencio, madera, campanas y horizonte.
      </>
    ),
  },
  {
    day: 4,
    line2: "Hiraizumi",
    img: hiraizumiImg,
    text: (
      <>
        Viaje al pasado en <strong>Hiraizumi</strong>. El conjunto de templos, los jardines y la atmósfera rural te meten
        en otra época. <strong>Chūson-ji</strong> y el pabellón dorado son la excusa; lo mejor es el contexto: caminos
        tranquilos, colinas suaves y esa sensación de norte “profundo”, lejos del circuito típico.
      </>
    ),
  },
  {
    day: 5,
    line2: "Garganta (barca tradicional)",
    img: gargantaImg,
    text: (
      <>
        Naturaleza en modo postal: una <strong>garganta</strong> de río entre paredes de roca y un paseo en barca
        tradicional, lento, casi hipnótico. Día para respirar, hacer fotos sin pelearte con nadie y dejar que el paisaje
        haga el trabajo. Si te apetece, caminata corta por los alrededores para completar el plan.
      </>
    ),
  },
  {
    day: 6,
    line2: "Morioka",
    img: moriokaImg,
    text: (
      <>
        Llegas a <strong>Morioka</strong>, ciudad tranquila con identidad propia. Paseo por el parque del castillo, cafés
        y calles sin ruido. Aquí el viaje baja una marcha a propósito. Para rematar: prueba el <strong>wanko soba</strong>,
        típico y divertido, o algo caliente si hace frío. Día cómodo para recargar antes de montaña y onsen.
      </>
    ),
  },
  {
    day: 7,
    line2: "Nyuto Onsen (ryokan)",
    img: nyutoImg,
    text: (
      <>
        Te metes en bosque y montaña para vivir el Japón termal de verdad en <strong>Nyuto Onsen</strong>. Llegar ya es
        parte de la experiencia: carreteras pequeñas, nieve (si toca) y silencio. Baño al aire libre, madera, vapor,
        cena kaiseki sencilla y descanso profundo. Aquí se entiende el “slow travel”.
      </>
    ),
  },
  {
    day: 8,
    line2: "Kakunodate (samuráis)",
    img: kakunodateImg,
    text: (
      <>
        Día “Japón clásico”: <strong>Kakunodate</strong> y su barrio samurái. Casas de madera oscura, calles rectas y
        jardines cuidados; paseas como si estuvieras dentro de una película de época. Plan perfecto para ir con calma,
        entrar a alguna residencia histórica y rematar con dulce local y té. Tradición sin artificios.
      </>
    ),
  },
  {
    day: 9,
    line2: "Aomori",
    img: aomoriImg,
    text: (
      <>
        Llegas al norte norte. <strong>Aomori</strong> es puerto, carácter y cultura popular. Visita el espacio del
        <strong> Nebuta</strong> para entender por qué el festival es tan bestia y pásate por un mercado para montarte un
        donburi de pescado fresco. Ciudad práctica para dormir bien y seguir empujando hacia paisajes grandes.
      </>
    ),
  },
  {
    day: 10,
    line2: "Lago Towada y Oirase",
    img: towadaImg,
    text: (
      <>
        Postales de verdad: <strong>Lago Towada</strong> (cráter volcánico) y el río <strong>Oirase</strong>, con bosque,
        musgo y cascadas. Caminata fácil siguiendo el agua, parando cuando el paisaje te lo pida. Si vas en otoño, colores
        brutales; si vas en invierno, silencio y aire limpio. Día de naturaleza “top” sin complicaciones.
      </>
    ),
  },
  {
    day: 11,
    line2: "Takayama Inari Shrine",
    img: inariImg,
    text: (
      <>
        Un santuario diferente y muy fotogénico: <strong>Takayama Inari</strong>. Filas de <strong>torii</strong> rojos
        serpenteando por la colina y el mar cerca, con ambiente de lugar poco explotado. Es un día de paseo suave, buenos
        encuadres y espiritualidad tranquila, sin la presión de los sitios masificados.
      </>
    ),
  },
  {
    day: 12,
    line2: "Osorezan (paisaje volcánico)",
    img: osorezanImg,
    text: (
      <>
        <strong>Osorezan</strong> es de los lugares más raros (y potentes) del norte: vapor sulfuroso, suelo claro y un
        lago de color intenso. El templo junto al agua le da un punto místico muy japonés. No es “bonito” al uso: es
        sobrecogedor, crudo, memorable. Día para ver algo que no se parece a nada.
      </>
    ),
  },
  {
    day: 13,
    line2: "Hirosaki",
    img: hirosakiImg,
    text: (
      <>
        Vuelta a lo urbano con calma en <strong>Hirosaki</strong>. Castillo, fosos y jardines (en temporada, sakura de
        los mejores). Es un día agradable para pasear sin prisas, comer bien y sentir la vida local. Perfecto como
        contrapunto después de tanta naturaleza intensa.
      </>
    ),
  },
  {
    day: 14,
    line2: "Ginzan Onsen",
    img: ginzanImg,
    text: (
      <>
        Llegas a <strong>Ginzan Onsen</strong>, el pueblo termal de postal: madera, río, puentes y faroles al caer la noche.
        Te alojas en un ryokan tradicional y lo vives como se debe: baño, cena tranquila y paseo nocturno. Si hay nieve,
        es literalmente de otro mundo.
      </>
    ),
  },
  {
    day: 15,
    line2: "Regreso (Sendai)",
    img: sendaiImg,
    text: (
      <>
        Día de cierre y vuelta cómoda. Regresas hacia <strong>Sendai</strong> para conexión o vuelo, sin carreras.
        Último paseo, souvenirs con sentido y una comida final bien elegida. Ruta cerrada con lógica: norte auténtico,
        naturaleza grande y Japón tradicional, sin ir y volver como loco.
      </>
    ),
  },
];

function DayCard({ day, line2, img, text }) {
  return (
    <article className="rx-daycard">
      <img className="rx-daycard__img" src={img} alt={`Día ${day} – ${line2}`} />
      <div className="rx-daycard__titlebox">
        <p className="rx-daycard__l1">Día {day}</p>
        <p className="rx-daycard__l2">{line2}</p>
      </div>

      <div className="rx-daycard__overlay" aria-label={`Descripción Día ${day}`}>
        <p className="rx-daycard__text">{text}</p>
      </div>
    </article>
  );
}

export default function Tohoku15() {
  return (
    <main className="rx-itinerary">
      
      <header className="rx-hero">
        <img className="rx-hero__img" src={heroImg} alt="" />
        <div className="rx-hero__shade" />
        <div className="rx-hero__inner">
          <div className="rx-wrap">
            <h1 className="rx-hero__title">Tōhoku alternativo en 15 días</h1>
            <p className="rx-hero__subtitle">
              Norte auténtico: templos de montaña, pueblos samurái, onsen rurales y paisajes volcánicos.
            </p>
            <p className="rx-hero__meta">Ruta ejemplo · adaptable a tu estilo</p>
          </div>
        </div>
      </header>

      
      <section className="rx-intro" aria-label="Introducción">
        <div className="rx-wrap">
          <div className="rx-intro__wrap">
            <p className="rx-intro__p">
              Descubre Tōhoku a tu ritmo con una ruta de <strong>15 días</strong> que combina lo mejor del norte de Japón:{" "}
              <strong>tradición auténtica, naturaleza poderosa y desconexión real</strong>. Desde la serenidad de Sendai
              hasta los paisajes volcánicos de Osorezan, pasando por onsen escondidos en la montaña y pueblos con estética
              del período Edo, cada etapa está pensada para fluir con lógica y sentido.
            </p>
            <p className="rx-intro__p">
              Este itinerario es solo un punto de partida. Podemos adaptarlo completamente a tus{" "}
              <strong>intereses</strong>, a tu <strong>ritmo</strong> y a la forma en la que viajas — ya sea en pareja,
              con amigos, en familia o en solitario — para que cada día encaje de manera natural y el viaje se sienta
              verdaderamente tuyo.
            </p>
          </div>
        </div>
      </section>

     
      <section className="rx-slogan" aria-label="Slogan">
        <div className="rx-wrap">
          <p className="rx-slogan__text">Tú eliges. Nosotros lo diseñamos.</p>
        </div>
      </section>

      
      <section className="rx-wrap rx-grid" aria-label="Itinerario día a día">
        {days.map((d) => (
          <DayCard key={d.day} {...d} />
        ))}
      </section>

     
      <section className="rx-cta" aria-labelledby="rx-cta-heading">
        <div className="rx-wrap">
          <div className="rx-cta__wrap">
            <h2 id="rx-cta-heading" className="rx-cta__title">
              Este es solo un ejemplo. Tu ruta será <span className="rx-cta__underline">única</span>, como tu viaje.
            </h2>
            <p className="rx-cta__text">
              Si te gusta la idea, la adaptamos a tus días, tu estilo y tus prioridades. Sin relleno y con lógica de ruta.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
