import Button from "../../components/Button/Button";
import Icon from "../../components/Icon/Icon";
import PageHeader from "../../components/PageHeader/PageHeader";
import PageMeta from "../../components/PageMeta";
import SectionHead from "../../components/SectionHead";
import "./Diversity.css";

const EMAIL = "pycampes@gmail.com";

const coreValues = [
  {
    title: "Respeto mutuo",
    description:
      "Trata a todos con dignidad y consideración, independientemente de su origen o experiencia.",
    icon: "heart",
  },
  {
    title: "Inclusión",
    description:
      "Creamos un espacio seguro para personas de todos los géneros, orientaciones, etnias y habilidades.",
    icon: "group",
  },
  {
    title: "Profesionalismo",
    description:
      "Mantén un ambiente apropiado para una audiencia diversa y profesional.",
    icon: "shield",
  },
  {
    title: "Comunicación amable",
    description:
      "Evita insultos, desprecio o cualquier forma de acoso hacia otros participantes.",
    icon: "message",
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

function Diversity() {
  return (
    <>
      <PageMeta
        title="Código de conducta"
        description="El código de conducta del PyCamp España: respeto, inclusión y cómo pedir ayuda a la organización."
      />

      <PageHeader
        eyebrow="Código de conducta"
        title={
          <>
            Un sitio donde todo el mundo{" "}
            <span className="highlight">esté a gusto</span>
          </>
        }
        lead="PyCamp es un evento de la comunidad que busca mejorar la comunicación y la colaboración entre quienes programan. Todas las personas que participan aceptan este código."
      />

      <section className="section" aria-labelledby="valores-title">
        <div className="container">
          <SectionHead
            id="valores-title"
            eyebrow="Nuestros valores"
            title="Lo que nos guía"
            lead="Queremos que todas las personas tengan una experiencia agradable y satisfactoria."
          />
          <ul className="values" role="list">
            {coreValues.map((value) => (
              <li key={value.title} className="card reveal">
                <span className="icon-badge">
                  <Icon name={value.icon} />
                </span>
                <h3>{value.title}</h3>
                <p className="muted">{value.description}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container conduct">
          <div>
            <h2>La versión corta</h2>
            <ul className="conduct-short" role="list">
              {shortVersion.map((item) => (
                <li key={item}>
                  <Icon name="check" />
                  <p>{item}</p>
                </li>
              ))}
            </ul>
            <p className="conduct-thanks">
              Gracias por hacer de este un evento abierto a la comunidad y
              amistoso.
            </p>
          </div>

          <div>
            <h2>La versión larga</h2>
            <div className="conduct-long">
              {faqs.map((faq) => (
                <details key={faq.question} className="faq">
                  <summary>
                    {faq.question}
                    <span className="faq-toggle" aria-hidden="true" />
                  </summary>
                  <p className="prose faq-answer">{faq.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="reportar-title">
        <div className="container">
          <div className="box-warm report">
            <span className="icon-badge icon-badge-warm">
              <Icon name="warning" />
            </span>
            <div>
              <h2 id="reportar-title">¿Necesitas reportar algo?</h2>
              <p>
                Si eres objeto de acoso, notas que alguien más está siendo
                acosado o tienes cualquier otra reclamación, habla con cualquier
                persona de la organización durante el evento o escríbenos.
              </p>
            </div>
            <Button href={`mailto:${EMAIL}`}>
              <Icon name="mail" size={20} /> {EMAIL}
            </Button>
          </div>
          <p className="conduct-source muted">
            PyCamp España usa el{" "}
            <a
              href="https://ac.python.org.ar/diversidad/index.html"
              target="_blank"
              rel="noopener noreferrer"
              className="link"
            >
              código de conducta de Python Argentina
            </a>
            .
          </p>
        </div>
      </section>
    </>
  );
}

export default Diversity;
