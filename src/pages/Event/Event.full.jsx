import Navbar from "../../components/Navbar/Navbar";
import Button from "../../components/Button/Button";
import CTA from "../../components/CTA/CTA";
import Footer from "../../components/Footer/Footer";
import NewsletterForm from "../../components/NewsletterForm/NewsletterForm";
import PhotoGallery from "../../components/PhotoGallery/PhotoGallery";
import { useSyncExternalStore } from "react";
import { Link } from "react-router-dom";

import {
  iconCalendar,
  iconMapPin,
  iconHome,
  iconCroissant,
  iconTrain,
  iconWifi,
  iconTrees,
  iconPuzzle,
  iconClock,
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
} from "../../assets";

import "./Event.full.css";

const subscribeToNothing = () => () => {};

// Whether registration is open at opensAt (an ISO date, or null for already
// open). The static build and hydration use the server value (closed unless
// opensAt is null), so they match; then the visitor's clock decides.
function useRegistrationOpen(opensAt) {
  return useSyncExternalStore(
    subscribeToNothing,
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
  // Edition data: the only part that changes every year. Most values are also
  // in docs/emails/edition.toml (in brackets).
  // - ticketForm and projectsForm (registration_form_url, projects_form_url):
  //   while ticketForm is null, the page shows the newsletter form instead of
  //   the registration buttons. Never leave the previous edition's forms.
  // - registrationOpens: when the registration buttons appear, checked with
  //   the visitor's clock, so the page opens registration by itself. Until
  //   then it shows the newsletter form. null means already open; set it to
  //   null the next time the site is published after that moment, so the
  //   static HTML (what search engines see) has the buttons too. To see the
  //   page with registration open before that, use ?registration-open with
  //   `npm run dev`.
  // - maxAttendees (max_attendees): the number of places.
  // - price (price): only one price is shown, even if pretix also sells a
  //   support ticket. While it is null, the price card is hidden.
  const year = "2027";
  const dates = "25 - 28 Marzo 2027";
  const datesDescription =
    "Semana Santa, de jueves por la mañana a domingo por la tarde. 4 días intensivos de código y comunidad en un entorno natural.";
  const venue = "Masia Can Masriera, Barcelona";
  const venueMapsUrl = "https://maps.app.goo.gl/HvQUf43ZA9qbURm38";
  const venueDescription =
    "Una masía en Sant Andreu de Llavaneres (Maresme), a menos de una hora de Barcelona, con todas las comodidades para trabajar y descansar.";
  const pybusFrom = "Barcelona (Estació de França)";
  const ticketForm = "https://forms.gle/PMjYL9EnV8C2638V7";
  const registrationOpens = "2026-12-13T18:00:00+01:00";
  const projectsForm = "https://forms.gle/CRAReJVvT97aZ2f3A";
  const price = "300 €";
  const maxAttendees = 30;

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
      title: "Alojamiento 4 días y 3 noches",
    },
    {
      icon: iconCroissant,
      title: "Pensión completa",
      subtitle: "desayuno, comida, merienda y cena",
    },
    {
      icon: iconTrain,
      title: `Transporte ida/vuelta desde ${pybusFrom}`,
    },
    {
      icon: iconWifi,
      title: "Conexión a internet y espacios cerrados para concentrarse",
    },
    {
      icon: iconTrees,
      title: "Acceso a todos los espacios verdes del recinto",
    },
    {
      icon: iconPuzzle,
      title: "Actividades complementarias",
      subtitle: "juegos de rol y de mesa, basket, ping pong...",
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

  const roadmapDays = [
    {
      day: "Día 1",
      title: "Bienvenida y puesta en marcha",
      description:
        "Check-in, presentaciones, formación de equipos de proyecto y desarrollo de ideas.",
      icon: iconClock,
    },
    {
      day: "Día 2-3",
      title: "Desarrollo intensivo y actividades",
      description:
        "Trabajo en proyectos, sesiones de pair programming, talleres técnicos, charlas, juegos...",
      icon: iconClock,
    },
    {
      day: "Día 4",
      title: "Demo day y cierre",
      description:
        "Último empujón a los proyectos, presentaciones, retrospectiva y despedida.",
      icon: iconClock,
    },
  ];

  return (
    <div className="event-page">
      <Navbar />

      <main>
        {/* Intro Section */}
        <section className="event-intro">
          <div className="container event-intro-container">
            <h1 className="event-main-title">
              <span className="primary-text">PyCamp</span>
              <span className="highlight-text"> {year}</span>
            </h1>
            <p className="event-subtitle">
              Prepárate para una experiencia inmersiva de programación en la
              naturaleza. 4 días de código, colaboración y comunidad.
            </p>

            <div className="event-info-cards">
              <div className="info-card">
                <div className="info-icon">
                  <img src={iconCalendar} alt="" />
                </div>
                <h3>¿Cuándo?</h3>
                <p className="info-highlight">{dates}</p>
                <p className="info-description">{datesDescription}</p>
              </div>

              <div className="info-card">
                <div className="info-icon">
                  <img src={iconMapPin} alt="" />
                </div>
                <h3>¿Dónde?</h3>
                <p className="info-highlight">
                  <a
                    href={venueMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {venue}
                  </a>
                </p>
                <p className="info-description">{venueDescription}</p>
              </div>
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
                <h2 className="newsletter-title">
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
            description="Deja tu email y te escribimos el día que abramos la inscripción. Después, de vez en cuando, te contamos las novedades del PyCamp."
          />
        )}

        {/* Venue Section */}
        <section className="venue-section">
          <div className="container venue-container">
            <h2 className="section-title">Conoce Can Masriera</h2>
            <p className="section-subtitle">
              Bosque, vistas al mar y una masía con todo lo necesario para
              programar a gusto y desconectar entre sesión y sesión.
            </p>

            <PhotoGallery photos={venuePhotos} visible={5} />
          </div>
        </section>

        {/* Ticket Section */}
        <section className="ticket-section">
          <div className="container ticket-container">
            <h2 className="section-title">¿Qué incluye la entrada?</h2>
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

            {price && (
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
                {registrationForm && (
                  <Button variant="primary" href={registrationForm}>
                    ¡Reservar ya mi entrada!
                  </Button>
                )}
              </div>
            )}
          </div>
        </section>

        {/* Roadmap Section */}
        <section className="roadmap-section">
          <div className="container roadmap-container">
            <h2 className="section-title">¿Cómo funciona?</h2>
            <p className="section-subtitle">
              Un formato exitoso que hemos ido perfeccionando durante las
              últimas 4 ediciones y que maximiza el aprendizaje, la colaboración
              y la diversión.
            </p>

            <div className="roadmap-timeline">
              {roadmapDays.map((day, index) => (
                <div key={index} className="timeline-item">
                  <div className="timeline-marker">
                    <div className="timeline-circle"></div>
                    <img src={day.icon} alt="" className="timeline-icon" />
                    {index < roadmapDays.length - 1 && (
                      <div className="timeline-line"></div>
                    )}
                  </div>
                  <div className="timeline-card">
                    <span className="timeline-day">{day.day}</span>
                    <h3>{day.title}</h3>
                    <p>{day.description}</p>
                  </div>
                </div>
              ))}
            </div>

            <p className="roadmap-footer">
              ¿Tienes más preguntas?{" "}
              <Link to="/faqs" className="roadmap-link">
                haz click aquí
              </Link>{" "}
              para saber más.
            </p>
          </div>
        </section>

        {/* Project Idea Section */}
        <section id="project-idea" className="project-idea-section">
          <div className="project-idea-container">
            <div className="idea-icon">
              <img src={iconBulb} alt="" />
            </div>
            <h2 className="section-title">¿Tienes una idea de proyecto?</h2>
            <p className="section-description">
              PyCamp es el lugar perfecto para desarrollar tu idea con ayuda de
              la comunidad. Propón tu proyecto para la próxima edición y
              encuentra colaboradores.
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
              No necesitas tener todo definido. Las mejores ideas evolucionan
              durante el evento.
            </p>
          </div>
        </section>

        <CTA
          title="¿Listo para vivir la experiencia?"
          description={
            <>
              Las plazas son limitadas y se agotan rápidamente.
              <br />
              Reserva tu lugar en el próximo PyCamp hoy.
            </>
          }
          primaryButton={
            registrationForm && {
              text: "Reservar mi plaza",
              href: registrationForm,
            }
          }
          secondaryButton={{
            text: "Preguntas Frecuentes",
            to: "/faqs",
          }}
          tertiaryButton={{
            text: "Ver eventos pasados",
            to: "/previous-editions",
          }}
        />
      </main>

      <Footer />
    </div>
  );
}

export default Event;
