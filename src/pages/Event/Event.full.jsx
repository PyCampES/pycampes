import Button from "../../components/Button/Button";
import CTA from "../../components/CTA/CTA";
import NewsletterForm from "../../components/NewsletterForm/NewsletterForm";
import PhotoGallery from "../../components/PhotoGallery/PhotoGallery";
import { useSyncExternalStore } from "react";
import { Link } from "react-router-dom";

import {
  iconArrowRight,
  iconCalendar,
  iconExternalLinkGreen,
  iconMapPin,
  iconHome,
  iconCroissant,
  iconTrain,
  iconWifi,
  iconTrees,
  iconPuzzle,
  iconBulb,
  iconCheckCircleOrange,
  venueAerial,
  venueAerialSmall,
  venueSeaView,
  venueSeaViewSmall,
  venuePines,
  venuePinesSmall,
  venueFacade,
  venueLounge,
  venueLoungeSmall,
  venuePoolTower,
  venuePoolTowerSmall,
  venuePoolPergola,
  venuePinesTower,
  venueClearing,
  venueLivingRoom,
  editionPhotoFiles,
  photoBreakfast2024,
  photoLunch2024,
  photoAfternoonHack2023,
  photoBoardGames2022,
} from "../../assets";

import "./Event.css";
import { edition } from "../../data/edition";

import "./Event.full.css";

// "Dudas rápidas", next to the project idea card: [id in /faqs, question]
const quickFaqs = [
  ["sin-conocer-a-nadie", "Voy sin conocer a nadie, ¿es raro?"],
  ["habitaciones", "¿Cómo son las habitaciones?"],
  ["publico", "¿Qué nivel de Python hace falta?"],
  ["algunos-dias", "¿Puedo ir solo algunos días?"],
  ["factura", "¿Me pueden dar factura?"],
  ["que-llevo", "¿Qué llevo?"],
];

const subscribeToNothing = () => () => {};

// Checks the clock every minute, so a page left open before registration
// opens shows the buttons without reloading.
const subscribeToClock = (callback) => {
  const timer = setInterval(callback, 60 * 1000);
  return () => clearInterval(timer);
};

// Whether registration is open at opensAt (an ISO date, or null for already
// open). The static build and hydration use the server value (closed unless
// opensAt is null), so they match; then the visitor's clock decides.
function useRegistrationOpen(opensAt) {
  return useSyncExternalStore(
    opensAt ? subscribeToClock : subscribeToNothing,
    () => !opensAt || Date.now() >= Date.parse(opensAt),
    () => !opensAt
  );
}

// To see the page as it will be once registration opens, add
// ?registration-open to the URL. Only with `npm run dev`: the published site
// ignores it.
function usePreviewRegistrationOpen() {
  return useSyncExternalStore(
    subscribeToNothing,
    () =>
      import.meta.env.DEV &&
      new URLSearchParams(window.location.search).has("registration-open"),
    () => false
  );
}

