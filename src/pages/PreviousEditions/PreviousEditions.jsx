import CTA from "../../components/CTA/CTA";
import {
  iconCamera,
  iconExternalLink,
  iconMapPin,
  iconCalendar,
  iconProjectGithub,
  iconArrowRightBrown,
} from "../../assets";
import { Link } from "react-router-dom";
import { editions } from "../../data/editions";
import "./PreviousEditions.css";

function PreviousEditions() {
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

  return (
    <div className="previous-editions">
      <main className="page-fade">
        <section className="editions-hero">
          <div className="container editions-hero-container">
            <p className="eyebrow">Ediciones anteriores</p>
            <h1 className="page-title">
              {editions.length} ediciones,{" "}
              <span className="highlight">muchas historias</span>
            </h1>
            <p className="editions-description">
              Descubre todo lo que vivimos en ediciones pasadas
            </p>
          </div>
        </section>

        <section className="photo-gallery">
          <h2 id="momentos" className="editions-subtitle">
            Momentos de PyCamps anteriores
          </h2>
          <div className="container photo-gallery-container">
            {editions.map((edition) => (
              <article key={edition.year} className="card photo-card">
                <div className="photo-placeholder">
                  {edition.cover ? (
                    <img src={edition.cover} alt={`PyCamp ${edition.year}`} />
                  ) : (
                    <img src={iconCamera} alt="" className="placeholder-icon" />
                  )}
                </div>

                <Link
                  to={`/previous-editions/${edition.year}`}
                  className="photo-label"
                >
                  <span>PyCamp {edition.year}</span>
                  <img
                    src={iconArrowRightBrown}
                    alt=""
                    className="external-icon"
                  />
                </Link>

                <div className="photo-meta">
                  <div className="photo-meta-item">
                    <img src={iconMapPin} alt="" />
                    <span>
                      {edition.venue} - {edition.location}
                    </span>
                  </div>
                  <div className="photo-meta-item">
                    <img src={iconCalendar} alt="" />
                    <span>{edition.date}</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="projects">
          <div className="container projects-container">
            <p className="eyebrow">Proyectos de la comunidad</p>
            <h2 id="proyectos" className="projects-title">
              Nacieron en un <span className="highlight">PyCamp</span>
            </h2>
            <p className="projects-description">
              Proyectos propuestos por los participantes y desarrollados en
              equipo durante las ediciones de PyCamp. ¡se aceptan
              contribuciones!
            </p>

            <div className="projects-grid">
              {projects.map((project, index) => (
                <article key={index} className="card project-card">
                  <div className="project-icon">
                    <img src={iconProjectGithub} alt="" />
                  </div>

                  <h3 className="project-name">{project.name}</h3>
                  <p className="project-description">{project.description}</p>

                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-link"
                    aria-label={`Ver ${project.name} en Github`}
                  >
                    <span>Ver en Github</span>
                    <img src={iconArrowRightBrown} alt="" />
                  </a>

                  <span className="external-link">
                    <img src={iconExternalLink} alt="" />
                  </span>
                </article>
              ))}
            </div>
          </div>
        </section>

        <CTA
          id="apuntate"
          title="¿Te apuntas a la próxima?"
          description="Todo esto pasó en ediciones anteriores. Descubre cómo será la próxima y apúntate."
          primaryButton={{ text: "Ver próximo PyCamp", to: "/event" }}
          secondaryButton={{ text: "Preguntas frecuentes", to: "/faqs" }}
        />
      </main>
    </div>
  );
}

export default PreviousEditions;
