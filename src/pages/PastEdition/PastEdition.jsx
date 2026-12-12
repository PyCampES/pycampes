import { Link } from "react-router-dom";
import Button from "../../components/Button/Button";
import CTA from "../../components/CTA/CTA";
import EditionsRow from "../../components/EditionsRow/EditionsRow";
import PhotoGallery from "../../components/PhotoGallery/PhotoGallery";
import { iconCalendar, iconMapPin, iconArrowRight } from "../../assets";
import { editions } from "../../data/editions";
import Projects from "./Projects";
import "./PastEdition.css";

// All editions in a row, oldest first, to jump between them. The one on the
// page is highlighted, and the last item goes to the edition being organized.
function Timeline({ edition }) {
  return (
    <nav className="past-edition-timeline" aria-label="Ediciones">
      <div className="container">
        <ol>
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
          <li className="past-edition-timeline-next">
            <Link to="/event" aria-label="Próxima edición">
              <span>Próxima</span>
              <img src={iconArrowRight} alt="" />
            </Link>
          </li>
        </ol>
      </div>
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
    <div className="past-edition">
      <main>
        <section className="page-fade past-edition-intro">
          <div className="container past-edition-intro-grid">
            <div className="past-edition-intro-text">
              <span className="past-edition-badge">
                {number}.ª edición · finalizada
              </span>
              <h1 className="past-edition-title">
                Así fue el{" "}
                <span className="highlight">PyCamp {edition.year}</span>
              </h1>
              <p>
                Cuatro días de proyectos, charlas y comunidad en {edition.venue}
                . Un repaso a lo que vivimos, en fotos.
              </p>
              <ul className="past-edition-meta">
                <li>
                  <img src={iconCalendar} alt="" />
                  {edition.date} de {edition.year}
                </li>
                <li>
                  <img src={iconMapPin} alt="" />
                  <span>
                    <a
                      href={edition.venueUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {edition.venue}
                    </a>
                    , {edition.location}
                  </span>
                </li>
              </ul>
              <Button variant="primary" href={edition.album}>
                Ver el álbum completo
              </Button>
            </div>

            {/* The group photo in front, the first photo of the list behind.
                That one is left out of the wall, so no photo shows twice. */}
            <div className="past-edition-stack">
              <img src={photos[0].thumb} alt="" className="stack-back" />
              <img
                src={edition.cover}
                alt={`Foto de grupo del PyCamp ${edition.year}`}
                className="stack-front"
              />
            </div>
          </div>
        </section>

        <Timeline edition={edition} />

        <section className="past-edition-photos">
          <div className="container">
            <h2 id="momentos" className="past-edition-heading">
              Momentos del PyCamp {edition.year}
            </h2>
            <PhotoGallery photos={photos.slice(1)} layout="masonry" />
          </div>
        </section>

        <Projects edition={edition} />

        <section className="past-edition-others">
          <div className="container">
            <h2 id="otras-ediciones" className="past-edition-heading">
              Otras ediciones
            </h2>
            <EditionsRow
              editions={editions.filter((item) => item !== edition)}
            />
          </div>
        </section>

        <CTA
          id="apuntate"
          title="¿Te lo perdiste?"
          description="Mira cómo será la próxima edición y cómo apuntarte."
          primaryButton={{ text: "Ver la próxima edición", to: "/event" }}
          secondaryButton={{
            text: "Todas las ediciones",
            to: "/previous-editions",
          }}
        />
      </main>
    </div>
  );
}

export default PastEdition;
