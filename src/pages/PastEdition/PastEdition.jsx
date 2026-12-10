import { Link } from "react-router-dom";
import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";
import Button from "../../components/Button/Button";
import PhotoGallery from "../../components/PhotoGallery/PhotoGallery";
import { iconCalendar, iconMapPin, iconArrowRight } from "../../assets";
import { editions } from "../../data/editions";
import Projects from "./Projects";
import "./PastEdition.css";

// All editions in a row, oldest first, to jump between them. The one on the
// page is highlighted, and the last item goes to the edition being organized.
// The page shows it twice: under the intro and at the end.
function Timeline({ edition, label }) {
  return (
    <nav className="past-edition-timeline" aria-label={label}>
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
            <Link to="/event">
              Próxima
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
      <Navbar />

      <main>
        <section className="past-edition-intro">
          <div className="container past-edition-intro-grid">
            <div className="past-edition-intro-text">
              <span className="past-edition-badge">
                {number}.ª edición · finalizada
              </span>
              <h1 className="past-edition-title">
                Así fue el{" "}
                <span className="past-edition-title-highlight">
                  PyCamp {edition.year}
                </span>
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

        <Timeline edition={edition} label="Ediciones" />

        <section className="past-edition-photos">
          <div className="container">
            <h2 className="past-edition-heading">
              Momentos del PyCamp {edition.year}
            </h2>
            <PhotoGallery photos={photos.slice(1)} layout="masonry" />
          </div>
        </section>

        <Projects edition={edition} />

        <Timeline edition={edition} label="Ediciones (final de la página)" />

        <section className="past-edition-next">
          <div className="container">
            <h2 className="past-edition-heading">¿Te lo perdiste?</h2>
            <p>
              El próximo PyCamp ya está en marcha. Mira las fechas, el lugar y
              cómo apuntarte.
            </p>
            <div className="past-edition-next-buttons">
              <Button variant="primary" to="/event">
                Ver la próxima edición
              </Button>
              <Button variant="secondary" to="/previous-editions">
                Todas las ediciones
              </Button>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default PastEdition;
