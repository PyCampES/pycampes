import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import Button from "../../components/Button/Button";
import CTA from "../../components/CTA/CTA";
import Icon from "../../components/Icon/Icon";
import NewsletterForm from "../../components/NewsletterForm/NewsletterForm";
import PageMeta from "../../components/PageMeta";
import PhotoGallery from "../../components/PhotoGallery/PhotoGallery";
import SectionHead from "../../components/SectionHead";
import {
  editionPhotoFiles,
  photoBreakfast2024,
  photoLunch2024,
  photoAfternoonHack2023,
  photoBoardGames2022,
} from "../../assets";
import { edition } from "../../data/edition";
import { useRegistrationForm } from "../../hooks/useRegistration";
import "./Event.css";

// The page of the edition being organized. Its data is in
// src/data/edition.js: while edition.dates is null, the page only says that
// the next edition is being prepared.

// "Un día en el PyCamp": the schedule of a typical day (as in the FAQs), each
// part with a photo from a past edition.
const daySchedule = [
  {
    time: "08:00",
    title: "Desayuno",
    text: "Cada quien a su ritmo, café en mano.",
    photo: photoBreakfast2024,
    alt: "Pan, fruta y yogures en la mesa del desayuno",
  },
  {
    time: "10:00",
    title: "Hack de mañana",
    text: "Cada proyecto tiene su slot en el tablero. Te sumas al que quieras.",
    photo: editionPhotoFiles["./images/editions/2026/08.webp"],
    alt: "Un grupo alrededor de un portátil",
  },
  {
    time: "13:00",
    title: "Comida",
    text: "Todos en la misma mesa. Ideal para conocer a quien aún no conoces.",
    photo: photoLunch2024,
    alt: "Participantes sonriendo en una mesa larga del comedor",
  },
  {
    time: "14:30",
    title: "Hack de tarde",
    text: "Bloques largos, con merienda y algún paseo por el bosque.",
    photo: photoAfternoonHack2023,
    alt: "Participantes programando en una mesa al aire libre",
  },
  {
    time: "21:00",
    title: "Cena y noche",
    text: "Juegos de mesa, karaoke de charlas, sobremesas y hack nocturno para quien tenga energía.",
    photo: photoBoardGames2022,
    alt: "Una partida de un juego de mesa con fichas sobre la mesa",
  },
];

const bookingSteps = [
  ["Rellenas el formulario", "de inscripción: tus datos, alergias…"],
  [
    "Te enviamos un código por email",
    "para comprar la entrada. Tienes 7 días.",
  ],
  [
    "Compras la entrada",
    "con ese código. Puedes pedir factura si la necesitas.",
  ],
  ["Antes del evento", "te escribimos con el horario del PyBus y qué llevar."],
];

// The FAQs people ask most before booking, by id (see Faqs.jsx).
const quickFaqs = [
  ["sin-conocer-a-nadie", "Voy sin conocer a nadie, ¿es raro?"],
  ["habitaciones", "¿Cómo son las habitaciones?"],
  ["publico", "¿Qué nivel de Python hace falta?"],
  ["algunos-dias", "¿Puedo ir solo algunos días?"],
  ["factura", "¿Me pueden dar factura?"],
  ["que-llevo", "¿Qué llevo?"],
];

// Shows the bar at the bottom of the screen while the booking card is out of
// view (and the page has been scrolled past it).
function useStickyBar(targetRef) {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const target = targetRef.current;
    if (!target) return;
    const observer = new IntersectionObserver(([entry]) =>
      setVisible(!entry.isIntersecting && entry.boundingClientRect.top < 0)
    );
    observer.observe(target);
    return () => observer.disconnect();
  }, [targetRef]);
  return visible;
}