function Event() {
  const {
    year,
    dates,
    datesDescription,
    venue,
    venueMapsUrl,
    venueDescription,
    pybusFrom,
    ticketForm,
    registrationOpens,
    projectsForm,
    price,
    maxAttendees,
  } = edition;

  // "300 €" -> "300" and "€", to show the currency smaller
  const [, priceAmount = price, priceCurrency = ""] =
    price?.match(/^(.*?)\s*(€)$/) ?? [];

  const registrationOpen = useRegistrationOpen(registrationOpens);
  const previewRegistrationOpen = usePreviewRegistrationOpen();
  const registrationForm =
    registrationOpen || previewRegistrationOpen ? ticketForm : null;

  const ticketIncludes = [
    {
      icon: iconHome,
      title: "Alojamiento",
      subtitle: "4 días y 3 noches, en habitaciones compartidas",
    },
    {
      icon: iconCroissant,
      title: "Pensión completa",
      subtitle: "Desayuno, comida, merienda y cena",
    },
    {
      icon: iconTrain,
      title: "PyBus de ida y vuelta",
      subtitle: `Desde ${pybusFrom}`,
    },
    {
      icon: iconWifi,
      title: "Internet",
      subtitle: "Y espacios cerrados para concentrarse",
    },
    {
      icon: iconTrees,
      title: "Naturaleza",
      subtitle: "Todos los espacios verdes del recinto",
    },
    {
      icon: iconPuzzle,
      title: "Actividades",
      subtitle: "Juegos de rol y de mesa, truco, basket, ping pong…",
    },
  ];

  // Venue photos (see PhotoGallery): the first one is shown large and only
  // the first 5 are in the mosaic. Change them together with venue when the
  // edition moves to another place.
  const venuePhotos = [
    {
      src: venueAerial,
      thumb: venueAerialSmall,
      alt: "Vista aérea de la masía Can Masriera rodeada de bosque",
      caption: "En medio del bosque",
    },
    {
      src: venueSeaView,
      thumb: venueSeaViewSmall,
      alt: "Terraza de la masía con vista al mar entre los árboles",
      caption: "Vistas al mar",
    },
    {
      src: venuePines,
      thumb: venuePinesSmall,
      alt: "Explanada con pinos y bancos frente a la masía",
      caption: "Al aire libre",
      // keep the statue on the left edge out of the crop
      focus: "right center",
    },
    {
      src: venuePoolTower,
      thumb: venuePoolTowerSmall,
      alt: "Piscina con pérgola y la torre de la masía al fondo",
      caption: "Piscina",
    },
    {
      src: venueLounge,
      thumb: venueLoungeSmall,
      alt: "Sala con chimenea y mesas redondas",
      caption: "Salas comunes",
    },
    // From here on, only in the lightbox (see visible below)
    {
      src: venuePinesTower,
      alt: "Pinos y un banco con la torre de la masía al fondo",
      caption: "Entre pinos",
    },
    {
      src: venueClearing,
      alt: "Explanada a la sombra de los pinos",
      caption: "Sombra de pinos",
    },
    {
      src: venueFacade,
      alt: "Fachada de piedra de la masía con su puerta de madera",
      caption: "La masía",
    },
    {
      src: venuePoolPergola,
      alt: "Pérgola de madera reflejada en el agua de la piscina",
      caption: "Piscina",
    },
    {
      src: venueLivingRoom,
      alt: "Sala de estar con sofás, mesa baja y televisión",
      caption: "Sala de estar",
    },
  ];

  // "Un día en el PyCamp": the schedule of a typical day (as in the FAQs),
  // each part with a photo from a past edition. The id links to it as #<id>.
  const daySchedule = [
    {
      time: "08:00",
      id: "desayuno",
      title: "Desayuno",
      description: "Cada quien a su ritmo, café en mano.",
      photo: photoBreakfast2024,
      alt: "Pan, fruta y yogures en la mesa del desayuno",
    },
    {
      time: "10:00",
      id: "hack-de-manana",
      title: "Hack de mañana",
      description:
        "Cada proyecto tiene su slot en el tablero. Te sumas al que quieras.",
      photo: editionPhotoFiles["./images/editions/2026/08.webp"],
      alt: "Un grupo alrededor de un portátil",
    },
    {
      time: "13:00",
      id: "comida",
      title: "Comida",
      description:
        "Todos en la misma mesa. Ideal para conocer a quien aún no conoces.",
      photo: photoLunch2024,
      alt: "Participantes sonriendo en una mesa larga del comedor",
    },
    {
      time: "14:30",
      id: "hack-de-tarde",
      title: "Hack de tarde",
      description: "Bloques largos, con merienda y algún paseo por el bosque.",
      photo: photoAfternoonHack2023,
      alt: "Participantes programando en una mesa al aire libre",
    },
    {
      time: "21:00",
      id: "cena-y-noche",
      title: "Cena y noche",
      description:
        "Juegos de mesa, karaoke de charlas, sobremesas y hack nocturno para quien tenga energía.",
      photo: photoBoardGames2022,
      alt: "Una partida de un juego de mesa con fichas sobre la mesa",
    },
  ];

  // The price card goes in the intro, next to Cuándo and Dónde, and again
  // next to "Cómo se reserva"
  const priceCard = price && (
    <div className="price-card">
      <p className="price-label">Precio por persona</p>
      <p className="price-amount">
        {priceAmount}
        <span className="price-currency">{priceCurrency}</span>
      </p>
      <p className="price-badge">Plazas limitadas a {maxAttendees} personas</p>
      <p className="price-note">
        Evento sin ánimo de lucro: el precio cubre solo lo que cuesta
        organizarlo
      </p>
      {registrationForm ? (
        <Button variant="primary" href={registrationForm}>
          ¡Reservar ya mi entrada!
        </Button>
      ) : (
        // Before registration opens: to the newsletter form
        // below, which tells when it opens.
        <a href="#newsletter" className="btn btn-primary">
          Avísame cuando abra
        </a>
      )}
    </div>
  );

  return (
    <div className="event-page">
      <main>
        <section className="page-fade event-intro">
          <div className="container event-intro-container">
            <p className="eyebrow">Próxima edición</p>
            <h1 className="page-title event-main-title">
              PyCamp <span className="highlight">{year}</span>
            </h1>
            <p className="event-subtitle">
              Prepárate para una experiencia inmersiva de programación en la
              naturaleza. 4 días de código, colaboración y comunidad.
            </p>

            {/* Cuándo, Dónde and the price in a row (see Event.full.css) */}
            <div className={`event-overview ${price ? "with-price" : ""}`}>
              <div className="event-info-cards">
                <div className="card info-card">
                  <div className="info-icon">
                    <img src={iconCalendar} alt="" />
                  </div>
                  <h3 id="cuando">¿Cuándo?</h3>
                  <p className="info-highlight">{dates}</p>
                  <p className="info-description">{datesDescription}</p>
                </div>

                <div className="card info-card">
                  <div className="info-icon">
                    <img src={iconMapPin} alt="" />
                  </div>
                  <h3 id="donde">¿Dónde?</h3>
                  <p className="info-highlight">
                    <a
                      href={venueMapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="venue-link"
                    >
                      {venue}
                      <img src={iconExternalLinkGreen} alt="(abre el mapa)" />
                    </a>
                  </p>
                  <p className="info-description">{venueDescription}</p>
                </div>
              </div>

              {priceCard}
            </div>

            {registrationForm ? (
              <p className="event-subtitle">
                Ya abrimos la inscripción. Reserva tu plaza antes de que se
                agoten.
              </p>
            ) : (
              <p className="event-subtitle">
                Muy pronto abrimos la inscripción. Suscríbete a nuestra
                newsletter y te avisamos.
              </p>
            )}
          </div>
        </section>

        {/* Once registration opens, a box like the newsletter one, in the
            same place. */}
        {registrationForm && (
          <section className="newsletter registration-box">
            <div className="newsletter-container">
              <div className="newsletter-text">
                <div className="newsletter-icon">
                  <img src={iconCheckCircleOrange} alt="" />
                </div>
                <h2 id="inscripcion" className="newsletter-title">
                  La inscripción está abierta
                </h2>
                <p className="newsletter-description">
                  {price} con todo incluido: alojamiento, pensión completa y
                  PyBus. Plazas limitadas a {maxAttendees} personas.
                </p>
              </div>
              <div className="newsletter-action">
                <Button variant="primary" href={registrationForm}>
                  ¡Reservar ya mi entrada!
                </Button>
                <p className="newsletter-legal">
                  Rellenas el formulario de inscripción y te enviamos por email
                  tu código para comprar la entrada.
                </p>
              </div>
            </div>
          </section>
        )}

        {!registrationForm && (
          <NewsletterForm
            title="Te avisamos cuando abra la inscripción"
            description="Un email el día que abramos la inscripción y, de vez en cuando, las novedades del PyCamp. Nada más."
          />
        )}

        <section className="venue-section">
          <div className="container venue-container">
            <p className="eyebrow">El lugar</p>
            <h2 id="can-masriera" className="section-title">
              Conoce <span className="highlight">Can Masriera</span>
            </h2>
            <p className="section-subtitle">
              Bosque, vistas al mar y una masía con todo lo necesario para
              programar a gusto y desconectar entre sesión y sesión.
            </p>

            <PhotoGallery photos={venuePhotos} visible={5} />
          </div>
        </section>

        <section className="ticket-section">
          <div className="container ticket-container">
            <p className="eyebrow">¿Qué incluye la entrada?</p>
            <h2 id="que-incluye" className="section-title">
              Todo incluido, <span className="highlight">de verdad</span>
            </h2>
            <p className="section-subtitle">
              Todo lo que necesitas para centrarte en lo importante: programar,
              aprender y conectar con la comunidad.
            </p>

            <div className="ticket-grid">
              {ticketIncludes.map((item, index) => (
                <div key={index} className="ticket-card">
                  <div className="ticket-icon">
                    <img src={item.icon} alt="" />
                  </div>
                  <div className="ticket-content">
                    <h3>{item.title}</h3>
                    {item.subtitle && <p>{item.subtitle}</p>}
                  </div>
                </div>
              ))}
            </div>

            <div className="booking">
              {priceCard}
              <div className="booking-steps">
                <h3 id="como-se-reserva">Cómo se reserva</h3>
                <ol>
                  <li>
                    <strong>Rellenas el formulario</strong> de inscripción
                    (datos, alergias…).
                  </li>
                  <li>
                    <strong>Te enviamos un código por email</strong> para
                    comprar la entrada.
                  </li>
                  <li>
                    <strong>Compras la entrada</strong> con ese código. Puedes
                    solicitar factura si la necesitas.
                  </li>
                  <li>
                    <strong>Antes del evento</strong> te escribimos con el
                    horario del PyBus y qué llevar.
                  </li>
                </ol>
                <p className="booking-help">
                  ¿Alguna duda antes de reservar? Mira las{" "}
                  <Link to="/faqs">preguntas frecuentes</Link>.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="roadmap-section">
          <div className="container roadmap-container">
            {/* Two lines, like "¿Vienes sin conocer a nadie? / Como casi
                todos." on the home page */}
            <p className="eyebrow">Un día en el PyCamp</p>
            <h2 id="un-dia" className="section-title">
              Nada es <span className="highlight">obligatorio</span>
            </h2>
            <p className="section-subtitle">
              Llegamos el primer día por la mañana y nos vamos el último por la
              tarde. Los días son más o menos así, y cada quien elige cuándo
              programar y cuándo descansar.
            </p>
            <div className="day-schedule">
              {daySchedule.map((part) => (
                <div key={part.time} id={part.id} className="card day-part">
                  <img src={part.photo} alt={part.alt} loading="lazy" />
                  <span className="day-part-time">{part.time}</span>
                  <h3>{part.title}</h3>
                  <p>{part.description}</p>
                </div>
              ))}
            </div>
            <p className="roadmap-footer">
              El primer día presentamos los proyectos y armamos el tablero; el
              último, cada equipo enseña lo que hizo.{" "}
              <Link to="/faqs" className="roadmap-link">
                Más en preguntas frecuentes
              </Link>
            </p>
          </div>
        </section>

        <section className="project-idea-section">
          <div className="card project-idea-container">
            <div className="idea-icon">
              <img src={iconBulb} alt="" />
            </div>
            <h2 id="idea-de-proyecto" className="section-title">
              ¿Tienes una idea de proyecto?
            </h2>
            <p className="section-description">
              Propónla antes del PyCamp con el formulario. El primer día cada
              quien presenta la suya y votamos en cuáles participar.
            </p>
            {projectsForm ? (
              <Button variant="secondary" href={projectsForm}>
                Proponer un proyecto
              </Button>
            ) : (
              <p className="section-note">
                El formulario para proponer proyectos se abre junto con la
                inscripción.
              </p>
            )}
            <p className="section-note">
              No hace falta tenerlo todo pensado.{" "}
              <Link to="/faqs#faq-proyectos" className="roadmap-link">
                Cómo funcionan los proyectos
              </Link>
            </p>
          </div>

          <div className="quick-faqs">
            <h2 id="dudas-rapidas">Dudas rápidas</h2>
            <ul>
              {quickFaqs.map(([id, question]) => (
                <li key={id}>
                  <Link to={`/faqs#faq-${id}`}>
                    {question}
                    <img src={iconArrowRight} alt="" />
                  </Link>
                </li>
              ))}
            </ul>
            <Link to="/faqs" className="quick-faqs-all">
              Todas las preguntas frecuentes
            </Link>
          </div>
        </section>

        <CTA
          id="apuntate"
          title="¿Te apuntas al PyCamp 2027?"
          description={
            <>
              Las plazas son limitadas y se agotan rápidamente.
              <br />
              Reserva tu lugar en el próximo PyCamp hoy.
            </>
          }
          primaryButton={
            registrationForm
              ? { text: "Reservar mi plaza", href: registrationForm }
              : { text: "Ver eventos pasados", to: "/previous-editions" }
          }
          secondaryButton={{
            text: "Preguntas frecuentes",
            to: "/faqs",
          }}
        />
      </main>
    </div>
  );
}

export default Event;
