// Articles, podcasts and mentions about PyCamp España written by people and
// media outside the organization, for the "En la prensa" page (/press).
// Grouped by the edition they talk about (edition: the year of the
// edition, as in src/data/editions.js), newest first inside each edition.
// - type: "article", "podcast", "newsletter" or "mention" (a short mention
//   inside a longer post or a list of events).
// - date: publication date, "YYYY-MM-DD". Use "YYYY-MM" when only the month
//   is known, or "YYYY" when only the year is.
// - author: optional, when the post names one.
// - lang: "es" or "en".
// - summary: one sentence, in our own words, about what it says of PyCamp.
export const press = [
  {
    edition: "2026",
    type: "article",
    title: "PyCamp España 2026: cuatro días de Python, naturaleza y comunidad",
    source: "Saturdays.AI",
    author: "Raul",
    date: "2026-06-09",
    lang: "es",
    url: "https://saturdays.ai/2026/06/09/pycamp-spain-2026/",
    summary:
      "Crónica de la edición en Encinar de Escardiel: charlas, debates, convivencia en la naturaleza y una organización que cuidó la logística y el código de conducta.",
  },
  {
    edition: "2025",
    type: "mention",
    title: "#PyCamp España :: May 1 - 4th :: Sevilla, Spain",
    source: "Linux.org (foro)",
    author: "dhubs",
    date: "2025-04-29",
    lang: "en",
    url: "https://www.linux.org/threads/pycamp-espa%C3%B1a-may-1-4th-sevilla-spain.56578/",
    summary:
      "Recomienda el PyCamp a la comunidad del foro: cuatro días con pensión completa para dedicarle todas las horas que quieras a ese proyecto pendiente.",
  },
  {
    edition: "2025",
    type: "mention",
    title: "Tickets, Sessions, & Call for 2026 Host Venues!",
    source: "Blog de EuroPython",
    author: "Mia Bajić",
    date: "2025-04-17",
    lang: "en",
    url: "https://blog.europython.eu/tickets-sessions-call-for-2026-host-venues/",
    summary:
      "Incluye el PyCamp de Sevilla entre los próximos eventos de la comunidad Python europea.",
  },
  {
    edition: "2025",
    type: "article",
    title: "PyCamp España 2025: The Ultimate Python Retreat in Spain",
    source: "Computer Languages (clcoding)",
    author: "Python Developer",
    date: "2025-02-14",
    lang: "en",
    url: "https://www.clcoding.com/2025/02/pycamp-espana-2025the-ultimate-python.html",
    summary:
      "Presenta la edición de Sevilla como un retiro para programar en Python en plena naturaleza y anima a inscribirse.",
  },
  {
    edition: "2024",
    type: "article",
    title: "Pycamp.ES 2024",
    source: "Medium",
    author: "Jamescolin",
    date: "2024",
    lang: "en",
    url: "https://medium.com/@jamescolin426/pycamp-es-2024-1bb7aaaf117c",
    summary: "Artículo sobre la edición de 2024 del PyCamp España.",
  },
  {
    edition: "2022",
    type: "article",
    title: "PyCamp 2022 - Going camping without bugs",
    source: "DEV Community",
    author: "Laysa Uchoa",
    date: "2022-05-05",
    lang: "en",
    url: "https://dev.to/laysauchoa/pycamp-2022-going-camping-without-bugs-1ih1",
    summary:
      "Crónica en primera persona del primer PyCamp de Europa: unas 25 personas colaborando cuatro días en proyectos de código abierto cerca de Girona.",
  },
  {
    edition: "2022",
    type: "article",
    title: "Our support for spanish Python activities: PyCamp & PyConES",
    source: "CodeSyntax",
    date: "2022-05-04",
    lang: "en",
    url: "https://www.codesyntax.com/en/blog/our-support-for-spanish-python-activities-pycamp-pycones",
    summary:
      "La empresa vasca explica su apoyo al primer PyCamp España y a la PyConES de ese año.",
  },
  {
    edition: "2022",
    type: "newsletter",
    title: "El noticiero de Juanlu, episodio 25",
    source: "El noticiero de Juanlu",
    author: "Juan Luis Cano Rodríguez",
    date: "2022-03",
    lang: "es",
    url: "https://buttondown.com/astrojuanlu/archive/episodio-25/",
    summary:
      "«Queda un mes para PyCamp España, un evento con muchísima trayectoria en Argentina y que por fin se hace en mi país natal».",
  },
  {
    edition: "2022",
    type: "podcast",
    title: "Podcast 69: PyCamp España",
    source: "Entre Dev y Ops",
    date: "2022-03-08",
    lang: "es",
    url: "https://www.entredevyops.es/podcasts/podcast-69.html",
    summary:
      "Episodio entero con parte del equipo organizador, semanas antes de la primera edición.",
  },
  {
    edition: "2022",
    type: "podcast",
    title: "Episode #272: The tools episode",
    source: "Python Bytes",
    author: "Michael Kennedy y Brian Okken",
    date: "2022-02-24",
    lang: "en",
    url: "https://pythonbytes.fm/episodes/show/272/the-tools-episode",
    summary:
      "Brian Okken anuncia el primer PyCamp Spain en los extras del episodio (minuto 36:36).",
  },
];
