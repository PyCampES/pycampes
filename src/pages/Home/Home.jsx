import { Link } from "react-router-dom";
import Button from "../../components/Button/Button";
import CTA from "../../components/CTA/CTA";
import EditionsRow from "../../components/EditionsRow/EditionsRow";
import NewsletterForm from "../../components/NewsletterForm/NewsletterForm";
import {
  iconArrowRight,
  iconCalendar,
  logoPythonEspana,
  logoArgentinaEnPython,
  logoEuroPython,
  editionPhotoFiles,
  photoBoard2023,
  photoWhiteboard2023,
  photoDemo2024,
  photoSelfie2026,
  photoSelfieCircle2022,
  photoSharedTable2024,
  photoGroup,
} from "../../assets";
import { edition } from "../../data/edition";
import { editions } from "../../data/editions";
import "./Home.css";

// A photo of a past edition's page: editions/<year>/<NN>.webp (see
// src/data/editions.js).
const editionPhoto = (year, number) =>
  editionPhotoFiles[`./images/editions/${year}/${number}.webp`];

// Repositories created at past editions, for "N ediciones, y contando"
const projectCount = editions.reduce(
  (total, item) => total + item.projects.length,
  0
);

// What the PyCamp is not, crossed out: the first things people compare it to
const notThis = [
  { name: "Conferencia", text: "No hay charlas ni ponentes." },
  {
    name: "Hackathon",
    text: "No hay jurado ni prisas: se programa por gusto.",
  },
  {
    name: "Curso",
    text: "Se aprende programando al lado de otras personas, no en un aula.",
  },
];

