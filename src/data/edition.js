import {
  venueAerial,
  venueAerialSmall,
  venueSeaView,
  venueSeaViewSmall,
  venuePines,
  venuePinesSmall,
  venuePoolTower,
  venuePoolTowerSmall,
  venueLounge,
  venueLoungeSmall,
  venuePinesTower,
  venueClearing,
  venueFacade,
  venuePoolPergola,
  venueLivingRoom,
} from "../assets";

// The edition being organized: the only data that changes every year. The
// home page and the event page (/event) read it. Most values are also in
// docs/emails/edition.toml (in brackets).
//
// - dates: while it is null, the event page says the next edition is being
//   prepared and shows the newsletter form (no venue, price or schedule of
//   registration). Set it with the venue once both are confirmed.
// - ticketForm and projectsForm (registration_form_url, projects_form_url):
//   while ticketForm is null, the page shows the newsletter form instead of
//   the registration buttons. Never leave the previous edition's forms.
// - registrationOpens: when the registration buttons appear, checked with the
//   visitor's clock, so the page opens registration by itself. Until then it
//   shows the newsletter form. null means already open; set it to null the
//   next time the site is published after that moment, so the static HTML
//   (what search engines see) has the buttons too. To see the page with
//   registration open before that, use ?registration-open with `npm run dev`.
// - maxAttendees (max_attendees): the number of places.
// - price (price): only one price is shown, even if pretix also sells a
//   support ticket. While it is null, the price is hidden.
export const edition = {
  year: "2027",
  dates: "25 – 28 de marzo de 2027",
  datesShort: "25–28 mar 2027",
  datesDescription:
    "Semana Santa, de jueves por la mañana a domingo por la tarde.",
  venue: "Masia Can Masriera",
  venueCity: "Barcelona",
  venueMapsUrl: "https://maps.app.goo.gl/HvQUf43ZA9qbURm38",
  venueDescription:
    "Una masía en Sant Andreu de Llavaneres (Maresme), a menos de una hora de Barcelona, entre bosque y con vistas al mar.",
  pybusFrom: "Barcelona (Estació de França)",
  ticketForm: "https://forms.gle/PMjYL9EnV8C2638V7",
  registrationOpens: "2026-12-13T18:00:00+01:00",
  projectsForm: "https://forms.gle/CRAReJVvT97aZ2f3A",
  price: "300 €",
  maxAttendees: 30,

  // Venue photos for the event page (see PhotoGallery): the first one is
  // shown large and only the first 5 are in the mosaic. Change them together
  // with venue.
  venuePhotos: [
    {
      src: venueAerial,
      thumb: venueAerialSmall,
      alt: "Vista aérea de la masía Can Masriera rodeada de bosque",
      caption: "En medio del bosque",
    },
    {
      src: venueSeaView,
      thumb: venueSeaViewSmall,
      alt: "Terraza de la masía con vista al mar entre los árboles",
      caption: "Vistas al mar",
    },
    {
      src: venuePines,
      thumb: venuePinesSmall,
      alt: "Explanada con pinos y bancos frente a la masía",
      caption: "Al aire libre",
      // keep the statue on the left edge out of the crop
      focus: "right center",
    },
    {
      src: venuePoolTower,
      thumb: venuePoolTowerSmall,
      alt: "Piscina con pérgola y la torre de la masía al fondo",
      caption: "Piscina",
    },
    {
      src: venueLounge,
      thumb: venueLoungeSmall,
      alt: "Sala con chimenea y mesas redondas",
      caption: "Salas comunes",
    },
    // From here on, only in the lightbox
    {
      src: venuePinesTower,
      alt: "Pinos y un banco con la torre de la masía al fondo",
      caption: "Entre pinos",
    },
    {
      src: venueClearing,
      alt: "Explanada a la sombra de los pinos",
      caption: "Sombra de pinos",
    },
    {
      src: venueFacade,
      alt: "Fachada de piedra de la masía con su puerta de madera",
      caption: "La masía",
    },
    {
      src: venuePoolPergola,
      alt: "Pérgola de madera reflejada en el agua de la piscina",
      caption: "Piscina",
    },
    {
      src: venueLivingRoom,
      alt: "Sala de estar con sofás, mesa baja y televisión",
      caption: "Sala de estar",
    },
  ],
};
