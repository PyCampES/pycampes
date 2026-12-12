import { Link } from "react-router-dom";
import Button from "../../components/Button/Button";
import CTA from "../../components/CTA/CTA";
import {
  iconArrowRight,
  iconCalendar,
  iconMapPin,
  iconSocialGithub,
} from "../../assets";
import { editions } from "../../data/editions";
import "./PreviousEditions.css";

const projectCount = editions.reduce(
  (total, edition) => total + edition.projects.length,
  0
);

function PreviousEditions() {
  return (
    <div className="previous-editions">
      <main className="page-fade">
        <section className="editions-hero">
          <div className="container">
            <h1 className="page-title">
              Ediciones <span className="highlight">anteriores</span>
            </h1>
            <p className="editions-description">
              Desde 2022, una vez al año, unas 30 personas se juntan cuatro días
              en una casa rural a programar. Así fue cada edición.
            </p>
          </div>
        </section>

        <section className="editions-list-section">
          <div className="container">
            <h2 id="momentos" className="editions-subtitle">
              Momentos de PyCamps anteriores
            </h2>
            {/* A flat list, newest first: photo on one side, data on the
                other, alternating sides on wide screens. */}
            <ol className="editions-list">
              {editions.map((edition, index) => (
                <li key={edition.year} id={edition.year}>
                  <Link
                    to={`/previous-editions/${edition.year}`}
                    className="editions-list-photo"
                    tabIndex={-1}
                    aria-hidden="true"
                  >
                    <img src={edition.cover} alt="" loading="lazy" />
                  </Link>
                  <div className="editions-list-text">
                    <span className="editions-list-number">
                      {editions.length - index}.ª edición
                    </span>
                    <h3>
                      <Link to={`/previous-editions/${edition.year}`}>
                        PyCamp <span className="highlight">{edition.year}</span>
                      </Link>
                    </h3>
                    <ul className="editions-list-meta">
                      <li>
                        <img src={iconCalendar} alt="" />
                        {edition.date} de {edition.year}
                      </li>
                      <li>
                        <img src={iconMapPin} alt="" />
                        {edition.venue}, {edition.location}
                      </li>
                    </ul>
                    <p className="editions-list-projects">
                      <strong>{edition.projects.length} proyectos:</strong>{" "}
                      {edition.projects
                        .map((project) => project.name)
                        .join(", ")}
                    </p>
                    <Link
                      to={`/previous-editions/${edition.year}`}
                      className="editions-list-more"
                    >
                      Ver fotos y proyectos
                      <img src={iconArrowRight} alt="" />
                    </Link>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="editions-projects">
          <div className="container editions-projects-container">
            <div>
              <h2 id="proyectos" className="editions-projects-title">
                Proyectos de la comunidad
              </h2>
              <p>
                Cada proyecto lo propone alguien que viene al PyCamp y se
                programa en equipo durante la edición. El código queda en
                GitHub: ¡se aceptan contribuciones!
              </p>
            </div>
            <dl className="editions-projects-stats">
              <div>
                <dt>ediciones</dt>
                <dd>{editions.length}</dd>
              </div>
              <div>
                <dt>proyectos en GitHub</dt>
                <dd>{projectCount}+</dd>
              </div>
            </dl>
            <Button
              variant="secondary"
              href="https://github.com/PyCampES"
              icon={
                <img src={iconSocialGithub} alt="" width="20" height="20" />
              }
            >
              Ver todo en GitHub
            </Button>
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
