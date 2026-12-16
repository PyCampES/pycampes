# Checklist de cada edición

Los pasos que se repiten cada año en el repositorio, Sender.net y Google Forms, en el orden en que se hacen. El detalle de cada herramienta está en su README; aquí solo está el orden, el comando y lo que hay que tener listo antes.

- Emails y Sender: [`emails/README.md`](emails/README.md)
- Formularios: [`forms/README.md`](forms/README.md)
- El resto de la organización (venue, PyBus, presupuesto, Trello): [`guia-organizadores-pycamp.md`](guia-organizadores-pycamp.md)

Casi todo sale de un único archivo, [`emails/edition.toml`](emails/edition.toml): fechas, venue, precio y enlaces. Lo usan los emails y los formularios. Mientras un dato está `POR DEFINIR`, los comandos no crean nada que lo necesite: avisan y se lo saltan. Por eso se pueden volver a ejecutar a medida que se completan los datos.

**Leer nunca cambia nada; escribir, sí.** `npm run emails`, `npm run emails:schedule` (sin `--apply`), `forms:api -- status/get/sync`, `forms:check` y `edition:check` solo leen o generan archivos locales. Los que cambian Sender o Google Forms son `emails:schedule -- --apply`, `forms:api -- update` y los cambios en workflows con el MCP de Sender: ejecuta los comandos siempre después de revisar la salida del mismo comando sin aplicar, y lee lo que el MCP va a cambiar antes de confirmarlo.

## Antes de empezar (una vez por ordenador)

