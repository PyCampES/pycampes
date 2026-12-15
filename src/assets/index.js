// Central registry of all asset imports.
// New code should import assets from here, not from the subfolders directly,
// so paths only need to change in one place if files move.

// Logos
export { default as logoPycampWhite } from "./logos/pycamp-logo-white.webp";
export { default as logoPycampGrey } from "./logos/pycamp-logo-grey.png";
export { default as logoPythonEspana } from "./logos/pythonespana-logo.webp";
export { default as logoArgentinaEnPython } from "./logos/argentinaenpython-logo.webp";
export { default as logoEuroPython } from "./logos/europython-society-icon.webp";

// Icons
export { default as iconArrowRight } from "./icons/arrow-right.svg";
export { default as iconArrowRightBrown } from "./icons/arrow-right-brown.svg";
export { default as iconBinoculars } from "./icons/binoculars.svg";
export { default as iconBulb } from "./icons/bulb.svg";
export { default as iconCalendar } from "./icons/calendar.svg";
export { default as iconCamera } from "./icons/camera.svg";
export { default as iconCheckCircle } from "./icons/check-circle.svg";
export { default as iconClock } from "./icons/clock.svg";
export { default as iconCode } from "./icons/code.svg";
export { default as iconCroissant } from "./icons/croissant.svg";
export { default as iconDangerTriangle } from "./icons/danger-triangle.svg";
export { default as iconExternalLink } from "./icons/external-link.svg";
export { default as iconExternalLinkGreen } from "./icons/external-link-g.svg";
export { default as iconHeart } from "./icons/heart.svg";
export { default as iconHome } from "./icons/home.svg";
export { default as iconMail } from "./icons/mail.svg";
export { default as iconMapPin } from "./icons/map-pin.svg";
export { default as iconMessage } from "./icons/message.svg";
export { default as iconProjectGithub } from "./icons/project-github.svg";
export { default as iconPuzzle } from "./icons/puzzle.svg";
export { default as iconQuestionCircle } from "./icons/question-circle.svg";
export { default as iconShield } from "./icons/shield.svg";
export { default as iconSocialGithub } from "./icons/social-github.svg";
export { default as iconSocialLinkedin } from "./icons/social-linkedin.svg";
export { default as iconSocialMail } from "./icons/social-mail.svg";
export { default as iconSocialTelegram } from "./icons/social-telegram.svg";
export { default as iconSocialTwitter } from "./icons/social-twitter.svg";
export { default as iconTrain } from "./icons/train.svg";
export { default as iconTrees } from "./icons/trees.svg";
export { default as iconUsers } from "./icons/users.svg";
export { default as iconUsersGroup } from "./icons/users-group.svg";
export { default as iconWifi } from "./icons/wifi.svg";

// Home hero photo. public/images/pycamp-group-photo.jpg stays as the
// og:image, since some link previews don't show WebP.
export { default as photoGroup } from "./images/pycamp-group-photo.webp";

// Past edition cover photos
export { default as photo2022 } from "./images/pycamp-cover-2022.webp";
export { default as photo2023 } from "./images/pycamp-cover-2023.webp";
export { default as photo2024 } from "./images/pycamp-cover-2024.webp";
export { default as photo2025 } from "./images/pycamp-cover-2025.webp";
export { default as photo2026 } from "./images/pycamp-cover-2026.webp";

// Photos from the past editions' albums for the home page ("¿Qué es el
// PyCamp?") and the event page ("Un día en el PyCamp"), 1000px on the long
// side.
export { default as photoBoard2023 } from "./images/experience/2023-tablero.webp";
export { default as photoWhiteboard2023 } from "./images/experience/2023-pizarra.webp";
export { default as photoAfternoonHack2023 } from "./images/experience/2023-hack-tarde.webp";
export { default as photoDemo2024 } from "./images/experience/2024-demo.webp";
export { default as photoBreakfast2024 } from "./images/experience/2024-desayuno.webp";
export { default as photoLunch2024 } from "./images/experience/2024-comida.webp";
export { default as photoSharedTable2024 } from "./images/experience/2024-mesa-compartida.webp";
export { default as photoSelfieCircle2022 } from "./images/experience/2022-selfie-circulo.webp";
export { default as photoSelfie2026 } from "./images/experience/2026-selfie.webp";
export { default as photoBoardGames2022 } from "./images/experience/2022-juegos-de-mesa.webp";

// Venue photos (Can Masriera, courtesy of the venue): 1600px wide for the
// lightbox, and a *Small version for the mosaic.
export { default as venueAerial } from "./images/venue/can-masriera-aerea.webp";
export { default as venueAerialSmall } from "./images/venue/can-masriera-aerea-small.webp";
export { default as venueSeaView } from "./images/venue/can-masriera-vista-mar.webp";
export { default as venueSeaViewSmall } from "./images/venue/can-masriera-vista-mar-small.webp";
export { default as venuePines } from "./images/venue/can-masriera-pinos.webp";
export { default as venuePinesSmall } from "./images/venue/can-masriera-pinos-small.webp";
export { default as venuePoolTower } from "./images/venue/can-masriera-piscina-torre.webp";
export { default as venuePoolTowerSmall } from "./images/venue/can-masriera-piscina-torre-small.webp";
export { default as venueLounge } from "./images/venue/can-masriera-sala.webp";
export { default as venueLoungeSmall } from "./images/venue/can-masriera-sala-small.webp";
// Only in the lightbox, no small version
export { default as venueFacade } from "./images/venue/can-masriera-fachada.webp";
export { default as venuePoolPergola } from "./images/venue/can-masriera-piscina-pergola.webp";
export { default as venuePinesTower } from "./images/venue/can-masriera-pinos-torre.webp";
export { default as venueClearing } from "./images/venue/can-masriera-explanada.webp";
export { default as venueLivingRoom } from "./images/venue/can-masriera-sala-estar.webp";

// Best photos of each past edition, by path: editions/<year>/<NN>.webp (1600px,
// for the lightbox) and <NN>-small.webp (800px, for the mosaic). Listed with
// their captions in src/data/editions.js.
export const editionPhotoFiles = import.meta.glob(
  "./images/editions/*/*.webp",
  { eager: true, import: "default" }
);

// Organizers' faces for the code of conduct, cut from experience/2026-selfie.webp.
export { default as photoManuel } from "./images/organizers/manuel.webp";
export { default as photoJohanna } from "./images/organizers/johanna.webp";
