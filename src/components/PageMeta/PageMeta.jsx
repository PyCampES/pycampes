import { useLocation } from "react-router-dom";
import { Head } from "vite-react-ssg";
import { edition } from "../../data/edition";
import { editions } from "../../data/editions";

// Title and description of each page, by its path. Without them every page
// had the home page's title and canonical URL, so search engines could take
// /event or /faqs for copies of the home page and leave them out.
const pages = {
  "/": {
    title: "PyCamp España | Python, comunidad y naturaleza",
    description:
      "PyCamp España: un encuentro de la comunidad Python para programar, aprender y compartir en plena naturaleza.",
  },
  "/event": {
    title: `PyCamp ${edition.year}: fechas, lugar y precio | PyCamp España`,
    description: `${edition.dates} en ${edition.venue}. Alojamiento, comidas y PyBus incluidos. Plazas limitadas a ${edition.maxAttendees} personas.`,
  },
  "/faqs": {
    title: "Preguntas frecuentes | PyCamp España",
    description:
      "Qué nivel de Python hace falta, cómo son las habitaciones, cómo funcionan los proyectos, qué llevar y todo lo demás.",
  },
  "/diversity": {
    title: "Código de conducta | PyCamp España",
    description:
      "Cómo cuidamos que todo el mundo esté a gusto en el PyCamp y con quién hablar si algo no va bien.",
  },
  "/previous-editions": {
    title: "Ediciones anteriores | PyCamp España",
    description: `Fotos y proyectos de las ${editions.length} ediciones del PyCamp España, desde ${editions.at(-1).year}.`,
  },
  "/press": {
    title: "Artículos y charlas | PyCamp España",
    description:
      "Lo que han escrito y contado sobre el PyCamp España quienes han ido.",
  },
  ...Object.fromEntries(
    editions.map(({ year, location }) => [
      `/previous-editions/${year}`,
      {
        title: `PyCamp ${year} | PyCamp España`,
        description: `Así fue el PyCamp ${year} en ${location}: fotos y proyectos.`,
      },
    ])
  ),
};

// Rendered once by Layout. Unknown paths get the 404 page, which search
// engines shouldn't index.
function PageMeta() {
  const path = useLocation().pathname.replace(/(.)\/$/, "$1");
  const page = pages[path];

  if (!page) {
    return (
      <Head>
        <meta charSet="utf-8" />
        <title>Página no encontrada | PyCamp España</title>
        <meta name="robots" content="noindex" />
      </Head>
    );
  }

  // BASE_URL is the site's full URL on Read the Docs (https://pycamp.es/2027/),
  // and the built pages are folders, so their URL ends in "/".
  const url =
    import.meta.env.BASE_URL + (path === "/" ? "" : `${path.slice(1)}/`);

  return (
    <Head>
      {/* Helmet puts its tags first: the charset has to be in the first
          1024 bytes, so it goes here and not in index.html. */}
      <meta charSet="utf-8" />
      <title>{page.title}</title>
      <meta name="description" content={page.description} />
      <link rel="canonical" href={url} />
      <meta property="og:title" content={page.title} />
      <meta property="og:description" content={page.description} />
      <meta property="og:url" content={url} />
      <meta name="twitter:title" content={page.title} />
      <meta name="twitter:description" content={page.description} />
    </Head>
  );
}

export default PageMeta;
