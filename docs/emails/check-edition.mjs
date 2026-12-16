// Checks that the web (src/data/edition.js) and the emails and forms
// (edition.toml) show the same edition data.
//
//   npm run edition:check
//   npm run edition:check -- <path or URL of edition.js>
//
// Only reads. Exits with 1 when a value differs. A value that is null in
// edition.js, or starts with "POR DEFINIR" in edition.toml, is not compared:
// between editions the web is emptied first (see docs/checklist-edicion.md).

import { readFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { parse as parseToml } from "smol-toml";

const HERE = dirname(fileURLToPath(import.meta.url));
const DEFAULT_WEB = join(HERE, "..", "..", "src", "data", "edition.js");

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

async function loadWeb(source) {
  const code = /^https?:\/\//.test(source)
    ? await (await fetch(source)).text()
    : readFileSync(resolve(source), "utf-8");
  const url = `data:text/javascript;base64,${Buffer.from(code).toString("base64")}`;
  return (await import(url)).edition;
}

const isSet = (value) =>
  value !== null &&
  value !== undefined &&
  !String(value).startsWith("POR DEFINIR");

const normalize = (text) => String(text).trim().toLowerCase();

// "25 - 28 Marzo 2027" in the web, event_start/event_end in edition.toml.
function datesMatch(webDates, toml) {
  const start = new Date(`${toml.event_start}T00:00:00Z`);
  const end = new Date(`${toml.event_end}T00:00:00Z`);
  const words = normalize(webDates).match(/[a-z\d]+/g) ?? [];
  return [
    String(start.getUTCDate()),
    String(end.getUTCDate()),
    MONTHS[start.getUTCMonth()],
    MONTHS[end.getUTCMonth()],
    String(end.getUTCFullYear()),
  ].every((part) => words.includes(part));
}

// The web shows a shorter venue: compare the name before "," or "(".
const venueName = (venue) => normalize(venue.split(/[,(]/)[0]);

const CHECKS = [
  ["year", "year", (web, toml) => normalize(web) === normalize(toml.year)],
  ["dates", "event_start, event_end", (web, toml) => datesMatch(web, toml)],
  ["venue", "venue", (web, toml) => venueName(web) === venueName(toml.venue)],
  [
    "venueMapsUrl",
    "venue_maps_url",
    (web, toml) => web === toml.venue_maps_url,
  ],
  [
    "pybusFrom",
    "pybus_city, pybus_meeting_point",
    (web, toml) =>
      normalize(web).includes(normalize(toml.pybus_city)) &&
      normalize(web).includes(normalize(toml.pybus_meeting_point)),
  ],
  [
    "ticketForm",
    "registration_form_url",
    (web, toml) => web === toml.registration_form_url,
  ],
  [
    "projectsForm",
    "projects_form_url",
    (web, toml) => web === toml.projects_form_url,
  ],
  ["price", "price", (web, toml) => normalize(web) === normalize(toml.price)],
  [
    "maxAttendees",
    "max_attendees",
    (web, toml) => String(web) === String(toml.max_attendees),
  ],
];

const source = process.argv[2] ?? DEFAULT_WEB;
const web = await loadWeb(source);
const toml = parseToml(readFileSync(join(HERE, "edition.toml"), "utf-8"));

let differences = 0;
for (const [webKey, tomlKeys, matches] of CHECKS) {
  const tomlValues = tomlKeys.split(", ").map((key) => toml[key]);
  const label = `${webKey} / ${tomlKeys}`;
  if (!isSet(web[webKey]) || !tomlValues.every(isSet)) {
    console.log(`  skip  ${label} (not set in one of them)`);
  } else if (matches(web[webKey], toml)) {
    console.log(`  ok    ${label}`);
  } else {
    differences++;
    console.log(`  DIFF  ${label}`);
    console.log(`          edition.js:   ${JSON.stringify(web[webKey])}`);
    console.log(
      `          edition.toml: ${tomlValues.map((v) => JSON.stringify(v)).join(", ")}`
    );
  }
}

console.log(
  differences
    ? `\n${differences} value(s) differ between ${source} and edition.toml.`
    : "\nedition.js and edition.toml match."
);
process.exit(differences ? 1 : 0);
