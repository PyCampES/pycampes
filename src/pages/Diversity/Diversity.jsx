import Button from "../../components/Button/Button";
import CTA from "../../components/CTA/CTA";
import Accordion from "../../components/Accordion/Accordion";
import {
  iconHeart,
  iconUsersGroup,
  iconShield,
  iconMessage,
  iconCheckCircle,
  iconDangerTriangle,
  iconMail,
  iconExternalLinkGreen,
  photoManuel,
  photoJohanna,
} from "../../assets";
import "./Diversity.css";

function Diversity() {
  const coreValues = [
    {
      id: "respeto",
      title: "Respeto Mutuo",
      description:
        "Trata a todos con dignidad y consideración, independientemente de su origen o experiencia.",
      icon: iconHeart,
    },
    {
      id: "inclusion",
      title: "Inclusión",
      description:
        "Creamos un espacio seguro para personas de todos los géneros, orientaciones, etnias y habilidades.",
      icon: iconUsersGroup,
    },
    {
      id: "profesionalismo",
      title: "Profesionalismo",
      description:
        "Mantén un ambiente apropiado para una audiencia diversa y profesional.",
      icon: iconShield,
    },
    {
      id: "comunicacion-amable",
      title: "Comunicación amable",
      description:
        "Evita insultos, desprecio o cualquier forma de acoso hacia otros participantes.",
      icon: iconMessage,
    },
  ];

  const shortVersion = [
    "Proveer una experiencia libre de acoso o discriminación para todos, sin distinciones de género, orientación sexual, invalidez, aspecto físico, tamaño corporal, etnia, o religión.",
    "El contenido debe ser apropiado para una audiencia profesional. Las temáticas y contenidos sexuales no son apropiados.",
    "Ser amable con los demás. Los chistes discriminatorios, sexistas, racistas o de acoso no son apropiados.",
    "Los asistentes que violen estas normas podrán ser expulsados sin derecho a reembolso.",
  ];

  const faqs = [
    {
      question: "¿Qué se considera acoso?",
      answer:
        "Acoso incluye comentarios ofensivos relativos a género, orientación sexual, invalidez, aspecto físico, tamaño corporal, etnia, religión, pornografía en espacios públicos, intimidación deliberada, acecho, persecución, acoso por fotografías o grabaciones, constante interrupción de charlas u otros eventos, contacto físico impropio y el acoso sexual.",
    },
    {
      question: "¿Qué pasa si alguien es apercibido por acoso?",
      answer:
        "Los participantes que sean apercibidos por acoso deberán abstenerse inmediatamente. No hay tolerancia para este tipo de comportamientos.",
    },
    {
      question: "¿Cómo debo comunicarme?",
      answer:
        "Sé cuidadoso al seleccionar las palabras. Recuerda que los chistes sexistas, racistas y de otras clases pueden ser ofensivos para los demás. El exceso de malas palabras o chistes ofensivos no son apropiados para PyCamp.",
    },
    {
      question: "¿Cuáles son las consecuencias de violar el Código?",
      answer:
        "Si un participante se comportara de forma que violase el Código de Conducta, los organizadores de la conferencia podrían tomar las medidas que ellos consideren adecuadas, incluyendo el apercibimiento o expulsión de la conferencia, sin derecho a reembolso.",
    },
  ];

  // Quien prefiera no escribir a una dirección compartida puede hablar
  // directamente con una persona del equipo.
  const organizers = [
    { name: "Manuel", email: "manuel@pycamp.es", photo: photoManuel },
    { name: "Johanna", email: "johanna@pycamp.es", photo: photoJohanna },
  ];

  return (
    <div className="diversity">
      <main>
        <section className="page-fade diversity-hero">
          <div className="container diversity-hero-container">
            <p className="eyebrow">Código de conducta</p>
            <h1 className="page-title">
              Todo el mundo <span className="highlight">a gusto</span>
            </h1>
            <p className="diversity-description">
              PyCamp es un evento de la comunidad que busca mejorar la
              comunicación y colaboración entre los desarrolladores.
            </p>

            <p className="eyebrow">Nuestros valores</p>
            <h2 id="valores" className="values-title">
              Lo que nos <span className="highlight">guía</span>
            </h2>
            <p className="values-description">
              Queremos que todos los asistentes tengan una experiencia agradable
              y satisfactoria.
              <br />
              Estos son los principios que guían nuestra comunidad.
            </p>

            <div className="values-grid">
              {coreValues.map((value) => (
                <article
                  key={value.id}
                  id={value.id}
                  className="card value-card"
                >
                  <div className="value-icon">
                    <img src={value.icon} alt="" />
                  </div>
                  <h3 className="value-title">{value.title}</h3>
                  <p className="value-description">{value.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="short-version">
          <div className="container short-version-container">
            <h2 id="version-corta" className="section-title">
              La versión corta
            </h2>

            <div className="short-version-list">
              {shortVersion.map((item, index) => (
                <article key={index} className="short-version-item">
                  <div className="check-icon">
                    <img src={iconCheckCircle} alt="" />
                  </div>
                  <p>{item}</p>
                </article>
              ))}
            </div>

            <p className="thank-you-message">
              ✨ Gracias por hacer de este un evento abierto a la comunidad y
              amistoso.
            </p>
          </div>
        </section>

        <section className="long-version">
          <div className="container long-version-container">
            <h2 id="version-larga" className="section-title">
              La versión larga
            </h2>
            <p className="section-description">
              Haz clic en cada pregunta para expandir los detalles.
            </p>

            <div className="faq-list">
              <Accordion
                name="conducta"
                icon={iconDangerTriangle}
                items={faqs}
                openFirst
              />
            </div>
          </div>
        </section>

        <section className="report-section">
          <div className="card report-container">
            <div className="report-icon">
              <img src={iconMail} alt="" />
            </div>

            <h2 id="reportar" className="report-title">
              ¿Necesitas reportar algo?
            </h2>
            <p className="report-description">
              Si eres objeto de acoso, notas que alguien más está siendo
              acosado, o tienes cualquier otra reclamación, por favor contáctate
              con uno de los organizadores del evento.
            </p>

            <a
              href="mailto:info@pycamp.es"
              className="report-email"
              aria-label="Enviar email a info@pycamp.es"
            >
              <img src={iconMail} alt="" />
              <span>info@pycamp.es</span>
            </a>

            <p className="report-or">
              O escribe directamente a una de las personas que lo organizan:
            </p>
            <ul className="report-people">
              {organizers.map((person) => (
                <li key={person.email}>
                  <img className="report-photo" src={person.photo} alt="" />
                  <strong>{person.name}</strong>
                  <a href={`mailto:${person.email}`}>{person.email}</a>
                </li>
              ))}
            </ul>

            <p className="report-reference">
              PyCamp España ha decidido utilizar el{" "}
              <a
                href="https://ac.python.org.ar/diversidad/index.html"
                target="_blank"
                rel="noopener noreferrer"
                className="code-link"
              >
                código de conducta de Python Argentina
                <img src={iconExternalLinkGreen} alt="" />
              </a>
            </p>
          </div>
        </section>

        <CTA
          id="mas-preguntas"
          title="¿Tienes más preguntas?"
          description="Te animamos a que revises toda la información sobre el próximo
              PyCamp y nuestro apartado de FAQs. También puedes contactar con
              nosotros por email y seguirnos en nuestras redes."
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

export default Diversity;
