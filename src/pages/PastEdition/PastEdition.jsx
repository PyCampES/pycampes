import { Link } from "react-router-dom";
import Button from "../../components/Button/Button";
import CTA from "../../components/CTA/CTA";
import Icon from "../../components/Icon/Icon";
import PageMeta from "../../components/PageMeta";
import PhotoGallery from "../../components/PhotoGallery/PhotoGallery";
import SectionHead from "../../components/SectionHead";
import { editions } from "../../data/editions";
import { edition as next } from "../../data/edition";
import Projects from "./Projects";
import "./PastEdition.css";

// All editions in a row, oldest first, to jump between them. The one on the
// page is highlighted, and the last item goes to the edition being organized.
// The page shows it twice: under the intro and at the end.
function Timeline({ edition, label }) {
  return (
    <nav className="timeline" aria-label={label}>
      <ol className="container" role="list">
        {[...editions].reverse().map((item) => (
          <li key={item.year}>
            <Link
              to={`/previous-editions/${item.year}`}
              aria-current={item === edition ? "page" : undefined}
            >
              {item.year}
            </Link>
          </li>
        ))}
        <li className="timeline-next">
          <Link to="/event">
            Próxima
            <Icon name="arrow" size={18} />
          </Link>
        </li>
      </ol>
    </nav>
  );
}

// The page of a past edition: what it was like, with its best photos. Its data
// and photos are in src/data/editions.js.
function PastEdition({ year }) {
  const edition = editions.find((item) => item.year === year);
  const { photos } = edition;
  // 2022 was the 1st edition: editions is newest first.
  const number = editions.length - editions.indexOf(edition);

  return (
    <>
      <PageMeta
        title={`PyCamp ${edition.year}`}
        description={`Así fue el PyCamp ${edition.year} en ${edition.venue} (${edition.location}): fotos y proyectos.`}
      />

      <header className="past-intro">
        <div className="container past-intro-grid">
          <div className="past-intro-text">
            <p className="past-badge">{number}.ª edición · finalizada</p>
            <h1>
              Así fue el{" "}
              <span className="highlight">PyCamp {edition.year}</span>
            </h1>
            <p className="lead">
              Cuatro días de proyectos, charlas y comunidad en {edition.venue}.
              Un repaso a lo que vivimos, en fotos.
            </p>
            <ul className="past-meta" role="list">
              <li>
                <Icon name="calendar" size={20} />
                {edition.date} de {edition.year}
              </li>
              <li>
                <Icon name="pin" size={20} />
                <span>
                  <a
                    href={edition.venueUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link"
                  >
                    {edition.venue}
                  </a>
                  , {edition.location}
                </span>
              </li>
            </ul>
            <Button href={edition.album} arrow>
              Ver el álbum completo
            </Button>
          </div>

          {/* The group photo in front, the first photo of the list behind.
              That one is left out of the wall, so no photo shows twice. */}
          <div className="past-stack">
            <img src={photos[0].thumb} alt="" className="past-stack-back" />
            <img
              src={edition.cover}
              alt={`Foto de grupo del PyCamp ${edition.year}`}
              className="past-stack-front"
            />
          </div>
        </div>
      </header>

      <Timeline edition={edition} label="Ediciones" />

      <section className="section section-alt" aria-labelledby="momentos-title">
        <div className="container">
          <SectionHead
            center
            id="momentos-title"
            title={`Momentos del PyCamp ${edition.year}`}
          />
          <PhotoGallery photos={photos.slice(1)} layout="masonry" />
        </div>
      </section>

      <Projects edition={edition} />

      <Timeline edition={edition} label="Ediciones (final de la página)" />

      <CTA
        title="¿Te lo perdiste?"
        text={`Mira cómo será el PyCamp ${next.year} y cómo apuntarte.`}
      >
        <Button to="/event" arrow>
          Ver el PyCamp {next.year}
        </Button>
        <Button to="/previous-editions" variant="secondary">
          Todas las ediciones
        </Button>
      </CTA>
    </>
  );
}

export default PastEdition;
