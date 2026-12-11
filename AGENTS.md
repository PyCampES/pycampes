# Instrucciones para asistentes de IA

Web de PyCamp España (React + Vite, publicada con Read the Docs) y, en [`docs/`](docs/), todo lo que se usa para organizar cada edición: emails de Sender.net, formularios de Google Forms y la guía del equipo organizador.

## Preparar una edición

Sigue [`docs/checklist-edicion.md`](docs/checklist-edicion.md) en orden. Antes de empezar, pregunta en qué paso está la edición: no lo deduzcas solo de `edition.toml`. Al terminar, di qué pasos quedan a mano para una persona.

## Reglas

- **Sender.net y Google Forms: un sí explícito por cada cambio.** Antes de `npm run emails:schedule -- --apply`, `npm run forms:api -- update` o cualquier llamada a sus APIs que cree, cambie, programe, envíe o borre algo, ejecuta la versión sin aplicar, enseña el resultado y pregunta. Un sí vale para ese cambio, no para los siguientes. Lo mismo con el MCP de Sender: antes de crear, cambiar, activar o desactivar un workflow, o de borrar uno de sus pasos, di qué vas a cambiar y pregunta. Leer (GET, `sync`, `status`, `forms:check`, `emails:schedule` sin `--apply`, y las herramientas `list_*`, `get_*` y `validate_*` del MCP) no necesita permiso. Los hooks [`.claude/hooks/confirm-writes.sh`](.claude/hooks/confirm-writes.sh) y [`.claude/hooks/confirm-sender-mcp.sh`](.claude/hooks/confirm-sender-mcp.sh) piden confirmación en Claude Code, pero la regla vale igual sin ellos.
- **Nunca envíes una campaña** ni añadas o cambies suscriptores en Sender: eso lo hace una persona. El MCP tiene herramientas para cambiar suscriptores; están bloqueadas en [`.claude/settings.json`](.claude/settings.json) y no se usan.
- **Workflows de Sender con el MCP**: el workflow se crea según [`docs/emails/README.md`](docs/emails/README.md#workflows) y el email se sube con el HTML de `npm run emails`. Un workflow activo se desactiva solo el rato justo para cambiarlo, y luego se reactiva: mientras está desactivado no entra nadie nuevo.
- **Solo los formularios de la edición actual**: los de la carpeta de Drive de `drive_folder` en [`docs/emails/edition.toml`](docs/emails/edition.toml). Los de años anteriores no se tocan.
- **Los datos de la edición se cambian en `edition.toml`**, no en los textos de los emails o formularios.
- **Código de la web sencillo**: antes de crear una clase, mira si ya hay una en [`src/styles/global.css`](src/styles/global.css) (`.container`, `.page-fade`, `.page-title`, `.highlight`, `.card`). Los estilos globales cargan antes que los de cada página, así que la página puede ajustarlos. `Navbar` y `Footer` ya los pone [`src/Layout.jsx`](src/Layout.jsx): una página no los importa. Para preguntas que se despliegan usa [`Accordion`](src/components/Accordion/Accordion.jsx) (`<details>` de HTML, sin estado). Comenta el porqué, no el qué: nada de `{/* Hero Section */}` encima de `<section className="hero">`.
- **CSS puro, sin frameworks ni Sass**: agrupa con anidamiento nativo (`&:hover`, `& img`) y pon el `@media` dentro de la regla que cambia, no en un bloque al final del archivo. Para tamaños de letra que bajan en móvil usa los de [`src/styles/variables.css`](src/styles/variables.css) (`--font-size-title`, `--font-size-h2`, `--font-size-lead`, `--font-size-text`) en vez de un `@media`. Todo el CSS va en un solo archivo, así que una clase con el mismo nombre en dos páginas se pisa: usa nombres propios de cada página.
- **Textos sin «vosotros»**: en la web, los emails y los formularios no se usa «os», «vuestro», «digáis», etc. Se usa «tú» o una frase impersonal.
- Después de cambiar [`docs/guia-organizadores-pycamp.md`](docs/guia-organizadores-pycamp.md), regenera el PDF (el comando está al final de la guía).
