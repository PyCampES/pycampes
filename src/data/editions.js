import {
  photo2022,
  photo2023,
  photo2024,
  photo2025,
  photo2026,
  editionPhotoFiles,
} from "../assets";

// [file, caption, alt] of each photo in src/assets/images/editions/<year>/,
// where file is the name without extension: "01" is 01.webp and 01-small.webp.
function photos(year, list) {
  return list.map(([number, caption, alt]) => {
    const file = `./images/editions/${year}/${number}`;
    return {
      src: editionPhotoFiles[`${file}.webp`],
      thumb: editionPhotoFiles[`${file}-small.webp`],
      caption,
      alt,
    };
  });
}

// Past editions, newest first. Used by the "Ediciones anteriores" list and by
// each edition's own page (/previous-editions/<year>).
// - cover: the photo on the list card and the edition's page.
// - album: the full Google Photos album.
// - venueUrl: the venue's official website.
// - projects: the projects worked on, from the repositories of the PyCampES
//   GitHub organization created during the edition, 5 at most. description is
//   optional.
// - photos: the best photos of the edition, for its page (see photos()), 10
//   plus the board. The first one goes in the intro, behind the cover, and the
//   other 9 in the wall, in its order: the 1st, 5th and 7th of the wall are
//   shown tall, so they need a photo that can be cropped vertically.
// - board: the photo of the project board, only for the projects section. It
//   is the one captioned "El tablero de proyectos" in photos, taken out of
//   them so it is not shown twice.
const BOARD = "El tablero de proyectos";

