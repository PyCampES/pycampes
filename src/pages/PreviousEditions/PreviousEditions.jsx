import { Link } from "react-router-dom";
import Button from "../../components/Button/Button";
import CTA from "../../components/CTA/CTA";
import Icon from "../../components/Icon/Icon";
import PageHeader from "../../components/PageHeader/PageHeader";
import PageMeta from "../../components/PageMeta";
import SectionHead from "../../components/SectionHead";
import { editions } from "../../data/editions";
import { edition as next } from "../../data/edition";
import "./PreviousEditions.css";

// The winning projects of past editions, newest first.
const projects = [
  {
    name: "MedNERDS",
    description: "Medical Named Entity Recognition for Data Structuring",
    github: "https://github.com/PyCampES/MedNERDS",
  },
  {
    name: "pycampes",
    description: "Sitio web oficial de PyCamp España",
    github: "https://github.com/PyCampES/pycampes",
  },
  {
    name: "dj-tui",
    description:
      "DJ mixer en la terminal, controlado con un controlador MIDI DDJ-200",
    github: "https://github.com/PyCampES/dj-tui",
  },
];

function PreviousEditions() {
  return (
    <>
      <PageMeta
        title="Ediciones anteriores"
        description="Fotos, lugares y proyectos de todas las ediciones del PyCamp España desde 2022."
      />

      <PageHeader
        eyebrow="Ediciones anteriores"
        title={
          <>
            {editions.length} ediciones,{" "}
            <span className="highlight">muchas historias</span>
          </>
        }
        lead="Dónde fuimos, qué programamos y cómo lo pasamos, año a año."
      />

      <section className="section editions-section" aria-label="Ediciones">
        <div className="container">
          <ul className="editions" role="list">
            {editions.map((item, index) => (
              <li key={item.year} className="reveal">
                <Link
                  to={`/previous-editions/${item.year}`}
                  className="edition-card"
                >
                  <img
                    src={item.cover}
                    alt=""
                    loading={index < 2 ? "eager" : "lazy"}
                  />
                  <span className="edition-card-body">
                    <span className="edition-card-number">
                      {editions.length - index}.ª edición
                    </span>
                    <span className="edition-card-year">
                      PyCamp {item.year}
                    </span>
                    <span className="edition-card-meta">
                      <Icon name="pin" size={18} /> {item.venue},{" "}
                      {item.location}
                    </span>
                    <span className="edition-card-meta">
                      <Icon name="calendar" size={18} /> {item.date}
                      {item.projects?.length > 0 &&
                        ` · ${item.projects.length} proyectos`}
                    </span>
                  </span>
                  <span className="edition-card-arrow" aria-hidden="true">
                    <Icon name="arrow" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section
        className="section section-alt"
        aria-labelledby="proyectos-title"
      >
        <div className="container">
          <SectionHead
            id="proyectos-title"
            eyebrow="Proyectos de la comunidad"
            title="Nacieron en un PyCamp"
            lead="Proyectos propuestos por participantes y desarrollados en equipo durante las ediciones. Todo el código está en GitHub: ¡se aceptan contribuciones!"
          />
          <ul className="featured-projects" role="list">
            {projects.map((project) => (
              <li key={project.name}>
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="card"
                >
                  <Icon name="github" />
                  <span>
                    <strong>{project.name}</strong>
                    <span className="muted">{project.description}</span>
                  </span>
                  <Icon name="external" size={20} />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CTA
        title="¿Te apuntas a la próxima?"
        text={`Todo esto pasó en ediciones anteriores. Mira cómo será el PyCamp ${next.year} y cómo apuntarte.`}
      >
        <Button to="/event" arrow>
          Ver el PyCamp {next.year}
        </Button>
        <Button to="/faqs" variant="secondary">
          Preguntas frecuentes
        </Button>
      </CTA>
    </>
  );
}

export default PreviousEditions;