function Home() {
  // "¿Qué es el PyCamp?", told as the steps of an edition, with real photos.
  const steps = [
    {
      photo: editionPhoto("2023", "02"),
      alt: "Selfie de participantes en el autobús",
      title: "Llegamos en el PyBus",
      description:
        "Salimos juntos desde la ciudad. Las presentaciones empiezan en el autobús.",
    },
    {
      photo: photoBoard2023,
      alt: "Un participante pega un pósit en el tablero de proyectos",
      title: "Armamos el tablero",
      description:
        "Quien quiere propone su idea antes de llegar, y el primer día votamos en qué proyectos estar.",
    },
    {
      photo: photoWhiteboard2023,
      alt: "Un participante explica un diseño en una pizarra al aire libre",
      title: "Programamos en grupo",
      description:
        "Mañana y tarde, en equipos pequeños. Puedes cambiar de proyecto cuando quieras.",
    },
    {
      photo: photoSharedTable2024,
      alt: "Participantes comiendo juntos en una mesa larga",
      title: "Comemos (mucho) juntos",
      description:
        "Desayuno, comida, merienda y cena en la misma mesa. Ahí se hacen los amigos.",
    },
    {
      photo: editionPhoto("2022", "07"),
      alt: "Partida de ping pong al atardecer",
      title: "Y no todo es código",
      description:
        "Ping pong, paseos por el bosque, juegos de mesa y charlas hasta tarde.",
    },
    {
      photo: photoDemo2024,
      alt: "Un equipo posa frente a la pantalla de su proyecto",
      title: "Demo final",
      description:
        "El último día cada equipo enseña lo que hizo, y votamos el mejor proyecto.",
    },
  ];

  // "¿Vienes sin conocer a nadie?": what makes sharing a house with ~30
  // strangers easy.
  // What people who came wrote about it, in their own words (the English
  // ones translated). Each links to the whole post, also listed in /press.
  const testimonials = [
    {
      quote:
        "Al principio, la idea de pasar un finde en el campo haciendo proyectos no me llamaba demasiado, pero me animé y fui. ¡Un gran acierto! 100% repito el año que viene.",
      author: "Javier Alonso Silva",
      year: "2025",
      url: "https://www.linkedin.com/posts/javinator9889_qu%C3%A9-grande-experiencia-la-pycamp-de-este-activity-7325200547987222528-m8fa",
    },
    {
      quote:
        "La gente era ambiciosa, pero en compartir lo que sabía y en ayudar a quien se atascaba. Muy ambiciosa… en ser amable.",
      author: "Fabrizio Damicelli",
      year: "2026",
      url: "https://fabridamicelli.com/posts/pycamp-2026.html",
      translated: true,
    },
    {
      quote:
        "La gente es muy colaborativa y está dispuesta a ayudar. Si te gusta Python y quieres contribuir a proyectos open source, este es tu evento.",
      author: "Laysa Uchoa",
      year: "2022",
      url: "https://dev.to/laysauchoa/pycamp-2022-going-camping-without-bugs-1ih1",
      translated: true,
    },
  ];

  const reassurances = [
    {
      title: "Habitaciones compartidas, repartidas por la organización.",
      text: "Puedes pedir una habitación de solo mujeres y, si roncas o duermes con el sueño ligero, nos avisas y lo tenemos en cuenta.",
    },
    {
      title: "No hace falta ser experto.",
      text: "Con lo básico de Python aprovechas el PyCamp; nadie viene a dar clase ni a examinarte.",
    },
    {
      title: "Vas a tu ritmo.",
      text: "Ningún slot es obligatorio: si te apetece salir a caminar o echarte una siesta, adelante.",
    },
    {
      title: "Hay código de conducta.",
      text: (
        <>
          Lo repasamos al empezar, y puedes hablar con la organización en
          cualquier momento. <Link to="/diversity">Léelo aquí</Link>.
        </>
      ),
    },
  ];

  const sponsors = [
    {
      category: "Organiza",
      name: "Python España",
      logo: logoPythonEspana,
      url: "https://es.python.org/",
    },
    {
      category: "Colabora",
      name: "Argentina en Python",
      logo: logoArgentinaEnPython,
      url: "https://argentinaenpython.com/",
    },
    {
      category: "Sponsor",
      name: "EuroPython Society",
      logo: logoEuroPython,
      url: "https://www.europython-society.org/",
    },
  ];

  return (
    <div className="home">
      <main>
        <section className="page-fade hero">
          <div className="container hero-container">
            <div className="hero-content">
              <p className="hero-eyebrow">PyCamp España</p>
              <h1 className="hero-title">
                Código, naturaleza
                <br />
                <span className="highlight">y buena gente</span>
              </h1>
              <p className="hero-description">
                Sin charlas ni ponentes: traemos ideas, formamos equipos y
                programamos juntos. Y cuando no programamos, comidas largas,
                juegos de mesa, paseos y sobremesas hasta tarde.
              </p>
              <ul className="hero-facts">
                <li>
                  <strong>4 días</strong> y 3 noches
                </li>
                <li>
                  <strong>~30</strong> personas
                </li>
                <li>
                  <strong>Todo incluido</strong>
                </li>
                <li>
                  <strong>Todos los niveles</strong>
                </li>
              </ul>

              <div className="hero-buttons">
                <Button
                  variant="primary"
                  to="/event"
                  icon={
                    <img src={iconArrowRight} alt="" width="24" height="24" />
                  }
                >
                  Descubre el próximo PyCamp
                </Button>
                <Button variant="secondary" to="/#que-es">
                  ¿Cómo funciona?
                </Button>
              </div>
            </div>

            <div className="hero-image">
              {/* The largest image on first load: fetch it before the rest */}
              <img
                src={photoGroup}
                alt="PyCamp en acción"
                width="1200"
                height="780"
                fetchPriority="high"
              />
              {/* Says at a glance that the next edition has a date */}
              {edition.dates && (
                <Link to="/event" className="hero-next">
                  <span className="hero-next-icon">
                    <img src={iconCalendar} alt="" />
                  </span>
                  <span>
                    <span className="hero-next-label">Próxima edición</span>
                    <strong>{edition.dates}</strong>
                    <span className="hero-next-place">{edition.venue}</span>
                  </span>
                  <img
                    src={iconArrowRight}
                    alt=""
                    className="hero-next-arrow"
                  />
                </Link>
              )}
            </div>
          </div>
        </section>

        <section className="about">
          <div className="container about-container">
            <p className="eyebrow">¿Qué es el PyCamp?</p>
            <h2 id="que-es" className="about-title">
              Programar juntos{" "}
              <span className="highlight">en la naturaleza</span>
            </h2>
            <p className="about-subtitle">
              Un fin de semana largo en una casa rural donde cada quien propone
              un proyecto y el resto se suma al que le apetece.
            </p>

            <ul className="not-this">
              {notThis.map((item) => (
                <li key={item.name}>
                  <span className="not-this-mark" aria-hidden="true">
                    ✕
                  </span>
                  <div>
                    <h3>
                      <s>{item.name}</s>
                    </h3>
                    <p>{item.text}</p>
                  </div>
                </li>
              ))}
            </ul>

            <ol className="steps-grid">
              {steps.map((step, index) => (
                <li
                  key={step.title}
                  id={`paso-${index + 1}`}
                  className="step-card"
                >
                  <img src={step.photo} alt={step.alt} loading="lazy" />
                  <span className="step-number">Paso {index + 1}</span>
                  <h3 className="step-title">{step.title}</h3>
                  <p className="step-description">{step.description}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="strangers">
          <div className="container strangers-container">
            <div className="strangers-photos">
              <img
                src={photoSelfie2026}
                alt="Selfie de tres participantes al aire libre"
                loading="lazy"
                // keep both faces in the part this photo shows behind the other one
                style={{ objectPosition: "90% center" }}
              />
              <img
                src={photoSelfieCircle2022}
                alt="Selfie de un grupo en círculo, mirando al cielo entre los árboles"
                loading="lazy"
              />
            </div>
            <div className="strangers-text">
              <h2 id="sin-conocer-a-nadie" className="strangers-title">
                <span className="strangers-title-line">
                  ¿Vienes sin conocer a nadie?
                </span>{" "}
                <span className="strangers-title-line highlight">
                  Como casi todos.
                </span>
              </h2>
              <p className="strangers-lead">
                Compartir casa con 30 personas que no conoces suena raro. A las
                pocas horas deja de serlo: el formato está pensado para eso.
              </p>
              <ul className="strangers-list">
                {reassurances.map((item) => (
                  <li key={item.title}>
                    <strong>{item.title}</strong> {item.text}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="testimonials">
          <div className="container">
            <h2 id="lo-que-cuentan" className="about-title">
              Lo cuentan <span className="highlight">quienes han venido</span>
            </h2>
            <ul className="testimonials-list">
              {testimonials.map((item) => (
                <li key={item.author}>
                  <blockquote>{item.quote}</blockquote>
                  <p>
                    <strong>{item.author}</strong>
                    PyCamp {item.year}
                    {item.translated && " (traducido del inglés)"} ·{" "}
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Leer entero
                    </a>
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="home-editions">
          <div className="container">
            <div className="home-editions-head">
              <div>
                <p className="eyebrow home-editions-eyebrow">Desde 2022</p>
                <h2 id="ediciones" className="home-editions-title">
                  {editions.length} ediciones,{" "}
                  <span className="home-editions-highlight">y contando</span>
                </h2>
              </div>
              <dl className="home-editions-stats">
                <div>
                  <dt>personas cada año</dt>
                  <dd>~30</dd>
                </div>
                <div>
                  <dt>proyectos en GitHub</dt>
                  <dd>{projectCount}+</dd>
                </div>
                <div>
                  <dt>ponentes</dt>
                  <dd>0</dd>
                </div>
              </dl>
            </div>

            <EditionsRow editions={editions} />

            <Link to="/previous-editions" className="home-editions-all">
              Ver todas las ediciones
              <img src={iconArrowRight} alt="" />
            </Link>
          </div>
        </section>

        <NewsletterForm />

        <section className="sponsors">
          <div className="container">
            <h2 id="comunidad" className="about-title">
              Hecho por la <span className="highlight">comunidad</span>
            </h2>
            <p className="about-subtitle">
              El PyCamp es un evento sin ánimo de lucro: lo organizan
              voluntarios y existe gracias a estas comunidades.
            </p>
            <ul className="sponsors-list">
              {sponsors.map((sponsor) => (
                <li key={sponsor.name}>
                  <a
                    className="sponsor"
                    href={sponsor.url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span className="sponsor-label">{sponsor.category}</span>
                    <img src={sponsor.logo} alt="" loading="lazy" />
                    <span className="sponsor-name">{sponsor.name}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <CTA
          id="apuntate"
          title="¿Te apuntas al próximo PyCamp?"
          description={
            <>
              Descubre las fechas, el lugar y todo lo que incluye la próxima
              edición.
              <br />
              Si tienes dudas, las respondemos en las preguntas frecuentes.
            </>
          }
          primaryButton={{
            text: "Ver próximo PyCamp",
            to: "/event",
          }}
          secondaryButton={{
            text: "Preguntas frecuentes",
            to: "/faqs",
          }}
        />
      </main>
    </div>
  );
}

export default Home;
