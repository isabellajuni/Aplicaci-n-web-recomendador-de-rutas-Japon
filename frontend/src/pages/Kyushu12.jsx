// src/pages/Kyushu12.jsx
import "./rutas.css";

import heroImg from "../assets/Kyushu/kyushu.jpg";
import kagoshimaImg from "../assets/Kyushu/kagoshima.jpg";
import sakurajimaImg from "../assets/Kyushu/sakurajima.jpg";
import ibusukiImg from "../assets/Kyushu/ibusuki.jpg";
import kirishimaImg from "../assets/Kyushu/kirishima.jpg";
import takachihoImg from "../assets/Kyushu/Takachiho.jpg";
import asoImg from "../assets/Kyushu/aso.jpg";
import kurokawaImg from "../assets/Kyushu/Kurokawa Onsen.jpg";
import nagasakiImg from "../assets/Kyushu/Nagasaki.jpg";
import unzenImg from "../assets/Kyushu/Unzen.jpg";
import yufuinImg from "../assets/Kyushu/Yufuin.jpg";
import beppuImg from "../assets/Kyushu/Beppu.jpg";
import oitaImg from "../assets/Kyushu/oita.jpg";

const days = [
  {
    day: 1,
    line2: "Kagoshima (llegada)",
    img: kagoshimaImg,
    text: (
      <>
        Empiezas en <strong>Kagoshima</strong>, con el volcán <strong>Sakurajima</strong> marcando el horizonte. Día
        suave para aterrizar: paseo por el waterfront, primeras vistas al humo volcánico y un toque de historia en
        <strong> Sengan-en</strong>. Noche ideal para probar cocina local y entrar en el ritmo del sur, sin prisas.
      </>
    ),
  },
  {
    day: 2,
    line2: "Sakurajima (volcán y miradores)",
    img: sakurajimaImg,
    text: (
      <>
        Cruzar en ferry ya pone en contexto: estás frente a uno de los volcanes más activos del país. Recorres
        <strong> Sakurajima</strong> entre coladas de lava, miradores y caminos sencillos con sensación “fin del mundo”.
        Vuelta a Kagoshima al atardecer y, si apetece, baño termal con vistas al volcán.
      </>
    ),
  },
  {
    day: 3,
    line2: "Ibusuki (onsen de arena)",
    img: ibusukiImg,
    text: (
      <>
        Día diferente y muy Kyūshū: <strong>Ibusuki</strong> y su famoso <strong>sunamushi onsen</strong>, donde te
        entierran en arena volcánica caliente frente al mar. El plan es desconexión total: ritmo lento, costa y
        recuperación. Perfecto para equilibrar el viaje antes de montaña.
      </>
    ),
  },
  {
    day: 4,
    line2: "Kirishima (bosques y santuarios)",
    img: kirishimaImg,
    text: (
      <>
        Subes a la zona montañosa de <strong>Kirishima</strong>, con aire fresco, niebla suave y paisajes verdes. Visitas
        el santuario <strong>Kirishima-jingū</strong> y, según energía, paseo entre lagos y senderos fáciles. Noche de
        ryokan con onsen rodeado de bosque: Japón clásico en versión sur.
      </>
    ),
  },
  {
    day: 5,
    line2: "Takachiho (garganta y leyendas)",
    img: takachihoImg,
    text: (
      <>
        Cambio de escenario hacia <strong>Takachiho</strong>, lugar de mitos y naturaleza vertical. Paseo por la
        <strong> Garganta de Takachiho</strong> y, si el tiempo acompaña, barca entre paredes de roca y cascadas. Es un
        día muy visual y con atmósfera especial, de esos que se recuerdan.
      </>
    ),
  },
  {
    day: 6,
    line2: "Monte Aso (caldera volcánica)",
    img: asoImg,
    text: (
      <>
        Llegas a la inmensa caldera del <strong>Monte Aso</strong>. Paisajes abiertos, praderas y sensación de escala
        gigante. Si el acceso al cráter está permitido, te asomas al corazón volcánico; si no, miradores y rutas suaves
        igualmente brutales. Día de naturaleza “grande” sin complicaciones.
      </>
    ),
  },
  {
    day: 7,
    line2: "Kurokawa Onsen (ryokan)",
    img: kurokawaImg,
    text: (
      <>
        Uno de los pueblos termales más bonitos de Japón: <strong>Kurokawa Onsen</strong>. Se recorre a pie entre puentes,
        madera y vapor. Día para vivir el onsen como se debe: baños al aire libre, cena tranquila y paseo nocturno con
        faroles. Experiencia auténtica y muy cuidada.
      </>
    ),
  },
  {
    day: 8,
    line2: "Unzen (infiernos termales)",
    img: unzenImg,
    text: (
      <>
        Cruzas hacia la península de Shimabara para llegar a <strong>Unzen</strong>, con su paisaje geotérmico humeante.
        Caminas por los “infiernos” termales entre vapor, olor a azufre y tierra caliente. Tiene un punto dramático y muy
        japonés, ideal para variar del verde y la montaña.
      </>
    ),
  },
  {
    day: 9,
    line2: "Nagasaki",
    img: nagasakiImg,
    text: (
      <>
        Día completo en <strong>Nagasaki</strong>, ciudad portuaria con identidad propia. Historia, miradores y paseos por
        barrios que mezclan influencias japonesas y extranjeras. Es un contraste perfecto con la naturaleza de los días
        anteriores: más urbano, más cultural, pero con ritmo tranquilo.
      </>
    ),
  },
  {
    day: 10,
    line2: "Yufuin (pueblo y lago)",
    img: yufuinImg,
    text: (
      <>
        Te mueves hacia el interior para llegar a <strong>Yufuin</strong>, un pueblo pequeño con encanto artístico.
        Paseo por calles tranquilas, cafés y galerías, con el monte al fondo. Al atardecer, el <strong>lago Kinrin</strong>
        tiene ese punto de calma que encaja perfecto antes del cierre termal.
      </>
    ),
  },
  {
    day: 11,
    line2: "Beppu (geotermia y onsen)",
    img: beppuImg,
    text: (
      <>
        Últimos baños por todo lo alto en <strong>Beppu</strong>, el gran reino termal de Kyūshū. “Infiernos” de colores,
        vapor por todas partes y opciones de baño para todos los gustos. Si te apetece, puedes hacerlo suave (miradores +
        onsen) o más completo con varias zonas geotérmicas.
      </>
    ),
  },
  {
    day: 12,
    line2: "Salida (Oita / regreso)",
    img: oitaImg,
    text: (
      <>
        Día de cierre sin estrés. Dependiendo de tu conexión, salida por <strong>Oita</strong> o traslado cómodo a tu punto
        de vuelta. Último paseo, desayuno con calma y ese “final redondo” de ruta que no termina corriendo.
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

export default function Kyushu12() {
  return (
    <main className="rx-itinerary">
      {/* HERO */}
      <header className="rx-hero">
        <img className="rx-hero__img" src={heroImg} alt="" />
        <div className="rx-hero__shade" />
        <div className="rx-hero__inner">
          <div className="rx-wrap">
            <h1 className="rx-hero__title">Kyūshū en 12 días</h1>
            <p className="rx-hero__subtitle">
              Volcanes, onsen y ciudades con carácter: del sur de Kagoshima a Nagasaki y el corazón termal de Beppu.
            </p>
            <p className="rx-hero__meta">Ruta ejemplo · adaptable a tu estilo</p>
          </div>
        </div>
      </header>

      {/* INTRO */}
      <section className="rx-intro" aria-label="Introducción">
        <div className="rx-wrap">
          <div className="rx-intro__wrap">
            <p className="rx-intro__p">
              Descubre Kyūshū a tu ritmo con una ruta de <strong>12 días</strong> pensada para mezclar{" "}
              <strong>naturaleza volcánica, onsen de verdad y cultura local</strong>. Desde Kagoshima y Sakurajima hasta
              Nagasaki, pasando por gargantas, calderas gigantes y pueblos termales con estética tradicional.
            </p>
            <p className="rx-intro__p">
              Este itinerario es un punto de partida. Podemos adaptarlo a tus <strong>intereses</strong>, a tu{" "}
              <strong>ritmo</strong> y a la forma en la que viajas — en pareja, con amigos, en familia o en solitario —
              para que todo encaje sin forzar y cada día tenga sentido.
            </p>
          </div>
        </div>
      </section>

      {/* SLOGAN */}
      <section className="rx-slogan" aria-label="Slogan">
        <div className="rx-wrap">
          <p className="rx-slogan__text">Tú eliges. Nosotros lo diseñamos.</p>
        </div>
      </section>

      {/* GRID */}
      <section className="rx-wrap rx-grid" aria-label="Itinerario día a día">
        {days.map((d) => (
          <DayCard key={d.day} {...d} />
        ))}
      </section>

      {/* CTA */}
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
