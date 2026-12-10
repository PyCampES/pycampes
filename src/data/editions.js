import {
  photo2022,
  photo2023,
  photo2024,
  photo2025,
  photo2026,
  editionPhotoFiles,
} from "../assets";

// [caption, alt] of each photo in src/assets/images/editions/<year>/, in
// order: the first one is 01.webp, and so on.
function photos(year, list) {
  return list.map(([caption, alt], index) => {
    const number = String(index + 1).padStart(2, "0");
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
// - photos: the best photos of the edition, for its page (see photos()).
export const editions = [
  {
    year: "2026",
    cover: photo2026,
    album: "https://photos.app.goo.gl/k8NAepAScdPj4q2h9",
    venue: "Encinar de Escardiel",
    venueUrl: "https://www.encinardeescardiel.com/",
    location: "Castilblanco de los Arroyos, Sevilla",
    date: "30 de abril al 3 de mayo",
    photos: photos("2026", [
      ["Foto de grupo", "El grupo sentado bajo las encinas"],
      ["Llega el PyBus", "Participantes bajando del autobús al llegar"],
      ["Trofeo y regalos", "Trofeo y piezas impresas en 3D sobre una mesa"],
      [
        "Programando a la sombra",
        "Participantes con portátiles en una mesa bajo los árboles",
      ],
      ["LEDs", "Placa de prototipos con LEDs de colores encendidos"],
      [
        "Pensando juntos",
        "Dos personas revisan unos papeles en una mesa al aire libre",
      ],
      [
        "Torneo de videojuegos",
        "Un participante con el trofeo frente a un videojuego proyectado",
      ],
      [
        "Hardware en equipo",
        "Varias personas alrededor de una mesa con placas y cables",
      ],
      ["Charlas", "Una persona presenta frente a una pantalla en la sala"],
      ["Comidas", "Participantes comiendo en el comedor"],
      ["El tablero de proyectos", "Tablero de proyectos lleno de fichas"],
      ["Por la noche", "Selfie del grupo bajo luces rojas"],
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
    photos: photos("2025", [
      ["Foto de grupo", "Foto de grupo con las manos en alto"],
      [
        "Programando al aire libre",
        "Participantes con portátiles en mesas bajo los árboles",
      ],
      ["Hardware", "Dos participantes con un pequeño robot sobre la mesa"],
      [
        "El tablero de proyectos",
        "Tablero de proyectos con fichas de cada día",
      ],
      ["Asado", "Carne a la parrilla sobre las brasas"],
      ["Diseñando", "Tres personas dibujan en una tableta gráfica"],
      ["Pegatinas", "Portátil cubierto de pegatinas"],
      ["Charlas", "Sala a oscuras con una presentación proyectada"],
      [
        "Preparando la parrilla",
        "Participantes junto a la parrilla humeante entre los árboles",
      ],
      ["En equipo", "Un grupo alrededor de un portátil"],
      ["Programando", "Participantes concentrados en la sala común"],
      ["Noches bajo las luces", "Patio con guirnaldas de luces por la noche"],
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
    photos: photos("2024", [
      [
        "Llegada a Aiguaviva",
        "El grupo reunido en círculo frente a la casa de colonias",
      ],
      ["Camino en el PyBus", "Embalse entre montañas visto desde el autobús"],
      [
        "Presentación de proyectos",
        "Una persona presenta un proyecto bajo la carpa",
      ],
      [
        "Programando en equipo",
        "Participantes con portátiles alrededor de una mesa",
      ],
      ["Junto a la piscina", "Un grupo trabaja en una mesa junto a la piscina"],
      ["Brindis", "Dos participantes brindan sonriendo"],
      [
        "Torneo de videojuegos",
        "Partida de videojuegos proyectada en la pared",
      ],
      ["Ganadores", "Cuatro personas posan frente al marcador proyectado"],
      ["Excursión por el bosque", "Participantes caminando entre pinos"],
      [
        "El tablero de proyectos",
        "Tablero de proyectos con post-its amarillos",
      ],
      ["Entre pinos", "La casa de colonias vista entre pinos"],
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
    photos: photos("2023", [
      ["En equipo", "Un grupo abrazado mira a la cámara desde arriba"],
      ["PyBus", "Selfie de participantes en el autobús"],
      [
        "Presentación de proyectos",
        "Una persona presenta su proyecto bajo el porche",
      ],
      [
        "Programando al sol",
        "Participantes con portátiles en mesas al aire libre",
      ],
      [
        "Demo con LEDs",
        "Participantes con camisetas con LEDs verdes por la noche",
      ],
      [
        "Pizarra y ESP32",
        "Explicación de un circuito con ESP32 en una pizarra",
      ],
      ["Comidas", "Selfie en una mesa del comedor"],
      [
        "El tablero de proyectos",
        "Tablero de proyectos con post-its de colores",
      ],
      [
        "Con sombrero pirata",
        "Una persona con sombrero pirata presenta frente al tablero",
      ],
      ["Juegos", "Participantes jugando en el jardín"],
      ["El Bosc de la Massana", "Edificio principal entre árboles"],
      ["Atardecer", "Atardecer entre los árboles"],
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
    photos: photos("2022", [
      [
        "Primer PyCamp España",
        "El grupo en el comedor con el cartel de PyCamp 2022",
      ],
      ["PyBus", "Participantes con mascarilla en el autobús"],
      [
        "Presentación de proyectos",
        "Una persona presenta su proyecto bajo el porche",
      ],
      ["Al aire libre", "Mesas de picnic bajo los árboles con participantes"],
      [
        "El tablero de proyectos",
        "Tablero de proyectos con post-its amarillos",
      ],
      [
        "Programando en equipo",
        "Participantes con portátiles alrededor de una mesa",
      ],
      ["Ping pong", "Partida de ping pong al atardecer"],
      ["Ping pong nocturno", "Partida de ping pong por la noche"],
      ["Chapas", "Chapas con el logo de PyCamp"],
      ["Comidas", "Participantes en la mesa con el cartel de PyCamp"],
      ["Planificando", "Un grupo frente a una pizarra con post-its"],
      ["Depurando", "Tres personas miran una pantalla"],
    ]),
  },
];
