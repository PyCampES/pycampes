import { useSyncExternalStore } from "react";
import {
  iconProjectGithub,
  iconArrowRightBrown,
  iconExternalLink,
} from "../../assets";

const subscribeToNothing = () => () => {};

// PREVIEW ONLY: ?proyectos=1|2|3 picks the design. Removed once one is chosen.
function useVariant() {
  return useSyncExternalStore(
    subscribeToNothing,
    () => new URLSearchParams(window.location.search).get("proyectos") ?? "1",
    () => "1"
  );
}

function Intro({ edition }) {
  return (
    <>
      <h2 className="past-edition-heading">
        Proyectos del PyCamp {edition.year}
      </h2>
      <p className="projects-intro">
        Las ideas que se propusieron el primer día y en las que se trabajó en
        equipo. Todo el código está en GitHub: ¡se aceptan contribuciones!
      </p>
    </>
  );
}

/* 1. Tarjetas: like the community projects on the editions list. */
function Cards({ edition }) {
  return (
    <div className="projects-cards">
      {edition.projects.map((project) => (
        <article key={project.name} className="projects-card">
          <div className="projects-card-icon">
            <img src={iconProjectGithub} alt="" />
          </div>
          <div>
            <h3>{project.name}</h3>
            {project.description && <p>{project.description}</p>}
            <a href={project.url} target="_blank" rel="noopener noreferrer">
              Ver en GitHub
              <img src={iconArrowRightBrown} alt="" />
            </a>
          </div>
        </article>
      ))}
    </div>
  );
}

/* 2. Tablero: post-its on a board, like the one on the wall every PyCamp. */
function Board({ edition }) {
  return (
    <div className="projects-board">
      <div className="projects-board-header">
        <span>PyCamp {edition.year}</span>
        <span>Proyectos</span>
      </div>
      <ul>
        {edition.projects.map((project) => (
          <li key={project.name}>
            <a href={project.url} target="_blank" rel="noopener noreferrer">
              <strong>{project.name}</strong>
              {project.description && <span>{project.description}</span>}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* 3. Foto y lista: the edition's real project board next to the list. */
function PhotoList({ edition }) {
  const board = edition.photos.find(
    (photo) => photo.caption === "El tablero de proyectos"
  );
  return (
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
  );
}

const variants = { 1: Cards, 2: Board, 3: PhotoList };

function Projects({ edition }) {
  const variant = useVariant();
  const Variant = variants[variant] ?? Cards;
  if (!edition.projects?.length) {
    return null;
  }
  return (
    <section className={`past-edition-projects projects-variant-${variant}`}>
      <div className="container">
        <Intro edition={edition} />
        <Variant edition={edition} />
      </div>
    </section>
  );
}

export default Projects;
