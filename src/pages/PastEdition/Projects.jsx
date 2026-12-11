import Icon from "../../components/Icon/Icon";
import SectionHead from "../../components/SectionHead";

// The projects worked on during the edition: the photo of that year's project
// board (edition.board) next to a numbered list with links to GitHub.
function Projects({ edition }) {
  if (!edition.projects?.length) {
    return null;
  }
  const { board } = edition;

  return (
    <section className="section" aria-labelledby="proyectos-title">
      <div className="container">
        <SectionHead
          center
          id="proyectos-title"
          title={`Proyectos del PyCamp ${edition.year}`}
          lead="Las ideas que se propusieron el primer día y en las que se trabajó en equipo. Todo el código está en GitHub: ¡se aceptan contribuciones!"
        />

        <div className="board">
          {board && (
            <figure>
              <img src={board.thumb} alt={board.alt} loading="lazy" />
              <figcaption>El tablero de proyectos de {edition.year}</figcaption>
            </figure>
          )}
          <ol className="board-list" role="list">
            {edition.projects.map((project) => (
              <li key={project.name}>
                <a href={project.url} target="_blank" rel="noopener noreferrer">
                  <span className="board-list-name">
                    {project.name}
                    <Icon name="external" size={16} />
                  </span>
                  {project.description && (
                    <span className="muted">{project.description}</span>
                  )}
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
