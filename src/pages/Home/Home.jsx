import { Link } from "react-router-dom";
import Button from "../../components/Button/Button";
import CTA from "../../components/CTA/CTA";
import Icon from "../../components/Icon/Icon";
import NewsletterForm from "../../components/NewsletterForm/NewsletterForm";
import PageMeta from "../../components/PageMeta";
import SectionHead from "../../components/SectionHead";
import {
  logoPythonEspana,
  logoArgentinaEnPython,
  logoEuroPython,
  editionPhotoFiles,
  photoBoard2023,
  photoWhiteboard2023,
  photoDemo2024,
  photoSelfie2026,
  photoSharedTable2024,
} from "../../assets";
import { edition } from "../../data/edition";
import { editions } from "../../data/editions";
import "./Home.css";

const groupPhoto = `${import.meta.env.BASE_URL}images/pycamp-group-photo.jpg`;

// A photo of a past edition's page: editions/<year>/<NN>.webp (see
// src/data/editions.js).
const editionPhoto = (year, number) =>
  editionPhotoFiles[`./images/editions/${year}/${number}.webp`];

// What the PyCamp is not, crossed out: the first thing people compare it to.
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

// "Así es un PyCamp", told as the steps of an edition, with real photos.
const steps = [
  {
    photo: editionPhoto("2023", "02"),
    alt: "Selfie de participantes en el autobús",
    title: "Llegamos en el PyBus",
    text: "Salimos juntos desde la ciudad. Las presentaciones empiezan en el autobús.",
  },
  {
    photo: photoBoard2023,
    alt: "Un participante pega un pósit en el tablero de proyectos",
    title: "Armamos el tablero",
    text: "Quien quiere propone su idea y cada persona vota en qué proyectos quiere estar.",
  },
  {
    photo: photoWhiteboard2023,
    alt: "Un participante explica un diseño en una pizarra al aire libre",
    title: "Programamos en grupo",
    text: "Mañana y tarde, en equipos pequeños. Puedes cambiar de proyecto cuando quieras.",
  },
  {
    photo: photoSharedTable2024,
    alt: "Participantes comiendo juntos en una mesa larga",
    title: "Comemos (mucho) juntos",
    text: "Desayuno, comida, merienda y cena en la misma mesa. Ahí se hacen los amigos.",
  },
  {
    photo: editionPhoto("2022", "07"),
    alt: "Partida de ping pong al atardecer",
    title: "Y no todo es código",
    text: "Ping pong, paseos por el bosque, juegos de mesa y charlas hasta tarde.",
  },
  {
    photo: photoDemo2024,
    alt: "Un equipo posa frente a la pantalla de su proyecto",
    title: "Demo final",
    text: "El último día cada equipo enseña lo que hizo, y votamos el mejor proyecto.",
  },
];

// "¿Vienes sin conocer a nadie?": what makes sharing a house with ~30
// strangers easy.
const reassurances = [
  {
    title: "Habitaciones compartidas, repartidas por la organización.",
    text: "Si roncas o duermes con el sueño ligero, nos avisas y lo tenemos en cuenta.",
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
        cualquier momento.{" "}
        <Link to="/diversity" className="link">
          Léelo aquí
        </Link>
        .
      </>
    ),
  },
];

const community = [
  {
    role: "Organiza",
    name: "Python España",
    logo: logoPythonEspana,
    url: "https://es.python.org/",
  },
  {
    role: "Colabora",
    name: "Argentina en Python",
    logo: logoArgentinaEnPython,
    url: "https://argentinaenpython.com/",
  },
  {
    role: "Sponsor",
    name: "EuroPython Society",
    logo: logoEuroPython,
    url: "https://www.europython-society.org/",
  },
];

const projectCount = editions.reduce(
  (total, item) => total + (item.projects?.length ?? 0),
  0
);