const list = [
  {
    year: "2026",
    cover: photo2026,
    album: "https://photos.app.goo.gl/k8NAepAScdPj4q2h9",
    venue: "Encinar de Escardiel",
    venueUrl: "https://www.encinardeescardiel.com/",
    location: "Castilblanco de los Arroyos, Sevilla",
    date: "30 de abril al 3 de mayo",
    projects: [
      {
        name: "dj-tui",
        url: "https://github.com/PyCampES/dj-tui",
        description:
          "DJ mixer en la terminal, controlado con un controlador MIDI DDJ-200",
      },
      {
        name: "MedNERDS",
        url: "https://github.com/PyCampES/MedNERDS",
        description:
          "Reconocimiento de entidades médicas para estructurar datos",
      },
      {
        name: "logger-bot",
        url: "https://github.com/PyCampES/logger-bot",
        description:
          "Bot de Telegram para registrar entrenamientos con mensajes de voz",
      },
      { name: "calendar", url: "https://github.com/PyCampES/calendar" },
    ],
    photos: photos("2026", [
      ["01", "Foto de grupo", "El grupo sentado bajo las encinas"],
      ["10", "Comidas", "Participantes comiendo en el comedor"],
      ["02", "Llega el PyBus", "Participantes bajando del autobús al llegar"],
      [
        "04",
        "Programando a la sombra",
        "Participantes con portátiles en una mesa bajo los árboles",
      ],
      ["05", "LEDs", "Placa de prototipos con LEDs de colores encendidos"],
      [
        "08",
        "Hardware en equipo",
        "Varias personas alrededor de una mesa con placas y cables",
      ],
      [
        "06",
        "Pensando juntos",
        "Dos personas revisan unos papeles en una mesa al aire libre",
      ],
      ["12", "Por la noche", "Selfie del grupo bajo luces rojas"],
      [
        "09",
        "Charlas",
        "Una persona presenta frente a una pantalla en la sala",
      ],
      [
        "03",
        "Trofeo y regalos",
        "Trofeo y piezas impresas en 3D sobre una mesa",
      ],
      ["11", "El tablero de proyectos", "Tablero de proyectos lleno de fichas"],
    ]),
  },
  {
    year: "2025",
    cover: photo2025,
    album: "https://photos.app.goo.gl/Lw2M76V2bzYMZoFt6",
    venue: "Encinares de Escardiel",
    venueUrl: "https://www.encinardeescardiel.com/",
    location: "Castilblanco de los Arroyos, Sevilla",
    date: "1 al 4 de mayo",
    projects: [
      {
        name: "homecito",
        url: "https://github.com/PyCampES/homecito",
        description: "Primeros pasos con ESPHome y un ESP32",
      },
      {
        name: "coche-esp32",
        url: "https://github.com/PyCampES/coche-esp32",
        description:
          "Un coche RoverC Pro controlado con joystick y MicroPython",
      },
      {
        name: "ornitobeat",
        url: "https://github.com/PyCampES/ornitobeat",
        description: "Un juego con cantos de aves reales de Xeno-Canto",
      },
      {
        name: "salary-quiz",
        url: "https://github.com/PyCampES/salary-quiz",
        description: "Hablar de salarios con datos, en forma de quiz",
      },
      {
        name: "qr-vcard",
        url: "https://github.com/PyCampES/qr-vcard",
        description: "Tarjeta de contacto con código QR para conferencias",
      },
    ],
    photos: photos("2025", [
      [
        "01",
        "Presentación de proyectos",
        "Una persona presenta su proyecto frente a la sala",
      ],
      ["10", "En equipo", "Un grupo alrededor de un portátil"],
      [
        "02",
        "Programando al aire libre",
        "Participantes con portátiles en mesas bajo los árboles",
      ],
      [
        "03",
        "Hardware",
        "Dos participantes con un pequeño robot sobre la mesa",
      ],
      ["05", "Asado", "Carne a la parrilla sobre las brasas"],
      [
        "09",
        "Preparando la parrilla",
        "Participantes junto a la parrilla humeante entre los árboles",
      ],
      ["06", "Diseñando", "Tres personas dibujan en una tableta gráfica"],
      [
        "12",
        "Noches bajo las luces",
        "Patio con guirnaldas de luces por la noche",
      ],
      ["08", "Charlas", "Sala a oscuras con una presentación proyectada"],
      ["07", "Pegatinas", "Portátil cubierto de pegatinas"],
      [
        "04",
        "El tablero de proyectos",
        "Tablero de proyectos con fichas de cada día",
      ],
    ]),
  },
  {
    year: "2024",
    cover: photo2024,
    album: "https://photos.app.goo.gl/gPYLUEzDAokZ4PrQA",
    venue: "Casa de Colonias Aiguaviva",
    venueUrl: "https://www.casadecoloniesaiguaviva.net/",
    location: "Guixers, Lleida",
    date: "29 de marzo al 1 de abril",
    projects: [
      {
        name: "dojos",
        url: "https://github.com/PyCampES/dojos",
        description: "Los coding dojos del PyCamp 2024",
      },
      {
        name: "sorting-hat",
        url: "https://github.com/PyCampES/sorting-hat",
        description: "El Sombrero Seleccionador de Hogwarts, hecho juego",
      },
      {
        name: "ficamp",
        url: "https://github.com/PyCampES/ficamp",
        description: "Analiza los datos del banco para entender tus gastos",
      },
      {
        name: "wavefunction-mapmaking",
        url: "https://github.com/PyCampES/wavefunction-mapmaking",
        description: "Generación de mapas con wave function collapse",
      },
      { name: "pgmem", url: "https://github.com/PyCampES/pgmem" },
    ],
    photos: photos("2024", [
      [
        "01",
        "Llegada a Aiguaviva",
        "El grupo reunido en círculo frente a la casa de colonias",
      ],
      [
        "12",
        "Hamacas entre pinos",
        "Participantes descansando en hamacas entre los pinos",
      ],
      [
        "03",
        "Presentación de proyectos",
        "Una persona presenta un proyecto bajo la carpa",
      ],
      [
        "04",
        "Programando en equipo",
        "Participantes con portátiles alrededor de una mesa",
      ],
      [
        "05",
        "Junto a la piscina",
        "Un grupo trabaja en una mesa junto a la piscina",
      ],
      ["06", "Brindis", "Dos participantes brindan sonriendo"],
      [
        "07",
        "Torneo de videojuegos",
        "Partida de videojuegos proyectada en la pared",
      ],
      ["09", "Excursión por el bosque", "Participantes caminando entre pinos"],
      [
        "08",
        "Ganadores",
        "Cuatro personas posan frente al marcador proyectado",
      ],
      ["11", "Entre pinos", "La casa de colonias vista entre pinos"],
      [
        "10",
        "El tablero de proyectos",
        "Tablero de proyectos con post-its amarillos",
      ],
    ]),
  },
  {
    year: "2023",
    cover: photo2023,
    album: "https://photos.app.goo.gl/zmtyihL3B3KaBtpF9",
    venue: "El Bosc de la Massana",
    venueUrl: "https://lamassana.cat/",
    location: "Vilablareix, Girona",
    date: "7 al 10 de abril",
    projects: [
      {
        name: "PyLaser",
        url: "https://github.com/PyCampES/PyLaser",
        description: "Chalecos con MicroPython para jugar con láseres",
      },
      {
        name: "taller-django-2023",
        url: "https://github.com/PyCampES/taller-django-2023",
        description: "Taller de Django",
      },
      {
        name: "liveart-2023",
        url: "https://github.com/PyCampES/liveart-2023",
        description: "Live coding para hacer arte en directo",
      },
      {
        name: "kaggle-rps",
        url: "https://github.com/PyCampES/kaggle-rps",
        description:
          "Bots para la competición de piedra, papel o tijera de Kaggle",
      },
      {
        name: "rgisd",
        url: "https://github.com/PyCampES/rgisd",
        description: "Análisis de datos geoespaciales con Python",
      },
    ],
    photos: photos("2023", [
      ["01", "En equipo", "Un grupo abrazado mira a la cámara desde arriba"],
      [
        "09",
        "Con sombrero pirata",
        "Una persona con sombrero pirata presenta frente al tablero",
      ],
      ["02", "PyBus", "Selfie de participantes en el autobús"],
      [
        "03",
        "Presentación de proyectos",
        "Una persona presenta su proyecto bajo el porche",
      ],
      [
        "04",
        "Programando al sol",
        "Participantes con portátiles en mesas al aire libre",
      ],
      [
        "05",
        "Demo con LEDs",
        "Participantes con camisetas con LEDs verdes por la noche",
      ],
      [
        "06",
        "Pizarra y ESP32",
        "Explicación de un circuito con ESP32 en una pizarra",
      ],
      ["10", "Juegos", "Participantes jugando en el jardín"],
      ["07", "Comidas", "Selfie en una mesa del comedor"],
      ["12", "Atardecer", "Atardecer entre los árboles"],
      [
        "08",
        "El tablero de proyectos",
        "Tablero de proyectos con post-its de colores",
      ],
    ]),
  },
  {
    year: "2022",
    cover: photo2022,
    album: "https://photos.app.goo.gl/GSeufqbsjHvXLJxZA",
    venue: "El Bosc de la Massana",
    venueUrl: "https://lamassana.cat/",
    location: "Vilablareix, Girona",
    date: "15 al 18 de abril",
    projects: [
      {
        name: "mangapy",
        url: "https://github.com/PyCampES/mangapy",
        description: "Herramienta para traducir manga",
      },
      {
        name: "geosong",
        url: "https://github.com/PyCampES/geosong",
        description: "¿Qué música escucha la gente en cada sitio?",
      },
      {
        name: "moviescore",
        url: "https://github.com/PyCampES/moviescore",
        description: "Un servidor que habla con un bot de Telegram",
      },
      {
        name: "codigosecreto-api",
        url: "https://github.com/PyCampES/codigosecreto-api",
        description: "API con las palabras para jugar al Código Secreto",
      },
      {
        name: "pytron",
        url: "https://github.com/PyCampES/pytron",
        description: "Un juego reto del PyCamp",
      },
    ],
    photos: photos("2022", [
      [
        "01",
        "Primer PyCamp España",
        "El grupo en el comedor con el cartel de PyCamp 2022",
      ],
      ["09", "Chapas", "Chapas con el logo de PyCamp"],
      ["02", "PyBus", "Participantes con mascarilla en el autobús"],
      [
        "03",
        "Presentación de proyectos",
        "Una persona presenta su proyecto bajo el porche",
      ],
      [
        "06",
        "Programando en equipo",
        "Participantes con portátiles alrededor de una mesa",
      ],
      ["11", "Planificando", "Un grupo frente a una pizarra con post-its"],
      ["07", "Ping pong", "Partida de ping pong al atardecer"],
      ["12", "Depurando", "Tres personas miran una pantalla"],
      [
        "08",
        "Charlas",
        "Sala atenta a una presentación proyectada en la pared",
      ],
      ["10", "Comidas", "Participantes en la mesa con el cartel de PyCamp"],
      [
        "05",
        "El tablero de proyectos",
        "Tablero de proyectos con post-its amarillos",
      ],
    ]),
  },
];

export const editions = list.map((edition) => ({
  ...edition,
  photos: edition.photos.filter((photo) => photo.caption !== BOARD),
  board: edition.photos.find((photo) => photo.caption === BOARD),
}));
