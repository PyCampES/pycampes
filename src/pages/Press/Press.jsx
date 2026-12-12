import { useState } from "react";
import { Link } from "react-router-dom";
import CTA from "../../components/CTA/CTA";
import { iconArrowRightBrown, iconExternalLink } from "../../assets";
import { editions } from "../../data/editions";
import { press } from "../../data/press";
import "./Press.css";

const TYPES = {
  article: { label: "Artículo", plural: "Artículos", action: "Leer" },
  podcast: { label: "Podcast", plural: "Podcasts", action: "Escuchar" },
  newsletter: { label: "Newsletter", plural: "Newsletters", action: "Leer" },
  video: { label: "Vídeo", plural: "Vídeos", action: "Ver" },
  post: { label: "Post", plural: "Posts", action: "Ver" },
  mention: { label: "Mención", plural: "Menciones", action: "Ver" },
};

const MONTHS = [
  "enero",
  "febrero",
  "marzo",
  "abril",
  "mayo",
  "junio",
  "julio",
  "agosto",
  "septiembre",
  "octubre",
  "noviembre",
  "diciembre",
];

// "2026-06-09" -> "9 de junio de 2026"; "2022-03" -> "marzo de 2022";
// "2024" -> "2024".
function formatDate(date) {
  const [year, month, day] = date.split("-").map(Number);
  if (!month) return `${year}`;
  const monthYear = `${MONTHS[month - 1]} de ${year}`;
  return day ? `${day} de ${monthYear}` : monthYear;
}

function PressCard({ item }) {
  const type = TYPES[item.type];
  return (
    <article className={`card press-card press-card-${item.type}`}>
      <div className="press-card-top">
        <span className="press-card-type">{type.label}</span>
        <span className="press-card-source">{item.source}</span>
        {item.lang !== "es" && (
          <span className="press-card-lang" title="En inglés">
            {item.lang.toUpperCase()}
          </span>
        )}
      </div>

      <h3 className="press-card-title">
        <a href={item.url} target="_blank" rel="noopener noreferrer">
          {item.title}
        </a>
      </h3>

      <p className="press-card-summary">{item.summary}</p>

      <div className="press-card-bottom">
        <span className="press-card-meta">
          {item.author && <>{item.author} · </>}
          <time dateTime={item.date}>{formatDate(item.date)}</time>
        </span>
        <span className="press-card-action" aria-hidden="true">
          {type.action}
          <img src={iconExternalLink} alt="" />
        </span>
      </div>
    </article>
  );
}

function Press() {
  const [filter, setFilter] = useState("all");

  // One group per edition (the oldest is the 1st) and a last one for what
  // was published before the first edition, when the idea was announced.
  const groups = [
    ...editions.map((edition, index) => ({
      year: edition.year,
      title: `PyCamp ${edition.year}`,
      meta: `${editions.length - index}.ª edición · ${edition.location}`,
      cover: edition.cover,
      link: `/previous-editions/${edition.year}`,
    })),
    {
      year: "2019",
      title: "La idea",
      meta: "2019 · Antes de la primera edición",
    },
  ];

  const counts = Object.fromEntries(
    Object.keys(TYPES).map((type) => [
      type,
      press.filter((item) => item.type === type).length,
    ])
  );
  const filters = [
    { id: "all", label: "Todo", count: press.length },
    ...Object.entries(TYPES)
      .filter(([type]) => counts[type] > 0)
      .map(([type, { plural }]) => ({
        id: type,
        label: plural,
        count: counts[type],
      })),
  ];

  const visible = press.filter(
    (item) => filter === "all" || item.type === filter
  );

  return (
    <div className="press">
      <main className="page-fade">
        <section className="press-hero">
          <div className="container press-hero-container">
            <span className="press-eyebrow">Repercusiones</span>
            <h1 className="page-title">
              Se habla del <span className="highlight">PyCamp</span>
            </h1>
            <p className="press-description">
              Crónicas, podcasts y vídeos que publicaron personas y medios
              ajenos a la organización. Un archivo de lo que se ha contado de
              cada edición.
            </p>

            <div
              className="press-filters"
              role="group"
              aria-label="Filtrar por tipo"
            >
              {filters.map(({ id, label, count }) => (
                <button
                  key={id}
                  type="button"
                  className={`press-filter ${filter === id ? "active" : ""}`}
                  aria-pressed={filter === id}
                  onClick={() => setFilter(id)}
                >
                  {label}
                  <span className="press-filter-count">{count}</span>
                </button>
              ))}
            </div>
          </div>
        </section>

        <section className="press-timeline">
          <div className="container">
            {groups.map((group) => {
              const items = visible.filter((i) => i.edition === group.year);
              // When filtering, hide the groups with nothing of that type.
              if (filter !== "all" && items.length === 0) return null;
              return (
                <section
                  key={group.year}
                  className="press-edition"
                  aria-labelledby={`edicion-${group.year}`}
                >
                  <div className="press-edition-aside">
                    <div className="press-edition-sticky">
                      {group.cover && (
                        <img
                          src={group.cover}
                          alt=""
                          className="press-edition-cover"
                        />
                      )}
                      <h2
                        id={`edicion-${group.year}`}
                        className="press-edition-year"
                      >
                        {group.title}
                      </h2>
                      <p className="press-edition-meta">{group.meta}</p>
                      {group.link && (
                        <Link to={group.link} className="press-edition-link">
                          Ver la edición
                          <img src={iconArrowRightBrown} alt="" />
                        </Link>
                      )}
                    </div>
                  </div>

                  <div className="press-edition-items">
                    {items.length > 0 ? (
                      items.map((item) => (
                        <PressCard key={item.url} item={item} />
                      ))
                    ) : (
                      <div className="press-empty">
                        <p>
                          Aún no hay nada publicado sobre esta edición.
                          ¿Escribiste algo sobre el PyCamp {group.year}?{" "}
                          <a href="mailto:pycampes@gmail.com">
                            Mándanos el enlace
                          </a>
                          .
                        </p>
                      </div>
                    )}
                  </div>
                </section>
              );
            })}
          </div>
        </section>

        <CTA
          id="envia-un-enlace"
          title="¿Escribiste sobre el PyCamp?"
          description="Si publicaste una crónica, un vídeo, un hilo o un podcast sobre alguna edición, mándanos el enlace y lo añadimos a esta página."
          primaryButton={{
            text: "Enviar un enlace",
            href: "mailto:pycampes@gmail.com?subject=Repercusión%20del%20PyCamp",
          }}
          secondaryButton={{
            text: "Ediciones anteriores",
            to: "/previous-editions",
          }}
        />
      </main>
    </div>
  );
}

export default Press;
