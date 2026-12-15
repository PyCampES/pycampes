// Reads and edits a Trello board through the Trello REST API, with the board
// written as Markdown (one folder per list, one file per card: README.md).
//
//   npm run trello -- volcar <tablero> <carpeta>   board -> Markdown, with
//                                                  the attachments
//   npm run trello -- sync <carpeta> <tablero>     compares the folder with
//                                                  the board: shows the
//                                                  changes and writes
//                                                  build/trello.sync.json
//   npm run trello -- update [build/trello.sync.json] [--con-borrados]
//                                                  applies them
//   npm run trello -- crear "<nombre>"             creates an empty board
//
// <tablero> is the board's URL (trello.com/b/<id>/...) or its id.
// <carpeta> usually lives in the private repository humitos/pycamp-trello-board:
// the board has payments, contracts and names that are not for this one.
//
// `volcar` and `sync` change nothing in Trello. `update` and `crear` do, and
// need a yes first (AGENTS.md). `update` never deletes: a card that is on the
// board but not in the folder is archived only with --con-borrados, and it
// refuses a sync file if the board changed after it was written.
//
// Needs TRELLO_API_KEY and TRELLO_TOKEN in the environment: the key of a
// Power-Up made in https://trello.com/power-ups/admin and a token of the
// account, generated from that page.

