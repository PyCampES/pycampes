import { Link } from "react-router-dom";
import NewsletterForm from "../../components/NewsletterForm/NewsletterForm";

import {
  iconHome,
  iconCroissant,
  iconTrain,
  iconWifi,
  iconTrees,
  iconPuzzle,
  iconClock,
} from "../../assets";

import "./Event.css";
import "./Event.soon.css";

function Event() {
  const ticketIncludes = [
    {
      icon: iconHome,
      title: "Alojamiento",
      subtitle: "4 días y 3 noches, en habitaciones compartidas",
    },
    {
      icon: iconCroissant,
      title: "Pensión completa",
      subtitle: "Comida casera: desayuno, comida, merienda y cena",
    },
    {
      icon: iconTrain,
      title: "PyBus de ida y vuelta",
      subtitle: "Desde la estación más cercana",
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
      <main>
        <section className="page-fade event-intro">
          <div className="container event-intro-container">
            <p className="eyebrow">Próxima edición</p>
            <h1 className="page-title event-main-title">
              PyCamp <span className="highlight">2027</span>
            </h1>
            <p className="event-subtitle">
              Estamos planeando la próxima edición. Las fechas, el venue y la
              apertura de entradas se anunciarán próximamente. Suscríbete a
              nuestra newsletter para no perderte ninguna novedad.
            </p>
          </div>
        </section>

        <NewsletterForm />

        {/* Ticket Section (no price card) */}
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
          </div>
        </section>

        <section className="roadmap-section">
          <div className="container roadmap-container">
            <h2 id="como-funciona" className="section-title">
              ¿Cómo funciona?
            </h2>
            <p className="section-subtitle">
              Un formato exitoso que hemos ido perfeccionando durante las
              últimas 4 ediciones y que maximiza el aprendizaje, la colaboración
              y la diversión.
            </p>

            <div className="roadmap-timeline">
              {roadmapDays.map((day, index) => (
                <div
                  key={index}
                  id={`dia-${index + 1}`}
                  className="timeline-item"
                >
                  <div className="timeline-marker">
                    <div className="timeline-circle"></div>
                    <img src={day.icon} alt="" className="timeline-icon" />
                    {index < roadmapDays.length - 1 && (
                      <div className="timeline-line"></div>
                    )}
                  </div>
                  <div className="card timeline-card">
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
      </main>
    </div>
  );
}

export default Event;
