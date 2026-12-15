// The Markdown format of a Trello board (described in README.md) and the plan
// that makes a board match a folder of cards.
//
// Folder and board are turned into the same model:
//   lists: [{ dir, name, cards: [card] }]
//   card:  { path, name, desc, labels: [name], due, checklists:
//            [{ name, items: [{ name, done }] }], attachments: [{ name, href }] }
//
// The plan only adds and changes: it never deletes a card, a checklist item or
// an attachment, and never touches what belongs to one year's board (which
// items are ticked, who a card is assigned to, comments). A card that is on
// the board but not in the folder is reported, and archived only with
// --con-borrados.

import { readFileSync, readdirSync, existsSync, statSync } from "node:fs";
import { join, relative } from "node:path";
import { parse as parseToml } from "smol-toml";
import { interpolate } from "../emails/build.mjs";

export const CHECKLIST = "## ☑ ";
export const ATTACHMENTS = "## 📎 Adjuntos";
export const COMMENTS = "## 💬 Comentarios";

// Trello stores the due date as a moment; cards of the template say it
// relative to the event, like days_before_event in the emails. 08:00 UTC is
// 9:00 in Madrid in winter.
const DUE_TIME = "T08:00:00.000Z";

export function slug(text) {
  return (
    text
      .normalize("NFKD")
      .replace(/[̀-ͯ]/g, "")
      .replace(/[^a-zA-Z0-9]+/g, "-")
      .replace(/^-|-$/g, "")
      .toLowerCase()
      .slice(0, 60)
      .replace(/-$/, "") || "tarjeta"
  );
}

function quote(value) {
  return JSON.stringify(String(value));
}

// --- Markdown -> model ------------------------------------------------------

