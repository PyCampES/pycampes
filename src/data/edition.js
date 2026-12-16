// The edition being organized: the only data that changes every year. The
// event page (Event.full.jsx) and the home page read it. Most values are also
// in docs/emails/edition.toml (in brackets): `npm run edition:check` checks
// that both say the same.
// - ticketForm and projectsForm (registration_form_url, projects_form_url):
//   while ticketForm is null, the page shows the newsletter form instead of
//   the registration buttons. Never leave the previous edition's forms.
// - registrationOpens: when the registration buttons appear, checked with
//   the visitor's clock, so the page opens registration by itself. Until
//   then it shows the newsletter form. null means already open; set it to
//   null the next time the site is published after that moment, so the
//   static HTML (what search engines see) has the buttons too. To see the
//   page with registration open before that, use ?registration-open with
//   `npm run dev`.
// - maxAttendees (max_attendees): the number of places.
// - price (price): only one price is shown, even if pretix also sells a
//   support ticket. While it is null, the price card is hidden.
// - dates: the home page shows it in a label on the photo, linking to the
//   event page. null hides the label (while the edition has no dates).
export const edition = {
  year: "2027",
  dates: "25 - 28 Marzo 2027",
  datesDescription:
    "Semana Santa, de jueves por la mañana a domingo por la tarde. 4 días intensivos de código y comunidad en un entorno natural.",
  venue: "Masia Can Masriera, Barcelona",
  venueMapsUrl: "https://maps.app.goo.gl/HvQUf43ZA9qbURm38",
  venueDescription:
    "Una masía en Sant Andreu de Llavaneres (Maresme), a menos de una hora de Barcelona, con todas las comodidades para trabajar y descansar.",
  pybusFrom: "Barcelona (Estació de França)",
  ticketForm: "https://forms.gle/PMjYL9EnV8C2638V7",
  registrationOpens: "2026-12-13T18:00:00+01:00",
  projectsForm: "https://forms.gle/CRAReJVvT97aZ2f3A",
  price: "300 €",
  maxAttendees: 30,
};