function Event() {
  const { year, dates, price, maxAttendees } = edition;
  const registrationForm = useRegistrationForm();
  const bookingRef = useRef(null);
  const showBar = useStickyBar(bookingRef);

  const includes = [
    ["home", "Alojamiento", "4 días y 3 noches, en habitaciones compartidas"],
    ["croissant", "Pensión completa", "Desayuno, comida, merienda y cena"],
    [
      "train",
      "PyBus de ida y vuelta",
      `Desde ${edition.pybusFrom ?? "la estación más cercana"}`,
    ],
    ["wifi", "Internet", "Y espacios cerrados para concentrarse"],
    ["trees", "Naturaleza", "Todos los espacios verdes del recinto"],
    ["puzzle", "Actividades", "Juegos de rol y de mesa, basket, ping pong…"],
  ];

  const bookingAction = registrationForm ? (
    <Button href={registrationForm} size="lg" className="btn-block">
      Reservar plaza
    </Button>
  ) : (
    <Button href="#aviso" size="lg" className="btn-block">
      Avísame cuando abra
    </Button>
  );

  return (
    <>
      <PageMeta
        title={`PyCamp ${year}`}
        description={
          dates
            ? `${dates} en ${edition.venue}, ${edition.venueCity}. 4 días programando proyectos open source con alojamiento, comidas y transporte incluidos.`
            : "Estamos preparando la próxima edición del PyCamp España."
        }
      />

      <header className="event-hero">
        <div className="container event-hero-grid">
          <div className="event-hero-text">
            <p className="eyebrow">Próxima edición</p>
            <h1>
              PyCamp <span className="highlight">{year}</span>
            </h1>
            {dates ? (
              <>
                <p className="lead">
                  Cuatro días de código, comunidad y naturaleza, con todo
                  incluido. Plazas limitadas a {maxAttendees} personas.
                </p>
                <dl className="event-facts">
                  <div>
                    <dt>
                      <Icon name="calendar" /> Cuándo
                    </dt>
                    <dd>
                      <strong>{dates}</strong>
                      <span className="muted">{edition.datesDescription}</span>
                    </dd>
                  </div>
                  <div>
                    <dt>
                      <Icon name="pin" /> Dónde
                    </dt>
                    <dd>
                      <a
                        href={edition.venueMapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="link"
                      >
                        {edition.venue}, {edition.venueCity}
                      </a>
                      <span className="muted">{edition.venueDescription}</span>
                    </dd>
                  </div>
                </dl>
              </>
            ) : (
              <p className="lead">
                Estamos preparando la próxima edición: las fechas, el lugar y la
                inscripción se anuncian muy pronto. Deja tu email y te avisamos.
              </p>
            )}
          </div>

          {dates && (
            <aside
              className="booking-card"
              id="reservar"
              ref={bookingRef}
              aria-label="Reserva"
            >
              <p className="eyebrow">
                {registrationForm
                  ? "Inscripción abierta"
                  : "La inscripción abre muy pronto"}
              </p>
              {price && (
                <p className="booking-price">
                  {price}
                  <span>por persona, todo incluido</span>
                </p>
              )}
              <ul className="booking-points" role="list">
                <li>
                  <Icon name="check" size={20} /> Alojamiento, comidas y PyBus
                </li>
                <li>
                  <Icon name="check" size={20} /> {maxAttendees} plazas
                </li>
                <li>
                  <Icon name="check" size={20} /> Sin ánimo de lucro: cubre solo
                  los costes
                </li>
              </ul>
              {bookingAction}
              <p className="booking-note">
                {registrationForm
                  ? "Rellenas el formulario y te enviamos por email tu código para comprar la entrada."
                  : "Deja tu email y te escribimos el día que abramos la inscripción."}
              </p>
            </aside>
          )}
        </div>
      </header>

      {!registrationForm && (
        <NewsletterForm
          id="aviso"
          title="Te avisamos cuando abra la inscripción"
          description="Deja tu email y te escribimos el día que abramos la inscripción. Después, de vez en cuando, te contamos las novedades del PyCamp."
        />
      )}

      <section className="section" aria-labelledby="incluye-title">
        <div className="container">
          <SectionHead
            id="incluye-title"
            eyebrow="La entrada"
            title="Todo incluido, de verdad"
            lead="Solo tienes que traer tu portátil y ganas de programar. Del resto nos ocupamos."
          />
          <ul className="includes" role="list">
            {includes.map(([icon, title, text]) => (
              <li key={title} className="reveal">
                <span className="icon-badge">
                  <Icon name={icon} />
                </span>
                <div>
                  <h3>{title}</h3>
                  <p className="muted">{text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section section-alt" aria-labelledby="reserva-title">
        <div className="container">
          <SectionHead
            id="reserva-title"
            eyebrow="Cómo se reserva"
            title="Cuatro pasos y listo"
          />
          <ol className="booking-steps" role="list">
            {bookingSteps.map(([title, text], index) => (
              <li key={title} className="card reveal">
                <span className="booking-step-number">{index + 1}</span>
                <p>
                  <strong>{title}</strong> {text}
                </p>
              </li>
            ))}
          </ol>
          {dates && (
            <div className="buttons booking-steps-action">{bookingAction}</div>
          )}
        </div>
      </section>

      {dates && (
        <section className="section" aria-labelledby="lugar-title">
          <div className="container">
            <SectionHead
              id="lugar-title"
              eyebrow="El lugar"
              title={`Conoce ${edition.venue.replace(/^Masia /, "")}`}
              lead="Bosque, vistas al mar y una masía con todo lo necesario para programar a gusto y desconectar entre sesión y sesión."
            />
            <PhotoGallery photos={edition.venuePhotos} visible={5} />
          </div>
        </section>
      )}

      <section className="section section-dark" aria-labelledby="dia-title">
        <div className="container">
          <SectionHead
            id="dia-title"
            eyebrow="Un día en el PyCamp"
            title="Nada es obligatorio"
            lead="Llegamos el primer día por la mañana y nos vamos el último por la tarde. Los días son más o menos así, y cada quien elige cuándo programar y cuándo descansar."
          />
          <ol className="day" role="list">
            {daySchedule.map((part) => (
              <li key={part.time} className="day-part reveal">
                <img src={part.photo} alt={part.alt} loading="lazy" />
                <div>
                  <time className="day-time">{part.time}</time>
                  <h3>{part.title}</h3>
                  <p className="muted">{part.text}</p>
                </div>
              </li>
            ))}
          </ol>
          <p className="day-footer muted">
            El primer día presentamos los proyectos y armamos el tablero; el
            último, cada equipo enseña lo que hizo.
          </p>
        </div>
      </section>

      <section
        className="section"
        id="project-idea"
        aria-labelledby="idea-title"
      >
        <div className="container idea">
          <div className="box-warm idea-card">
            <span className="icon-badge icon-badge-warm">
              <Icon name="code" />
            </span>
            <div>
              <h2 id="idea-title">¿Tienes una idea de proyecto?</h2>
              <p className="muted">
                Proponla para la próxima edición y encuentra con quién
                programarla. No necesitas tenerla definida: las mejores ideas
                evolucionan durante el evento.
              </p>
            </div>
            {edition.projectsForm ? (
              <Button href={edition.projectsForm} variant="secondary">
                Proponer un proyecto
              </Button>
            ) : (
              <p className="muted">
                El formulario para proponer proyectos se abre junto con la
                inscripción.
              </p>
            )}
          </div>

          <div className="quick-faqs">
            <h2>Dudas rápidas</h2>
            <ul role="list">
              {quickFaqs.map(([id, question]) => (
                <li key={id}>
                  <Link to={`/faqs#faq-${id}`}>
                    {question}
                    <Icon name="arrow" size={20} />
                  </Link>
                </li>
              ))}
            </ul>
            <Link to="/faqs" className="link">
              Todas las preguntas frecuentes
            </Link>
          </div>
        </div>
      </section>

      <CTA
        title={`¿Te apuntas al PyCamp ${year}?`}
        text={
          registrationForm
            ? `Las plazas son limitadas: somos ${maxAttendees} personas como mucho. Si te quedan dudas, están resueltas en las preguntas frecuentes.`
            : "Te avisamos en cuanto abra la inscripción. Mientras tanto, mira cómo fueron las ediciones anteriores."
        }
        photo={editionPhotoFiles["./images/editions/2026/01.webp"]}
      >
        {registrationForm ? (
          <Button href={registrationForm} arrow>
            Reservar plaza
          </Button>
        ) : (
          <Button href="#aviso" arrow>
            Avísame cuando abra
          </Button>
        )}
        <Button to="/previous-editions" variant="secondary">
          Ediciones anteriores
        </Button>
      </CTA>

      {dates && (
        <div
          className={`booking-bar ${showBar ? "visible" : ""}`}
          aria-hidden={!showBar}
        >
          <p>
            <strong>PyCamp {year}</strong>
            <span>
              {edition.datesShort}
              {price && ` · ${price}`}
            </span>
          </p>
          {registrationForm ? (
            <Button href={registrationForm} tabIndex={showBar ? 0 : -1}>
              Reservar plaza
            </Button>
          ) : (
            <Button href="#aviso" tabIndex={showBar ? 0 : -1}>
              Avísame
            </Button>
          )}
        </div>
      )}
    </>
  );
}

export default Event;