function parseFrontMatter(text, path) {
  const parts = text.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
  if (!parts) {
    return { fields: {}, body: text };
  }
  const fields = {};
  for (const line of parts[1].split("\n")) {
    const field = line.match(/^(\w+):\s*"(.*)"\s*(#.*)?$/);
    if (field) {
      fields[field[1]] = JSON.parse(`"${field[2]}"`);
    } else if (line.trim() && !line.trim().startsWith("#")) {
      throw new Error(`${path}: no entiendo la línea «${line}» del encabezado`);
    }
  }
  return { fields, body: parts[2] };
}

function addDays(date, days) {
  const day = new Date(`${date}T00:00:00Z`);
  day.setUTCDate(day.getUTCDate() + days);
  return day.toISOString().slice(0, 10) + DUE_TIME;
}

function dueDate(fields, values, path) {
  if (fields.due) {
    return fields.due.length === 10 ? fields.due + DUE_TIME : fields.due;
  }
  const before = fields.days_before_event;
  const after = fields.days_after_event;
  if (before === undefined && after === undefined) {
    return null;
  }
  const start = values?.event_start;
  const end = values?.event_end || start;
  if (!start || String(start).startsWith("POR DEFINIR")) {
    throw new Error(`${path}: falta event_start en edition.toml`);
  }
  return before !== undefined
    ? addDays(start, -Number(before))
    : addDays(end, Number(after));
}

// values: the data of edition.toml, to replace ${name} in names, descriptions
// and checklist items. Without values (as in the dump of a board) the text is
// kept as it is.
export function parseCard(text, path, values) {
  const { fields, body } = parseFrontMatter(text.replace(/\r\n/g, "\n"), path);
  const fill = (s) => (values ? interpolate(s, values, path) : s);
  const lines = body.split("\n");
  const titleAt = lines.findIndex((line) => line.startsWith("# "));
  if (titleAt === -1) {
    throw new Error(`${path}: falta el título de la tarjeta (# Título)`);
  }
  const card = {
    path,
    name: fill(lines[titleAt].slice(2).trim()),
    labels: (fields.labels || "")
      .split(",")
      .map((label) => label.trim())
      .filter(Boolean),
    due: dueDate(fields, values, path),
    checklists: [],
    attachments: [],
    archived: fields.archived === "true",
  };
  const desc = [];
  let section = "desc";
  for (const line of lines.slice(titleAt + 1)) {
    if (line.startsWith(CHECKLIST)) {
      section = "checklist";
      card.checklists.push({
        name: fill(line.slice(CHECKLIST.length).trim()),
        items: [],
      });
    } else if (line.startsWith(ATTACHMENTS)) {
      section = "attachments";
    } else if (line.startsWith(COMMENTS)) {
      section = "comments";
    } else if (section === "desc") {
      desc.push(line);
    } else if (section === "checklist") {
      const item = line.match(/^- \[([ xX])\] (.*)$/);
      if (item) {
        card.checklists.at(-1).items.push({
          name: fill(item[2].trim()),
          done: item[1] !== " ",
        });
      } else if (line.trim()) {
        throw new Error(
          `${path}: en «${card.checklists.at(-1).name}» cada línea tiene que ser «- [ ] ítem»: ${line}`
        );
      }
    } else if (section === "attachments") {
      const link = line.match(/^- \[(.+?)\]\((.+?)\)/);
      if (link) {
        card.attachments.push({ name: link[1], href: decodeURI(link[2]) });
      }
    }
  }
  card.desc = fill(desc.join("\n").trim());
  return card;
}

export function readBoard(dir, values) {
  const file = join(dir, "tablero.toml");
  if (!existsSync(file)) {
    throw new Error(`Falta ${file} (las listas y las etiquetas del tablero)`);
  }
  const board = parseToml(readFileSync(file, "utf-8"));
  const lists = (board.lists || []).map((list) => {
    const listDir = join(dir, list.dir);
    const files = existsSync(listDir)
      ? readdirSync(listDir)
          .filter((name) => name.endsWith(".md"))
          .sort()
      : [];
    return {
      dir: list.dir,
      name: list.name,
      cards: files
        .filter((name) => statSync(join(listDir, name)).isFile())
        .map((name) =>
          parseCard(
            readFileSync(join(listDir, name), "utf-8"),
            relative(dir, join(listDir, name)),
            values
          )
        )
        .filter((card) => !card.archived),
    };
  });
  return { name: board.name, labels: board.labels || {}, lists };
}

// --- model -> Markdown (the dump) --------------------------------------------

export function renderCard(card) {
  const head = [];
  if (card.labels.length) head.push(`labels: ${quote(card.labels.join(", "))}`);
  if (card.due) head.push(`due: ${quote(card.due)}`);
  if (card.archived) head.push(`archived: "true"`);
  head.push(`# Tarjeta en Trello (la usa el volcado, no la plantilla)`);
  head.push(`trello: ${quote(card.url)}`);
  const out = ["---", ...head, "---", "", `# ${card.name}`, ""];
  if (card.desc) out.push(card.desc.trim(), "");
  for (const checklist of card.checklists) {
    out.push(`${CHECKLIST}${checklist.name}`, "");
    for (const item of checklist.items) {
      out.push(`- [${item.done ? "x" : " "}] ${item.name.trim()}`);
    }
    out.push("");
  }
  if (card.attachments.length) {
    out.push(ATTACHMENTS, "");
    for (const a of card.attachments) {
      out.push(`- [${a.name}](${encodeURI(a.href)})`);
    }
    out.push("");
  }
  if (card.comments?.length) {
    out.push(COMMENTS, "");
    for (const c of card.comments) {
      out.push(
        `### ${c.author}, ${c.date.slice(0, 10)}`,
        "",
        c.text.trim(),
        ""
      );
    }
  }
  return out.join("\n").trimEnd() + "\n";
}

export function renderToml(board) {
  const out = [
    `# Listas del tablero, en orden: la carpeta de cada una y su nombre en Trello.`,
    `name = ${quote(board.name)}`,
    "",
  ];
  for (const list of board.lists) {
    out.push(
      "[[lists]]",
      `dir = ${quote(list.dir)}`,
      `name = ${quote(list.name)}`,
      ""
    );
  }
  out.push("# Etiquetas: nombre = color de Trello.", "[labels]");
  for (const [name, color] of Object.entries(board.labels)) {
    out.push(`${quote(name)} = ${quote(color || "")}`);
  }
  return out.join("\n") + "\n";
}

// --- plan ---------------------------------------------------------------------

const same = (a, b) => (a || "").trim() === (b || "").trim();

// wanted: readBoard(); current: the board as trello.mjs reads it, with ids;
// ids: { [card.path]: trello card id } saved by earlier updates.
export function plan(wanted, current, ids = {}) {
  const ops = [];
  const notes = [];
  const listByName = new Map(current.lists.map((l) => [l.name, l]));
  const labelByName = new Map(current.labels.map((l) => [l.name, l]));
  const cardById = new Map();
  for (const list of current.lists) {
    for (const card of list.cards) cardById.set(card.id, { ...card, list });
  }
  const used = new Set();

  for (const [name, color] of Object.entries(wanted.labels)) {
    if (!labelByName.has(name)) {
      ops.push({ op: "createLabel", name, color: color || null });
    }
  }

  wanted.lists.forEach((list, listIndex) => {
    const pos = (listIndex + 1) * 1024;
    const existing = listByName.get(list.name);
    const listRef = existing ? existing.id : `list:${list.name}`;
    if (!existing) {
      ops.push({ op: "createList", ref: listRef, name: list.name, pos });
    }
    list.cards.forEach((card, cardIndex) => {
      const cardPos = (cardIndex + 1) * 1024;
      let found = ids[card.path] && cardById.get(ids[card.path]);
      if (!found && existing) {
        const byName = existing.cards.find(
          (c) => c.name === card.name && !used.has(c.id)
        );
        found = byName && cardById.get(byName.id);
      }
      if (!found) {
        ops.push({
          op: "createCard",
          ref: `card:${card.path}`,
          path: card.path,
          list: listRef,
          name: card.name,
          desc: card.desc,
          due: card.due,
          labels: card.labels,
          pos: cardPos,
        });
        for (const checklist of card.checklists) {
          ops.push({
            op: "createChecklist",
            card: `card:${card.path}`,
            path: card.path,
            name: checklist.name,
            items: checklist.items.map((i) => i.name),
          });
        }
        for (const a of card.attachments) {
          ops.push({
            op: "attach",
            card: `card:${card.path}`,
            path: card.path,
            ...a,
          });
        }
        return;
      }
      used.add(found.id);
      const change = {};
      if (!same(found.name, card.name)) change.name = card.name;
      if (!same(found.desc, card.desc)) change.desc = card.desc;
      if ((found.due || null) !== (card.due || null)) change.due = card.due;
      if (found.list.id !== existing?.id) change.list = listRef;
      const labels = [...card.labels].sort();
      if (JSON.stringify([...found.labels].sort()) !== JSON.stringify(labels)) {
        change.labels = labels;
      }
      if (Object.keys(change).length) {
        ops.push({
          op: "updateCard",
          card: found.id,
          path: card.path,
          before: {
            name: found.name,
            desc: found.desc,
            due: found.due,
            labels: found.labels,
            list: found.list.name,
          },
          change,
        });
      } else if (!ids[card.path]) {
        ops.push({ op: "link", card: found.id, path: card.path });
      }
      for (const checklist of card.checklists) {
        const have = found.checklists.find((c) => c.name === checklist.name);
        if (!have) {
          ops.push({
            op: "createChecklist",
            card: found.id,
            path: card.path,
            name: checklist.name,
            items: checklist.items.map((i) => i.name),
          });
          continue;
        }
        const names = new Set(have.items.map((i) => i.name.trim()));
        const missing = checklist.items.filter(
          (i) => !names.has(i.name.trim())
        );
        if (missing.length) {
          ops.push({
            op: "addItems",
            card: found.id,
            checklist: have.id,
            path: card.path,
            name: checklist.name,
            items: missing.map((i) => i.name),
          });
        }
        const wantedNames = new Set(checklist.items.map((i) => i.name.trim()));
        for (const item of have.items) {
          if (!wantedNames.has(item.name.trim())) {
            notes.push(
              `${card.path}: «${checklist.name}» tiene en Trello «${item.name}», que no está en el Markdown (no se borra)`
            );
          }
        }
      }
      for (const a of card.attachments) {
        if (
          !found.attachments.some((b) => b.name === a.name || b.url === a.href)
        ) {
          ops.push({ op: "attach", card: found.id, path: card.path, ...a });
        }
      }
    });
  });

  for (const card of cardById.values()) {
    if (!used.has(card.id) && !card.closed) {
      ops.push({
        op: "archiveCard",
        card: card.id,
        name: card.name,
        list: card.list.name,
        deletes: true,
      });
    }
  }
  return { ops, notes };
}

export function describe(op) {
  switch (op.op) {
    case "createLabel":
      return `+ etiqueta «${op.name}» (${op.color || "sin color"})`;
    case "createList":
      return `+ lista «${op.name}»`;
    case "createCard":
      return `+ tarjeta «${op.name}» (${op.path})`;
    case "createChecklist":
      return `+ checklist «${op.name}» con ${op.items.length} ítems en ${op.path}`;
    case "addItems":
      return `+ ${op.items.length} ítems en «${op.name}» de ${op.path}: ${op.items.join(" · ")}`;
    case "attach":
      return `+ adjunto «${op.name}» en ${op.path}`;
    case "updateCard":
      return `~ ${op.path}: cambia ${Object.keys(op.change).join(", ")}`;
    case "link":
      return `= ${op.path} es la tarjeta ${op.card} (solo se apunta)`;
    case "archiveCard":
      return `BORRA (archiva) la tarjeta «${op.name}» de «${op.list}»: no está en el Markdown`;
    default:
      return JSON.stringify(op);
  }
}
