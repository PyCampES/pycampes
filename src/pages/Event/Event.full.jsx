import Button from "../../components/Button/Button";
import CTA from "../../components/CTA/CTA";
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
      subtitle: "juegos de rol y de mesa, truco, basket, ping pong...",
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

  return (
    <div className="event-page">
      <main>
        <section className="page-fade event-intro">
          <div className="container event-intro-container">
            <h1 className="page-title event-main-title">
              PyCamp <span className="highlight">{year}</span>
            </h1>
            <p className="event-subtitle">
              Prepárate para una experiencia inmersiva de programación en la
              naturaleza. 4 días de código, colaboración y comunidad.
            </p>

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
            description="Deja tu email y te escribimos el día que abramos la inscripción. Después, de vez en cuando, te contamos las novedades del PyCamp."
          />
        )}

        <section className="venue-section">
          <div className="container venue-container">
            <h2 id="can-masriera" className="section-title">
              Conoce Can Masriera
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
            <h2 id="que-incluye" className="section-title">
              ¿Qué incluye la entrada?
            </h2>
            <p className="section-subtitle">
              Todo lo que necesitas para centrarte en lo importante: programar,
              aprender y conectar con la comunidad.
            </p>

            <div className="ticket-grid">
              {ticketIncludes.map((item, index) => (
                <div key={index} className="card ticket-card">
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
              {price && (
                <div className="price-card">
                  <p className="price-label">Precio por persona</p>
                  <p className="price-amount">
                    {priceAmount}
                    <span className="price-currency">{priceCurrency}</span>
                  </p>
                  <p className="price-badge">
                    Plazas limitadas a {maxAttendees} personas
                  </p>
                  <p className="price-note">
                    Evento sin ánimo de lucro: el precio cubre solo lo que
                    cuesta organizarlo
                  </p>
                  {registrationForm && (
                    <Button variant="primary" href={registrationForm}>
                      ¡Reservar ya mi entrada!
                    </Button>
                  )}
                </div>
              )}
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
            <h2 id="un-dia" className="section-title">
              Un día en el PyCamp
            </h2>
            <p className="section-subtitle">
              Llegamos el primer día por la mañana y nos vamos el último por la
              tarde. Los días son más o menos así, y nada es obligatorio: cada
              quien elige cuándo programar y cuándo descansar.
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
              En el PyCamp los proyectos los traen las personas que vienen: un
              proyecto open source, una idea un poco loca, un prototipo o algo
              fuera del ordenador. Si tienes uno, cuéntalo antes de llegar.
            </p>
            <ol className="project-idea-steps">
              <li>
                <strong>Antes del evento</strong>, lo propones en el formulario
                de proyectos. Así quien quiera sumarse puede mirarlo e instalar
                lo necesario antes de venir. Un mes antes te lo recordamos por
                email.
              </li>
              <li>
                <strong>El primer día</strong>, cada quien presenta su propuesta
                en un par de minutos, votamos en cuáles participar y armamos el
                tablero con los horarios.
              </li>
              <li>
                <strong>Durante el PyCamp</strong>, coordinas tu proyecto con
                quienes se sumen y el último día lo enseñas en la demo final.
              </li>
            </ol>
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
              No hace falta tenerlo todo pensado. Y si llegas sin proyecto, te
              sumas a los de otras personas.
            </p>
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
