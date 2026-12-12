import { iconExternalLink } from "../../assets";

// The projects worked on during the edition: the photo of that year's project
// board (edition.board) next to a numbered list with links to GitHub.
function Projects({ edition }) {
  if (!edition.projects?.length) {
    return null;
  }
  const { board } = edition;

  return (
    <section className="past-edition-projects">
      <div className="container">
        <h2 id="proyectos" className="past-edition-heading">
          Proyectos del PyCamp {edition.year}
        </h2>
        <p className="projects-intro">
          Las ideas que se propusieron el primer día y en las que se trabajó en
          equipo. Todo el código está en GitHub: ¡se aceptan contribuciones!
        </p>

        <div className="projects-photo-list">
          {board && (
            <figure>
              <img src={board.thumb} alt={board.alt} loading="lazy" />
              <figcaption>El tablero de proyectos de {edition.year}</figcaption>
            </figure>
          )}
          <ol>
            {edition.projects.map((project) => (
              <li key={project.name}>
                <a href={project.url} target="_blank" rel="noopener noreferrer">
                  <span className="projects-photo-list-name">
                    {project.name}
                    <img src={iconExternalLink} alt="" />
                  </span>
                  {project.description && <span>{project.description}</span>}
                </a>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

export default Projects;