- [ ] `npm install`
- [ ] `SENDER_NET_API_TOKEN` en el entorno (Sender → _Settings → API access tokens_).
- [ ] MCP de Sender en Claude Code: `/mcp` → **sender** → iniciar sesión en Sender (ver [Workflows](emails/README.md#workflows)).
- [ ] Credenciales de Google en `~/.config/pycamp/google-credentials.json` y `npm run forms:api -- login` (ver [Editar desde la API de Google Forms](forms/README.md#editar-desde-la-api-de-google-forms)).

## 1. Arranque de la edición

Justo después de cerrar la anterior (ver el paso 7).

- [ ] Duplica el tablero de Trello del año anterior y revisa la sección _Aprendizajes_ de la [guía](guia-organizadores-pycamp.md).
- [ ] Google Drive: crea la carpeta `PyCampES <año>`.
- [ ] `edition.toml`: cambia `year`, `edition` y `drive_folder` (el id de la carpeta nueva). Vuelve a poner en `POR DEFINIR` los datos que eran del año anterior (fechas, venue, enlaces, PyBus, camisetas, fotos, encuesta).
- [ ] Sender: crea el grupo **Asistentes \<año\>** y, con el MCP, cambia la acción _Copy to group_ del workflow _Pagados_ a ese grupo (ver [Pagados](emails/README.md#pagados)). Crea también el segmento **No inscritos \<año\>** (_Newsletter_ y _Estado_ vacío; ver [Journey «No inscritos»](emails/README.md#journey-no-inscritos-03a-a-03d)). Su nombre va en `not_registered_segment`.
- [ ] Web: la página del evento tiene dos versiones, y [`Event.jsx`](../src/pages/Event/Event.jsx) exporta la que toca. Cámbialo a `./Event.soon` («próximamente», con la newsletter). En [`src/data/edition.js`](../src/data/edition.js), deja los datos sin los del año anterior: `ticketForm`, `projectsForm`, `price` y `dates` en `null` (sin `dates`, la portada no muestra la etiqueta «Próxima edición»), y el venue en «Por definir».

## 2. Fecha y venue confirmados

- [ ] `edition.toml`: `dates`, `venue`, `venue_maps_url`, `price`, `event_start`, `event_end`. Si el PyBus ya está hablado, también sus datos (`pybus_*`, incluida la vuelta).
- [ ] `price` es **un solo precio**, el que se muestra en la web, los emails y los formularios. Si en pretix hay dos entradas (una más cara para quien quiere apoyar al evento), aquí va solo una.
- [ ] Calendario de la inscripción: decide cuándo salen `02` y `03`. El journey «No inscritos» (`03a` a `03d`) cuenta los días desde el evento y está pensado para abrir unos 100 días antes (puente de mayo). Si la inscripción abre más cerca del evento (Semana Santa), ajusta `days_before_event` de `03a` a `03d` para que todos salgan **después** de `03`. Compruébalo con `npm run emails:schedule`.
- [ ] `npm run emails` y sube con el MCP los emails de workflows que usan esos datos: `00-bienvenida`, `04-haz-el-pago` y `08-plaza-confirmada` (ver [Cambiar un workflow con el MCP](emails/README.md#cambiar-un-workflow-con-el-mcp)).
- [ ] `npm run emails:schedule`, revisa el plan y luego `npm run emails:schedule -- --apply`. Crea el anuncio `01` como borrador y programa las campañas previas al evento que ya tengan sus datos.
- [ ] Sender: revisa el borrador de `01-anuncio-fecha-y-lugar` y envíalo (_Send_). Se envía una sola vez.
- [ ] Web: completa los datos de [`src/data/edition.js`](../src/data/edition.js) (año, fechas, venue y su mapa, de dónde sale el PyBus) y cambia [`Event.jsx`](../src/pages/Event/Event.jsx) a `./Event.full`. Mientras `ticketForm` y `price` estén en `null`, la página muestra la newsletter en lugar de los botones de inscripción y no muestra el precio: no dejes los formularios del año anterior. Comprueba con `npm run edition:check` que coincide con `edition.toml`.
- [ ] Web: activa el JSON-LD del evento en [`index.html`](../index.html) con las fechas y el venue nuevos (sin `offers` hasta que se abra la venta).
- [ ] Fuera del repositorio: PR a la web de Python España ([python-spain/web-ng](https://github.com/python-spain/web-ng)), email a Events PSF y Community Ads de Read the Docs (ver la [guía](guia-organizadores-pycamp.md), _Web, formularios y comunicaciones_).

## 3. Formularios

Antes de abrir la inscripción. Ver [Para una edición nueva](forms/README.md#editar-desde-la-api-de-google-forms).

- [ ] En Google Drive, copia los formularios del año anterior (_Hacer una copia_) dentro de la carpeta nueva: inscripción, becas, proyectos y feedback.
- [ ] Pon el id de edición de cada copia en el campo `form` de su archivo de [`forms/content/`](forms/content/), y su enlace público en `edition.toml`: `registration_form_url`, `scholarships_form_url`, `projects_form_url` y `survey_url`.
- [ ] `npm run forms:api -- status`: tiene que mostrar ✓ en todos. Si en `form` pusiste el enlace público (`e/<id>`), `status` busca la copia en la carpeta de la edición y dice qué id de edición poner.
- [ ] Completa los datos que usa cada formulario. El de **inscripción** necesita también `pybus_city`, `pybus_departure_date`, `pybus_meeting_point` y `projects_form_url`, así que el PyBus tiene que estar contratado antes. El de **becas** necesita `scholarships_answer_date`.
- [ ] Para cada formulario: `npm run forms:api -- sync <nombre>`, revisa y `npm run forms:api -- update <nombre> docs/forms/build/<nombre>.sync.json` (ver [Cambiar un formulario](forms/README.md#cambiar-un-formulario)).
- [ ] A mano en Google Forms: el mensaje al enviar, el de formulario cerrado, las preguntas de subir archivo, las imágenes y la negrita de lo que haya cambiado la API (`sync` lo lista en «A mano en Google Forms»). Compruébalo con `npm run forms:check -- <nombre>`.
- [ ] Web: pon los enlaces a los formularios de inscripción y proyectos (`ticketForm` y `projectsForm`) y el precio (`price`) en [`src/data/edition.js`](../src/data/edition.js). Pon en `registrationOpens` la fecha y hora de apertura, **media hora antes** de que salga `02-inscripcion-pycampistas-anteriores` (por ejemplo `"2026-12-13T18:00:00+01:00"` si `02` sale a las 18:30). Es a propósito, por las dudas: así la web ya está abierta cuando llega el email: hasta entonces la página muestra la newsletter, y a esa hora aparecen los botones de reserva sin volver a publicar. Así se puede publicar la web con todo listo (por ejemplo, para `01-anuncio-fecha-y-lugar`) sin abrir la inscripción antes de tiempo. Desde ese momento cualquiera puede inscribirse: la preventa es un aviso, no una restricción. La próxima vez que se publique la web, pon `registrationOpens` en `null`. `npm run edition:check` avisa si algún dato de la web no coincide con `edition.toml`.

## 4. Apertura de la inscripción

Lo que tiene que estar listo antes de la primera persona inscrita:

- [ ] pretix.eu: tienda de la edición, con las entradas solo a la venta con cupón, y un cupón de un solo uso por plaza (ver [Cupones de pretix](emails/README.md#cupones-de-pretix)). Comprueba en una ventana privada que sin cupón no se puede comprar ninguna entrada. El enlace de la tienda va en `pretix_url`. Revisa también la lista de [La tienda de pretix](emails/README.md#la-tienda-de-pretix): nombres y orden de las entradas, modo producción y avisos de pago para el equipo. Si hay entrada de apoyo (incluye lo mismo, a un precio más alto), su precio va en `support_price` y la explica `04-haz-el-pago`; explícala también en la descripción de las dos entradas de pretix. En el texto de la portada de la tienda, di que PyCamp es sin ánimo de lucro y que el precio cubre solo los costes.
- [ ] Web: añade `offers` al JSON-LD de [`index.html`](../index.html) con el precio de `price` y, en `validFrom`, la misma fecha que `registrationOpens` (si falta, Google Search Console avisa por email).
- [ ] Grupo de Telegram de asistentes. Su enlace va en `attendees_telegram_url`: lo envía `09-grupo-telegram` al día siguiente del pago.
- [ ] Si los workflows _Inscritos sin pagar_ y _Pagados_ no existen en Sender, créalos con el MCP como dice [Workflows](emails/README.md#workflows). Quedan como borrador.
- [ ] `npm run emails` y sube con el MCP los emails de workflows que usan esos datos: `04` a `06` (pretix) y `09` (Telegram). Si un email de workflow sale con `POR DEFINIR`, es que falta un dato.
- [ ] Comprueba los workflows _Inscritos sin pagar_ y _Pagados_ con una dirección de prueba (ver [Probar un email antes de activarlo](emails/README.md#probar-un-email-antes-de-activarlo)) y actívalos.
- [ ] `npm run emails:schedule -- --apply` otra vez: crea los borradores de `02` y `03` y programa el journey «No inscritos» (`03a` a `03d`).

Y luego, en este orden:

- [ ] Envía `02-inscripcion-pycampistas-anteriores` (preventa) y avisa en el grupo de Telegram de asistentes anteriores.
- [ ] Unos días después, envía `03-inscripcion-abierta` a la Newsletter.
- [ ] Redes sociales (LinkedIn, X, Instagram).
- [ ] Cada persona que se inscribe: cupón, Estado `Inscrito` y, al pagar, `Pagado`. El workflow la añade al grupo **Asistentes \<año\>** (ver [Proceso de inscripción](emails/README.md#proceso-de-inscripción)).
- [ ] Con la primera persona en **Asistentes \<año\>**, vuelve a ejecutar `npm run emails:schedule -- --apply`: programa las campañas para asistentes (de `11-propone-un-proyecto` a `16-gracias`), que Sender no deja programar mientras el grupo está vacío.

## 5. Antes del evento

Las campañas previas al evento (`11` a `15`) se programan solas cuando sus datos están completos. Cada vez que completes datos, vuelve a ejecutar `npm run emails:schedule` y, si el plan está bien, `-- --apply`. Las que ya existen en Sender se saltan.

- [ ] PyBus: `pybus_departure_time`, `pybus_maps_url`, `pybus_return_date` y `pybus_return_time` (para `12` y `15`).
- [ ] Camisetas: `tshirts_url`, `tshirts_price` y `tshirts_deadline`. `10-camisetas` se crea como borrador: envíalo a mano con tiempo para encargarlas.
- [ ] Si cambias un texto o un dato de una campaña **ya creada** en Sender, bórrala en Sender y vuelve a ejecutar `--apply`.
- [ ] Envía al venue las restricciones alimentarias del formulario de inscripción.

## 6. Después del evento

- [ ] Antes de que salga `16-gracias` (dos días después del final): `photos_url` y `survey_url`. Si `16` no se programó por falta de datos, vuelve a ejecutar `--apply`.
- [ ] La encuesta (`feedback`) se comparte el último día, antes de que la gente se vaya.

## 7. Cierre de la edición

Además de lo que dice la [guía](guia-organizadores-pycamp.md) en _Cierre de cada edición_:

- [ ] `edition.toml`: añade **Asistentes \<año\>** a `previous_attendees_groups`.
- [ ] Sender: vacía el campo **Estado** de todo el mundo. Si no, el segmento «No inscritos» del año siguiente deja fuera a quien vino este año.
- [ ] Web: crea la rama `<año>` desde `main` y actívala en Read the Docs (`pycamp.es/<año>/`). `main` pasa a ser la edición siguiente.
- [ ] Añade a la página de ediciones anteriores ([`PreviousEditions.jsx`](../src/pages/PreviousEditions/PreviousEditions.jsx)) el proyecto ganador y la edición, con su álbum de fotos (el mismo enlace de `photos_url`).
- [ ] Revisa esta checklist: si algo cambió este año, actualízala.

## Si lo hace una IA

Esta checklist está escrita para que también la pueda seguir un asistente de IA (Claude Code u otro). Las reglas que debe respetar están en [`AGENTS.md`](../AGENTS.md). Resumen: siempre la versión sin aplicar primero, y un sí explícito de una persona antes de cada cambio en Sender o Google Forms. Con el MCP de Sender, la IA puede crear workflows y subir sus emails, siempre con un sí por cada cambio. No puede hacer lo que en esta lista dice «a mano»: crear grupos y segmentos, enviar (_Send_) los borradores y los mensajes y preguntas de subir archivo en Google Forms. Eso lo hace una persona, y la IA solo prepara lo necesario y dice qué falta.