function Home() {
  return (
    <>
      <PageMeta description="Cuatro días programando proyectos open source con la comunidad Python, en una casa rural y con todo incluido. Sin charlas ni ponentes." />

      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-text">
            <p className="eyebrow">PyCamp España</p>
            <h1>
              Código, naturaleza
              <br />
              <span className="highlight">y buena gente</span>
            </h1>
            <p className="hero-lead">
              Sin charlas ni ponentes: traemos ideas, formamos equipos y
              programamos juntos. Y cuando no programamos, comidas largas,
              juegos de mesa, paseos y sobremesas hasta tarde.
            </p>
            <ul className="chips" role="list">
              <li className="chip">4 días y 3 noches</li>
              <li className="chip">~30 personas</li>
              <li className="chip">Todo incluido</li>
              <li className="chip">Todos los niveles</li>
            </ul>
            <div className="buttons">
              <Button to="/event" size="lg" arrow>
                Descubre el PyCamp {edition.year}
              </Button>
              <Button href="#que-es" variant="secondary" size="lg">
                ¿Cómo funciona?
              </Button>
            </div>
          </div>

          <div className="hero-media">
            <img
              src={groupPhoto}
              alt="Foto de grupo de una edición del PyCamp, todos sonriendo al aire libre"
              className="photo"
              fetchPriority="high"
            />
            {edition.dates && (
              <Link to="/event" className="hero-next">
                <span className="hero-next-icon">
                  <Icon name="calendar" />
                </span>
                <span>
                  <span className="hero-next-label">Próxima edición</span>
                  <strong>{edition.datesShort}</strong>
                  <span className="hero-next-place">
                    {edition.venue}, {edition.venueCity}
                  </span>
                </span>
                <Icon name="arrow" size={20} />
              </Link>
            )}
          </div>
        </div>
      </section>

      <section className="section" id="que-es" aria-labelledby="que-es-title">
        <div className="container">
          <SectionHead
            id="que-es-title"
            eyebrow="¿Qué es el PyCamp?"
            title={
              <>
                Un fin de semana largo para{" "}
                <span className="highlight">programar juntos</span>
              </>
            }
            lead="En una casa rural, cada quien propone un proyecto open source y el resto se suma al que le apetece. Se parece a pocas cosas:"
          />

          <ul className="not-this" role="list">
            {notThis.map((item) => (
              <li key={item.name} className="card reveal">
                <span className="not-this-name">
                  <s>{item.name}</s>
                </span>
                <p>{item.text}</p>
              </li>
            ))}
          </ul>

          <h3 className="steps-title">Así es un PyCamp, paso a paso</h3>
          <ol className="steps" role="list">
            {steps.map((step, index) => (
              <li key={step.title} className="step reveal">
                <img
                  src={step.photo}
                  alt={step.alt}
                  className="photo"
                  loading="lazy"
                />
                <p className="eyebrow">Paso {index + 1}</p>
                <h4>{step.title}</h4>
                <p className="muted">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section
        className="section section-alt"
        aria-labelledby="sin-conocer-title"
      >
        <div className="container strangers">
          <div className="strangers-photos" aria-hidden="true">
            <img src={editionPhoto("2024", "06")} alt="" loading="lazy" />
            <img
              src={photoSelfie2026}
              alt=""
              loading="lazy"
              // keep the three faces, on the right of the photo, in the crop
              style={{ objectPosition: "75% center" }}
            />
          </div>
          <div className="strangers-text">
            <h2 id="sin-conocer-title" className="strangers-title">
              <span>¿Vienes sin conocer a nadie?</span>{" "}
              <span className="highlight">Como casi todos.</span>
            </h2>
            <p className="lead">
              Compartir casa con 30 personas que no conoces suena raro. A las
              pocas horas deja de serlo: el formato está pensado para eso.
            </p>
            <ul className="checklist" role="list">
              {reassurances.map((item) => (
                <li key={item.title}>
                  <Icon name="check" />
                  <p>
                    <strong>{item.title}</strong> {item.text}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section
        className="section section-dark"
        aria-labelledby="ediciones-title"
      >
        <div className="container">
          <div className="editions-head">
            <SectionHead
              id="ediciones-title"
              eyebrow="Desde 2022"
              title={
                <>
                  {editions.length} ediciones,{" "}
                  <span className="highlight">y contando</span>
                </>
              }
            />
            <dl className="stats">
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

          <ul className="edition-strip" role="list">
            {editions.map((item) => (
              <li key={item.year}>
                <Link
                  to={`/previous-editions/${item.year}`}
                  className="edition-tile"
                >
                  <img src={item.cover} alt="" loading="lazy" />
                  <span className="edition-tile-year">{item.year}</span>
                  <span className="edition-tile-place">{item.location}</span>
                </Link>
              </li>
            ))}
          </ul>
          <Button to="/previous-editions" variant="light" arrow>
            Ver todas las ediciones
          </Button>
        </div>
      </section>

      <NewsletterForm />

      <section
        className="section section-alt"
        aria-labelledby="comunidad-title"
      >
        <div className="container">
          <SectionHead
            center
            id="comunidad-title"
            title={
              <>
                Hecho por la <span className="highlight">comunidad</span>
              </>
            }
            lead="El PyCamp es un evento sin ánimo de lucro: lo organizan voluntarios y existe gracias a estas comunidades."
          />
          <ul className="community" role="list">
            {community.map((item) => (
              <li key={item.name}>
                <a href={item.url} target="_blank" rel="noopener noreferrer">
                  <span className="eyebrow">{item.role}</span>
                  <img src={item.logo} alt="" />
                  <span className="community-name">{item.name}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CTA
        title={`¿Te apuntas al PyCamp ${edition.year}?`}
        text="Fechas, lugar, precio y todo lo que incluye la entrada, en una sola página. Y si te queda alguna duda, la respondemos en las preguntas frecuentes."
        photo={editionPhoto("2026", "01")}
      >
        <Button to="/event" arrow>
          Ver el PyCamp {edition.year}
        </Button>
        <Button to="/faqs" variant="secondary">
          Preguntas frecuentes
        </Button>
      </CTA>
    </>
  );
}

export default Home;
