// src/pages/Hokkaido7.jsx
import "./rutas.css";

import heroImg from "../assets/Hokkaido/hokkaido.jpg";
import sapporoImg from "../assets/Hokkaido/sapporo.jpg";
import sapporo2Img from "../assets/Hokkaido/sapporo2.jpg";
import otaruImg from "../assets/Hokkaido/Otaru.jpg";
import furanoBieiImg from "../assets/Hokkaido/FuranoBiei.jpg";
import daisetsuzanImg from "../assets/Hokkaido/Daisetsuzan.jpg";
import asahikawaImg from "../assets/Hokkaido/Asahikawa.jpg";
import jozankeiImg from "../assets/Hokkaido/Jozankei.jpg";

const days = [
  {
    day: 1,
    line2: "Sapporo (llegada)",
    img: sapporoImg,
    text: (
      <>
        Aterrizas en <strong>Sapporo</strong>, una ciudad amplia y cómoda para empezar Hokkaidō sin prisas. Dejas el
        equipaje y sales a un primer paseo suave por <strong>Odori Park</strong> y el centro, con tiempo para comprar lo
        básico (tarjeta, snacks, lo que te falte). Para cerrar, cena fácil en <strong>Susukino</strong>: ramen miso o
        algo de marisco local para entrar en modo norte.
      </>
    ),
  },
  {
    day: 2,
    line2: "Otaru (excursión costera)",
    img: otaruImg,
    text: (
      <>
        Excursión corta a <strong>Otaru</strong>, el plan perfecto para un día bonito sin logística pesada. Paseas por el
        canal, antiguos almacenes y calles con aire retro. Si te apetece, picoteo de dulces y productos locales, y un
        rato de costa con calma. Vuelta a Sapporo a media tarde para descansar y cenar sin correr.
      </>
    ),
  },
  {
    day: 3,
    line2: "Furano & Biei (paisaje rural)",
    img: furanoBieiImg,
    text: (
      <>
        Te mueves hacia el interior para ver el Hokkaidō más abierto: colinas suaves, carreteras panorámicas y aire
        limpio. <strong>Biei</strong> y <strong>Furano</strong> son el día “postal”: campos (lavanda en verano), miradores
        y paradas cortas sin plan rígido. Ideal para conducir tranquilo, hacer fotos y sentir el ritmo rural de la isla.
      </>
    ),
  },
  {
    day: 4,
    line2: "Daisetsuzan (naturaleza suave)",
    img: daisetsuzanImg,
    text: (
      <>
        Entras en el corazón montañoso de la isla: <strong>Daisetsuzan</strong>. La idea no es matarse a caminar, sino
        disfrutarlo en modo accesible: teleférico, miradores y senderos cortos si apetece. Paisaje volcánico, bosque y
        sensación de “norte auténtico”. Remate perfecto con un onsen por la tarde si tienes alojamiento cerca.
      </>
    ),
  },
  {
    day: 5,
    line2: "Asahikawa (pausa urbana)",
    img: asahikawaImg,
    text: (
      <>
        Día de transición cómodo en <strong>Asahikawa</strong>, para bajar una marcha sin perder interés. Paseo por el
        centro, cafés, tiendas locales y comida caliente (Asahikawa ramen si te apetece). Es un día pensado para recargar
        y no encadenar naturaleza intensa todos los días.
      </>
    ),
  },
  {
    day: 6,
    line2: "Jozankei Onsen (descanso)",
    img: jozankeiImg,
    text: (
      <>
        Regresas hacia Sapporo con parada en <strong>Jozankei</strong>, un valle termal rodeado de bosque a muy poca
        distancia de la ciudad. Aquí el plan es sencillo: paseo junto al río, aire puro y <strong>onsen</strong> con
        calma. Un cierre perfecto para el viaje: descanso real antes del último día.
      </>
    ),
  },
  {
    day: 7,
    line2: "Sapporo (cierre y salida)",
    img: sapporo2Img,
    text: (
      <>
        Último día sin estrés. Desayuno tranquilo, mercado si te apetece (tipo Nijo), compras finales y un paseo corto por
        la ciudad antes de la salida. Ruta redonda y realista: mucho Hokkaidō sin distancias imposibles.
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

export default function Hokkaido7() {
  return (
    <main className="rx-itinerary">
     
      <header className="rx-hero">
        <img className="rx-hero__img" src={heroImg} alt="" />
        <div className="rx-hero__shade" />
        <div className="rx-hero__inner">
          <div className="rx-wrap">
            <h1 className="rx-hero__title">Hokkaidō en 7 días</h1>
            <p className="rx-hero__subtitle">
              Ruta equilibrada por el norte: Sapporo, costa tranquila, paisaje rural y montaña, cerrando con onsen.
            </p>
            <p className="rx-hero__meta">Ruta ejemplo · adaptable a tu estilo</p>
          </div>
        </div>
      </header>

      
      <section className="rx-intro" aria-label="Introducción">
        <div className="rx-wrap">
          <div className="rx-intro__wrap">
            <p className="rx-intro__p">
              Descubre Hokkaidō a tu ritmo con una ruta de <strong>7 días</strong> pensada para disfrutar del norte sin
              prisas ni traslados imposibles. Combina <strong>ciudad cómoda, naturaleza abierta y descanso termal</strong>,
              con paradas muy fotogénicas y un ritmo que se siente ligero.
            </p>
            <p className="rx-intro__p">
              Este itinerario es un punto de partida. Podemos ajustarlo a tus <strong>intereses</strong>, a tu{" "}
              <strong>ritmo</strong> y a la forma en la que viajas — en pareja, con amigos, en familia o en solitario —
              para que el viaje fluya con lógica y te encaje de verdad.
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
              Si te gusta la idea, la ajustamos a tus días, tu estilo y tus prioridades. Sin relleno y con lógica de ruta.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