import {
  existsSync,
  mkdirSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { basename, dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { globals } from "../emails/build.mjs";
import {
  describe,
  plan,
  readBoard,
  renderCard,
  renderToml,
  slug,
} from "./cards.mjs";

const HERE = dirname(fileURLToPath(import.meta.url));
const OUTPUT_DIR = join(HERE, "build");
const SYNC_FILE = join(OUTPUT_DIR, "trello.sync.json");
const API = "https://api.trello.com/1";
const { TRELLO_API_KEY: KEY, TRELLO_TOKEN: TOKEN } = process.env;

function fail(message) {
  console.error(message);
  process.exit(1);
}

// --- API ----------------------------------------------------------------------

const AUTH = `OAuth oauth_consumer_key="${KEY}", oauth_token="${TOKEN}"`;

async function api(method, path, params = {}, body) {
  const url = new URL(`${API}/${path}`);
  for (const [name, value] of Object.entries(params)) {
    if (value !== undefined) url.searchParams.set(name, value ?? "");
  }
  const response = await fetch(url, {
    method,
    headers: { Authorization: AUTH, Accept: "application/json" },
    body,
  });
  const text = await response.text();
  if (!response.ok) {
    throw new Error(`${method} ${path}: HTTP ${response.status} ${text}`);
  }
  return text ? JSON.parse(text) : null;
}

function boardId(board) {
  const match = String(board).match(/trello\.com\/b\/([^/]+)/);
  return match ? match[1] : board;
}

// The board in the same shape as readBoard() in cards.mjs, with Trello's ids.
async function fetchBoard(board, { closed = false } = {}) {
  const id = boardId(board);
  const info = await api("GET", `boards/${id}`, {
    fields: "name,url,shortLink,dateLastActivity",
  });
  const [lists, cards, checklists, labels] = await Promise.all([
    api("GET", `boards/${id}/lists`, {
      filter: "all",
      fields: "name,pos,closed",
    }),
    api("GET", `boards/${id}/cards/${closed ? "all" : "open"}`, {
      fields: "name,desc,due,dueComplete,idList,idLabels,pos,closed,url",
      attachments: "true",
      attachment_fields: "name,url,isUpload,bytes,fileName",
    }),
    api("GET", `boards/${id}/checklists`, {
      fields: "name,idCard,pos",
      checkItems: "all",
      checkItem_fields: "name,state,pos",
    }),
    api("GET", `boards/${id}/labels`, { fields: "name,color", limit: "1000" }),
  ]);
  const labelName = new Map(labels.map((l) => [l.id, l.name]));
  const byPos = (a, b) => a.pos - b.pos;
  const model = {
    id: info.id,
    shortLink: info.shortLink,
    name: info.name,
    url: info.url,
    lastActivity: info.dateLastActivity,
    labels: labels.filter((l) => l.name),
    lists: lists
      .sort(byPos)
      .map((l) => ({ id: l.id, name: l.name, closed: l.closed, cards: [] })),
  };
  const listById = new Map(model.lists.map((l) => [l.id, l]));
  for (const card of cards.sort(byPos)) {
    listById.get(card.idList)?.cards.push({
      id: card.id,
      url: card.url,
      name: card.name,
      desc: card.desc,
      due: card.due,
      closed: card.closed,
      labels: card.idLabels.map((id) => labelName.get(id)).filter(Boolean),
      checklists: checklists
        .filter((c) => c.idCard === card.id)
        .sort(byPos)
        .map((c) => ({
          id: c.id,
          name: c.name,
          items: c.checkItems.sort(byPos).map((i) => ({
            id: i.id,
            name: i.name,
            done: i.state === "complete",
          })),
        })),
      attachments: (card.attachments || []).map((a) => ({
        id: a.id,
        name: a.name,
        url: a.url,
        isUpload: a.isUpload,
        fileName: a.fileName,
      })),
    });
  }
  return model;
}

// --- volcar ---------------------------------------------------------------------

async function download(url, path) {
  const response = await fetch(url, { headers: { Authorization: AUTH } });
  if (!response.ok) {
    throw new Error(`GET ${url}: HTTP ${response.status}`);
  }
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, Buffer.from(await response.arrayBuffer()));
}

async function volcar(board, dir) {
  if (!board || !dir) fail("Uso: npm run trello -- volcar <tablero> <carpeta>");
  dir = resolve(dir);
  const model = await fetchBoard(board, { closed: true });
  const comments = await api("GET", `boards/${model.id}/actions`, {
    filter: "commentCard",
    limit: "1000",
  });
  const commentsByCard = new Map();
  for (const action of comments) {
    const list = commentsByCard.get(action.data.card.id) || [];
    list.push({
      author:
        action.memberCreator?.fullName || action.memberCreator?.username || "",
      date: action.date,
      text: action.data.text,
    });
    commentsByCard.set(action.data.card.id, list);
  }
  const lists = model.lists
    .filter((l) => !l.closed || l.cards.length)
    .map((l, i) => ({
      ...l,
      dir: `${String(i + 1).padStart(2, "0")}-${slug(l.name)}`,
    }));
  const ids = {};
  let files = 0;
  let downloads = 0;
  for (const list of lists) {
    for (const archived of [false, true]) {
      const cards = list.cards.filter((c) => c.closed === archived);
      const listDir = join(dir, archived ? "_archivadas" : "", list.dir);
      rmSync(listDir, { recursive: true, force: true });
      for (const [i, card] of cards.entries()) {
        const base = `${String(i + 1).padStart(2, "0")}-${slug(card.name)}`;
        const attachments = [];
        for (const a of card.attachments) {
          if (!a.isUpload) {
            attachments.push({ name: a.name, href: a.url });
            continue;
          }
          const file = `adjuntos/${base}/${a.fileName || a.name}`;
          await download(a.url, join(listDir, file));
          attachments.push({ name: a.name, href: file });
          downloads++;
        }
        const path = join(
          archived ? "_archivadas" : "",
          list.dir,
          `${base}.md`
        );
        mkdirSync(listDir, { recursive: true });
        writeFileSync(
          join(dir, path),
          renderCard({
            ...card,
            archived,
            attachments,
            comments: (commentsByCard.get(card.id) || []).reverse(),
          })
        );
        if (!archived) ids[path] = card.id;
        files++;
      }
    }
  }
  const labels = Object.fromEntries(model.labels.map((l) => [l.name, l.color]));
  writeFileSync(
    join(dir, "tablero.toml"),
    renderToml({
      name: model.name,
      labels,
      lists: lists.filter((l) => !l.closed),
    })
  );
  saveIds(dir, model.shortLink, ids);
  console.log(
    `${model.name}: ${files} tarjetas y ${downloads} adjuntos en ${dir}`
  );
}

// --- sync / update --------------------------------------------------------------

function idsFile(dir, shortLink) {
  return join(dir, ".trello", `${shortLink}.json`);
}

function loadIds(dir, shortLink) {
  const file = idsFile(dir, shortLink);
  return existsSync(file) ? JSON.parse(readFileSync(file, "utf-8")) : {};
}

function saveIds(dir, shortLink, ids) {
  mkdirSync(join(dir, ".trello"), { recursive: true });
  writeFileSync(idsFile(dir, shortLink), JSON.stringify(ids, null, 2) + "\n");
}

function undefinedValues(board) {
  const found = [];
  for (const list of board.lists) {
    for (const card of list.cards) {
      const text = JSON.stringify(card);
      if (text.includes("POR DEFINIR")) found.push(card.path);
    }
  }
  return found;
}

async function sync(dir, board) {
  if (!dir || !board) fail("Uso: npm run trello -- sync <carpeta> <tablero>");
  dir = resolve(dir);
  const wanted = readBoard(dir, globals);
  const pending = undefinedValues(wanted);
  if (pending.length) {
    fail(
      `Estas tarjetas tienen datos POR DEFINIR de edition.toml:\n  ${pending.join("\n  ")}`
    );
  }
  const current = await fetchBoard(board);
  const { ops, notes } = plan(wanted, current, loadIds(dir, current.shortLink));
  console.log(`${dir} → ${current.name} (${current.url})\n`);
  for (const op of ops) {
    console.log(describe(op));
    if (op.op === "updateCard") {
      for (const [field, value] of Object.entries(op.change)) {
        console.log(
          `    ${field}: ${JSON.stringify(op.before[field] ?? null)} → ${JSON.stringify(value)}`
        );
      }
    }
  }
  for (const note of notes) console.log(`! ${note}`);
  if (!ops.length) {
    console.log("No hay cambios.");
    return;
  }
  mkdirSync(OUTPUT_DIR, { recursive: true });
  writeFileSync(
    SYNC_FILE,
    JSON.stringify(
      {
        dir,
        board: current.id,
        shortLink: current.shortLink,
        lastActivity: current.lastActivity,
        ops,
      },
      null,
      2
    )
  );
  console.log(
    `\n${ops.length} cambios en ${SYNC_FILE}. Para aplicarlos: npm run trello -- update`
  );
}

async function update(file = SYNC_FILE, withDeletes = false) {
  const sync = JSON.parse(readFileSync(file, "utf-8"));
  const info = await api("GET", `boards/${sync.board}`, {
    fields: "dateLastActivity",
  });
  if (info.dateLastActivity !== sync.lastActivity) {
    fail(
      "El tablero cambió después del sync: vuelve a ejecutar `npm run trello -- sync`."
    );
  }
  const deletes = sync.ops.filter((op) => op.deletes);
  if (deletes.length && !withDeletes) {
    fail(
      `El sync archiva ${deletes.length} tarjetas que no están en el Markdown. Si es lo que quieres, añade --con-borrados.`
    );
  }
  const ids = loadIds(sync.dir, sync.shortLink);
  const refs = {};
  const id = (ref) => refs[ref] || ref;
  const labels = new Map(
    (
      await api("GET", `boards/${sync.board}/labels`, {
        fields: "name",
        limit: "1000",
      })
    )
      .filter((l) => l.name)
      .map((l) => [l.name, l.id])
  );
  const labelIds = (names) =>
    names
      .map((name) => {
        if (!labels.has(name))
          throw new Error(`No existe la etiqueta «${name}» en el tablero`);
        return labels.get(name);
      })
      .join(",");
  for (const op of sync.ops) {
    console.log(describe(op));
    switch (op.op) {
      case "createLabel": {
        const label = await api("POST", "labels", {
          idBoard: sync.board,
          name: op.name,
          color: op.color ?? undefined,
        });
        labels.set(op.name, label.id);
        break;
      }
      case "createList":
        refs[op.ref] = (
          await api("POST", "lists", {
            idBoard: sync.board,
            name: op.name,
            pos: op.pos,
          })
        ).id;
        break;
      case "createCard": {
        const card = await api("POST", "cards", {
          idList: id(op.list),
          name: op.name,
          desc: op.desc,
          due: op.due ?? undefined,
          pos: op.pos,
          idLabels: labelIds(op.labels),
        });
        refs[op.ref] = card.id;
        ids[op.path] = card.id;
        break;
      }
      case "createChecklist": {
        const checklist = await api("POST", "checklists", {
          idCard: id(op.card),
          name: op.name,
        });
        for (const item of op.items) {
          await api("POST", `checklists/${checklist.id}/checkItems`, {
            name: item,
            pos: "bottom",
          });
        }
        break;
      }
      case "addItems":
        for (const item of op.items) {
          await api("POST", `checklists/${op.checklist}/checkItems`, {
            name: item,
            pos: "bottom",
          });
        }
        break;
      case "attach": {
        if (/^https?:\/\//.test(op.href)) {
          await api("POST", `cards/${id(op.card)}/attachments`, {
            name: op.name,
            url: op.href,
          });
        } else {
          const path = resolve(sync.dir, dirname(op.path), op.href);
          const form = new FormData();
          form.append("name", op.name);
          form.append("file", new Blob([readFileSync(path)]), basename(path));
          await api("POST", `cards/${id(op.card)}/attachments`, {}, form);
        }
        break;
      }
      case "updateCard": {
        const { name, desc, due, list, labels: cardLabels } = op.change;
        await api("PUT", `cards/${op.card}`, {
          name,
          desc,
          due: due === undefined ? undefined : (due ?? ""),
          idList: list === undefined ? undefined : id(list),
          idLabels: cardLabels === undefined ? undefined : labelIds(cardLabels),
        });
        ids[op.path] = op.card;
        break;
      }
      case "link":
        ids[op.path] = op.card;
        break;
      case "archiveCard":
        await api("PUT", `cards/${op.card}`, { closed: "true" });
        break;
    }
    saveIds(sync.dir, sync.shortLink, ids);
  }
  rmSync(file);
  console.log("Hecho.");
}

async function crear(name) {
  if (!name) fail('Uso: npm run trello -- crear "PyCamp 2028"');
  const board = await api("POST", "boards", {
    name,
    defaultLists: "false",
    defaultLabels: "false",
  });
  console.log(`Creado «${board.name}»: ${board.url}`);
}

// --- main -------------------------------------------------------------------------

const [command, ...args] = process.argv.slice(2);
const positional = args.filter((a) => !a.startsWith("--"));
if (!["volcar", "sync", "update", "crear"].includes(command)) {
  fail(
    "Uso: npm run trello -- volcar|sync|update|crear (ver docs/trello/README.md)"
  );
}
if (!KEY || !TOKEN) {
  fail("Faltan TRELLO_API_KEY y TRELLO_TOKEN (ver docs/trello/README.md).");
}
try {
  if (command === "volcar") await volcar(...positional);
  if (command === "sync") await sync(...positional);
  if (command === "update")
    await update(positional[0], args.includes("--con-borrados"));
  if (command === "crear") await crear(positional[0]);
} catch (error) {
  fail(error.message);
}
