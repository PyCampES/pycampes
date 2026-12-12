# Emails automáticos en Sender.net

Los emails que envían los workflows de Sender se escriben aquí, en Markdown, y se convierten a HTML con un diseño común.

Qué hacer en cada momento de la edición, en orden: [`docs/checklist-edicion.md`](../checklist-edicion.md).

| Archivo                          | Qué es                                                                                                                                                              |
| -------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [`content/`](content/)           | Un email por archivo: un encabezado entre líneas `---` y, debajo, el texto en Markdown. Ver [El encabezado de cada email](#el-encabezado-de-cada-email).            |
| [`edition.toml`](edition.toml)   | Datos de la edición (año, fechas, lugar, precio, enlaces). En los textos se usan como `${price}`, `${dates}`, etc.                                                  |
| [`template.mjml`](template.mjml) | Diseño común en [MJML](https://documentation.mjml.io/): cabecera con el logo, estilos y pie.                                                                        |
| [`build.mjs`](build.mjs)         | Genera el HTML.                                                                                                                                                     |
| `html/`                          | Resultado: el HTML que se sube a Sender. Lo genera `npm run emails` y **no se guarda en el repositorio** (está en `.gitignore`): se genera cada vez que hace falta. |

## El encabezado de cada email

Está agrupado en tres bloques, separados por una línea en blanco y un comentario `#`:

| Bloque                              | Campos                                                                                                                                                                                                   | Dónde se usa                                                                                                       |
| ----------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------ |
| **Lo que ve quien recibe el email** | `subject` (asunto), `preheader` (texto de vista previa en la bandeja de entrada), `reason` (motivo del pie, encima de «Darme de baja»), `image` (opcional: imagen antes del título, de `public/emails/`) | En el email. En los workflows, el asunto y el preheader se guardan en el paso del workflow y se suben con el HTML. |
| **Cuándo y a quién se envía**       | `audience` (grupo o segmento de Sender), `days_before_event` o `days_after_event`, `send_time`                                                                                                           | Solo en las campañas (01 a 03d y 10 a 16); lo usa `npm run emails:schedule`. No aparece en el email.               |
| **Documentación interna**           | `workflow`, `trigger`                                                                                                                                                                                    | Solo para el equipo: en qué workflow va el email y cuándo se envía. No aparece en el email.                        |

Los valores van entre comillas y pueden usar datos de `edition.toml`, como `${year}`.

## Editar un email

1. Cambia el texto en `content/` o los datos en `edition.toml`.
2. Genera el HTML desde la raíz del repositorio:

   ```
   npm run emails
   ```

   Avisa si queda algún dato `POR DEFINIR` en `edition.toml`. Para ver todos los emails en el navegador, abre `html/index.html`: es solo local, no se publica.

3. Si es un email de workflow (00 y 04 a 09), súbelo a Sender con el MCP (ver [Cambiar un workflow con el MCP](#cambiar-un-workflow-con-el-mcp)). Si es una campaña, ver [Campañas](#campañas).

Convenciones del texto:

- Una línea con solo `[[Texto del botón]](https://...)` se convierte en un botón.
- Una cita (`> ...`) se muestra como un recuadro destacado. Se usa para el cupón.
- Las etiquetas de Sender se escriben tal cual, en sintaxis Liquid: `{{cupon}}` (el cupón de cada persona), `{{firstname}}`, etc. No uses la sintaxis antigua `{$cupon}`: el MCP la guarda sin convertir.
- Un texto que solo debe aparecer cuando ciertos datos de `edition.toml` ya están definidos va entre `<!-- if dates venue -->` y `<!-- endif -->`, con una alternativa opcional tras `<!-- else -->`. Por ejemplo, la bienvenida muestra las fechas y el lugar de la próxima edición cuando están definidos, y si no, el texto genérico.

Las imágenes están en [`public/emails/`](../../public/emails/) y la web las publica en `https://pycamp.es/<año>/emails/`.

Los emails de los **workflows** (00 y 04 a 09) se suben con el MCP de Sender, desde Claude Code (ver [Workflows](#workflows)). Las **campañas** (01 a 03d y 10 a 16) se suben con `npm run emails:schedule` (ver [Campañas](#campañas)).

## Cuando se confirmen las fechas de la edición

1. Completa los datos `POR DEFINIR` de `edition.toml`.
2. `npm run emails` para regenerar el HTML.
3. Sube con el MCP el HTML nuevo de los emails de los workflows: `00-bienvenida` (pasa a mostrar las fechas y el lugar) y los de _Inscritos sin pagar_ y _Pagados_ (ver [Cambiar un workflow con el MCP](#cambiar-un-workflow-con-el-mcp)).
4. Crea en Sender el segmento de quienes no se inscribieron (ver [Journey «No inscritos»](#journey-no-inscritos-03a-a-03d)).
5. `npm run emails:schedule -- --apply`: crea en Sender las campañas manuales como borradores y programa las demás, siempre que sus datos ya estén completos.
6. Revisa en Sender el borrador del anuncio `01-anuncio-fecha-y-lugar` y envíalo (_Send_) a la Newsletter. Se envía una sola vez por edición.

## Datos de cada persona en Sender

| Campo  | Etiqueta     | Valores                                                                                                                                                                        |
| ------ | ------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Estado | `{{estado}}` | `Inscrito`, `Pagado`, `Vencido`                                                                                                                                                |
| Año    | `{{ano}}`    | Año de la edición, por ejemplo `2027`                                                                                                                                          |
| Cupón  | `{{cupon}}`  | Código personal de pretix.eu para comprar la entrada. Se rellena a mano al inscribir a cada persona. Los botones de 04 a 06 lo ponen en el enlace (`redeem?voucher={{cupon}}`) |

**Importante:** el cupón se carga **antes** de cambiar el estado a `Inscrito`, porque ese cambio envía el email con el código. Si se hace al revés, el email sale con el código vacío.

## Workflows

Los workflows se crean y se cambian con el [MCP de Sender](https://www.sender.net/help/sender-mcp-ai/) desde Claude Code. Se le pide en lenguaje normal, por ejemplo «crea el workflow _Pagados_ como dice el README» o «sube `04-haz-el-pago` a _Inscritos sin pagar_», y Claude lo hace con las herramientas de Sender. La API REST de Sender (la que usa `npm run emails:schedule`) no sirve para esto: con ella los workflows solo se pueden leer.

- **Conexión:** el servidor está en [`.mcp.json`](../../.mcp.json). La primera vez, en Claude Code, escribe `/mcp`, elige **sender** e inicia sesión en Sender en el navegador. No usa `SENDER_NET_API_TOKEN`. En claude.ai (o en las sesiones de Claude Code en la nube) está además como conector personalizado _Sender.net_, con la misma URL; sus herramientas se llaman `mcp__Sender_net__*` y tienen la misma confirmación y los mismos bloqueos.
- **Cada cambio pide confirmación:** el hook [`confirm-sender-mcp.sh`](../../.claude/hooks/confirm-sender-mcp.sh) pregunta antes de cualquier herramienta que no sea de lectura. Las que tocan suscriptores están bloqueadas en [`.claude/settings.json`](../../.claude/settings.json).
- **Un workflow nuevo se crea como borrador.** Se activa aparte, después de [probarlo](#probar-un-email-antes-de-activarlo).
- **El MCP no puede borrar un workflow**, solo sus pasos. Un workflow que sobre se borra a mano en _Automation_.
- Todos los emails salen de `PyCamp España <newsletter@pycamp.es>`, con el `subject` y el `preheader` del encabezado de su archivo en `content/`.

### Cambiar un workflow con el MCP

Un workflow activo no se puede cambiar: hay que desactivarlo, cambiarlo y volver a activarlo. Para subir un email:

1. `npm run emails` para regenerar el HTML.
2. Pide a Claude Code que suba `html/<email>.html` al paso de su workflow, junto con el asunto y el preheader del encabezado. Si el workflow está activo, lo desactiva, cambia el email y lo reactiva; cada uno de esos pasos pide tu confirmación.
3. Revisa el email en Sender (_Automation_, abre el paso del workflow).

Mientras un workflow está desactivado **no entra nadie nuevo**. Quien ya estaba dentro sigue en el mismo punto cuando se reactiva, pero quien se apunta a la Newsletter o cambia de Estado en ese rato no recibe nada. Por eso los tres pasos se hacen seguidos, y en _Inscritos sin pagar_ y _Pagados_, sin cambiar el Estado de nadie mientras tanto.

Sin Claude Code también se puede hacer a mano: abre el paso del workflow en Sender, elige _Custom HTML_ y pega el contenido del archivo.

Los dos workflows de la inscripción se disparan con cualquier cambio del campo **Estado** y se pueden repetir (_any time_). El primer paso comprueba el valor nuevo: si no es el suyo, la persona sale sin recibir nada. Así, si alguien deja vencer la reserva y vuelve a pasar a `Inscrito`, empieza otra vez.

### Bienvenida (activo)

Workflow `Newsletter` (`bY6W7p`).

- **Disparador:** _Subscriber joins a group_ → **Newsletter**.
- **Email:** `00-bienvenida`.

### Inscritos sin pagar

Workflow `eX6QrA`, en borrador hasta abrir la inscripción. Plazo total para comprar la entrada: 7 días (3 + 3 + 1). Si cambia, actualiza también los días en `edition.toml`.

1. **Disparador:** _Subscriber field updated_ → **Estado**. **Condición:** ¿Estado es igual a `Inscrito`? **No** → fin.
2. **Email:** `04-haz-el-pago`.
3. **Espera:** 3 días.
4. **Condición:** ¿Estado es igual a `Pagado`? **Sí** → fin. **No** → sigue.
5. **Email:** `05-recordatorio-pago`.
6. **Espera:** 3 días.
7. **Condición:** ¿Estado es igual a `Pagado`? **Sí** → fin. **No** → sigue.
8. **Email:** `06-ultimo-aviso`.
9. **Espera:** 1 día.
10. **Condición:** ¿Estado es igual a `Pagado`? **Sí** → fin. **No** → sigue.
11. **Acción:** actualizar el campo **Estado** a `Vencido`. Así se ve en la lista quién perdió la plaza y hay que anular su cupón en pretix.
12. **Email:** `07-reserva-vencida`.

### Pagados

Workflow `bY67yn`, en borrador hasta abrir la inscripción.

1. **Disparador:** _Subscriber field updated_ → **Estado**. **Condición:** ¿Estado es igual a `Pagado`? **No** → fin.
2. **Acción:** _Copy to group_ → **Asistentes AAAA**. Ese grupo se usa para los emails previos al evento (¿Qué llevo?, PyBus, etc.) y para la preventa del año siguiente. Cada año hay que cambiar esta acción al grupo nuevo. No uses _Move to group_: saca a la persona de todos sus otros grupos, Newsletter incluido.
3. **Email:** `08-plaza-confirmada`.
4. **Espera:** 1 día.
5. **Email:** `09-grupo-telegram`.

## Campañas

Las campañas son los emails que no dependen de cada persona sino de la edición. Se crean en Sender con un comando, sin copiar nada a mano.

| Email                                   | A quién                                                          | Cuándo                                          |
| --------------------------------------- | ---------------------------------------------------------------- | ----------------------------------------------- |
| `01-anuncio-fecha-y-lugar`              | Newsletter                                                       | A mano, al confirmar fecha y lugar con el venue |
| `02-inscripcion-pycampistas-anteriores` | Asistentes de ediciones anteriores (`previous_attendees_groups`) | A mano, al abrir la inscripción (preventa)      |
| `03-inscripcion-abierta`                | Newsletter                                                       | A mano, unos días después de la preventa        |
| `03a-testimonios`                       | No inscritos AAAA (segmento)                                     | 85 días antes, 10:00                            |
| `03b-proyectos-y-fotos`                 | No inscritos AAAA (segmento)                                     | 70 días antes, 10:00                            |
| `03c-dudas`                             | No inscritos AAAA (segmento)                                     | 55 días antes, 10:00                            |
| `03d-ultimas-plazas`                    | No inscritos AAAA (segmento)                                     | 40 días antes, 18:00                            |
| `10-camisetas`                          | Asistentes AAAA                                                  | A mano, con tiempo para encargar las camisetas  |
| `11-propone-un-proyecto`                | Asistentes AAAA                                                  | 30 días antes, 10:00                            |
| `12-informacion-pybus`                  | Asistentes AAAA                                                  | 21 días antes, 10:00                            |
| `13-que-llevo`                          | Asistentes AAAA                                                  | 7 días antes, 10:00                             |
| `14-propone-un-proyecto-recordatorio`   | Asistentes AAAA                                                  | 5 días antes, 18:00                             |
| `15-manana-es-el-gran-dia`              | Asistentes AAAA                                                  | 1 día antes, 10:00                              |
| `16-gracias`                            | Asistentes AAAA                                                  | 2 días después del final, 10:00                 |

- **Las manuales** (sin fecha en su encabezado) se crean como **borrador**: se revisan en Sender y se envían con _Send_ cuando toca.
- **Las demás** se programan solas: el momento sale de su encabezado (`days_before_event` o `days_after_event` y `send_time`) y de `event_start` y `event_end` de `edition.toml`.
- Las que van a **Asistentes AAAA** llegan a quien está en ese grupo: el workflow _Pagados_ añade a cada persona al marcarla como `Pagado`. Sender no deja programar una campaña para un grupo vacío, así que estas se saltan hasta que haya alguien: vuelve a ejecutar `--apply` después del primer pago.
- `audience` puede tener varios grupos o segmentos separados por comas. La preventa usa `previous_attendees_groups` de `edition.toml`: al cerrar cada edición, añade ahí su grupo.
- Los botones «Inscribirme» de las campañas de inscripción (02, 03 y 03a a 03d) enlazan a https://pycamp.es/event, nunca al formulario de inscripción: queremos que todo el mundo pase por la página del evento antes de reservar. Por eso la web tiene que mostrar los botones de reserva desde que sale la preventa (02): `registrationOpens` en [`src/data/edition.js`](../../src/data/edition.js) es la hora de envío de la 02. Si `scholarships_form_url` está definido, muestran también el botón de becas.

```
npm run emails:schedule              # muestra el plan; no cambia nada
npm run emails:schedule -- --apply   # crea el anuncio como borrador y programa las demás
```

- Necesita `SENDER_NET_API_TOKEN` en el entorno (_Settings → API access tokens_ en Sender).
- Se salta, avisando, las campañas que ya existen en Sender (mismo título, por ejemplo `PyCamp 2027 · 09-que-llevo`), las que todavía tienen datos `POR DEFINIR`, las programadas si faltan las fechas del evento y las que tendrían que haberse enviado ya. Se puede ejecutar varias veces a medida que se completan los datos de la edición.
- Si cambias un texto **después** de crearla en Sender, borra esa campaña en Sender (_Campaigns_) y vuelve a ejecutar el comando.
- La hora se interpreta en la zona horaria de la cuenta de Sender: comprueba que sea Madrid.

### Journey «No inscritos» (03a a 03d)

Después de la apertura (`03`), a quien está en la Newsletter y todavía no se inscribió le llegan cuatro emails más, más o menos uno cada dos semanas: testimonios, proyectos y fotos, dudas frecuentes y, por último, el aviso de últimas plazas. La inscripción no tiene fecha de cierre: sigue abierta mientras haya plazas. Es el journey que diseñamos con Olga en FigJam (_Pycamp - Flows_).

Se envían a un **segmento** de Sender, no a un grupo, porque tienen que dejar fuera a quien se va inscribiendo. Antes de ejecutar `npm run emails:schedule -- --apply`, créalo a mano en Sender (_Subscribers → Segments_):

- **Nombre:** el de `not_registered_segment` en `edition.toml` (por ejemplo `No inscritos 2027`).
- **Condiciones:** está en el grupo **Newsletter** _y_ el campo **Estado** está vacío.

Sender evalúa el segmento en el momento del envío, así que cada email le llega solo a quien todavía no tiene Estado. Quien rellenó el formulario pero todavía no tiene su cupón cargado sí lo recibe; por eso los emails incluyen una línea para esos casos.

Las fechas salen de `days_before_event` y están pensadas para que la apertura (`03-inscripcion-abierta`) salga unos 95 días antes del evento. Si la edición es en Semana Santa y la inscripción abre más tarde, las que ya hayan pasado se saltan solas: conviene acortar los días. Si se agotan las plazas, borra en Sender las campañas que falten.

**Al cerrar cada edición**, vacía el campo Estado de todo el mundo (o el segmento del año siguiente dejaría fuera a quien vino este año).

## Cupones de pretix

En pretix solo puede comprar la entrada quien tiene un cupón (_voucher_): uno por persona inscrita, de un solo uso. Se configura así, una vez por edición:

1. **Cuota** (_Products → Quotas_): una sola con las plazas de la edición (por ejemplo 30) que incluya **las dos entradas**, la normal y la de apoyo. Así las dos comparten las plazas.
2. **Cada entrada** (_Products_ → la entrada → _Availability_): marca **This product can only be bought using a voucher**. Quien entra sin cupón ve las entradas y su precio, pero no puede comprarlas. Para ocultarlas del todo, pon además la visibilidad en **Hide product if unavailable** (opcional).
3. **Cupones** (_Vouchers → Create multiple new vouchers_):
   - **Number:** tantos como plazas (por ejemplo 30). Pulsa **Generate random codes**.
   - **Product:** la cuota del paso 1, no una entrada: así cada persona elige la normal o la de apoyo con el mismo cupón.
   - **Maximum usages:** `1`.
   - **Price effect:** _No effect_ (el precio es el de la entrada que elija).
   - **Valid until:** vacío o el fin de la venta. El plazo de 7 días lo controla el workflow, no pretix.
   - **Reserve ticket from quota** y **Allow to bypass quota:** sin marcar. La cuota ya limita las plazas.
   - **Tag:** `inscripcion-AAAA`, para filtrarlos en la lista.
4. Guarda y descarga la lista (**Download list** → `vouchers.csv`). La columna _Redeemed_ dice cuáles ya se usaron.

Antes de abrir, comprueba en una ventana privada que sin cupón no se puede comprar ninguna entrada y que con el enlace `pretix_url` + `redeem?voucher=CÓDIGO` sí. Se puede probar en el modo test de la tienda, aunque el pago no se complete si el medio de pago no está habilitado en modo test. El recuadro para escribir un cupón en la portada de la tienda solo aparece cuando el evento ya tiene alguno.

Los cupones de **beca** son aparte: otra tanda con su propio _Tag_ y un _Price effect_ con el descuento (por ejemplo _Reduce product price by (%)_). También sirven para comprar, porque llevan a las mismas entradas.

Si faltan cupones, crea más con el mismo formulario. Si alguien deja vencer la reserva, **borra** su cupón en pretix (_Vouchers_ → el código → _Delete_): solo se puede borrar si no se ha usado.

### La tienda de pretix

Lo que se configuró en 2027 (tienda `pretix_url`, organizador _python-spain_). Al preparar la edición siguiente, revisa cada punto:

- **Dos entradas**, en este orden: **Entrada normal** (`price`) y **Entrada de apoyo** (`support_price`). Los nombres tienen que coincidir con los del email `04-haz-el-pago`, que habla de «la normal» y «la entrada de apoyo».
- **Descripciones:** la normal dice qué incluye (alojamiento de 4 días y 3 noches, pensión completa, PyBus de ida y vuelta desde Barcelona) y que PyCamp es sin ánimo de lucro y el precio cubre solo los costes. La de apoyo dice que incluye exactamente lo mismo y que lo que se aporta de más cubre gastos y ayuda a que vengan más personas.
- **Precios con IVA incluido** (21 %).
- **Fecha, hora de inicio y fin y lugar** del evento: los de `edition.toml`.
- **Factura:** se pide en pretix al comprar, no en el formulario de inscripción.
- **Modo test:** para probar la compra con un cupón. Al terminar, borra los pedidos de prueba (gastan el cupón y ocupan plaza) y pasa la tienda a **producción**. El último paso es activar la venta.
- **Avisos de pago para el equipo:** pretix solo escribe al comprador. Cada organizador activa en su cuenta (su nombre arriba a la derecha → _Notifications_) los emails de **Order marked as paid** (y, si quiere, **Order placed**) para el evento. Con ese email se cambia el Estado de la persona a `Pagado` en Sender (ver [Proceso de inscripción](#proceso-de-inscripción)).

## Proceso de inscripción

La persona rellena el formulario de Google (desde el botón de reserva de la web), recibe el email «Haz el pago» con su código, pulsa «Comprar mi entrada» (el código ya va en el enlace) y paga en pretix. Lo demás se hace a mano, persona por persona, en el panel de Sender (_Subscribers_). Hay un resumen de estos pasos en una tarjeta de la columna _Info_ del tablero de Trello de la edición.

1. La persona se inscribe en el formulario de Google del PyCamp.
2. Búscala en Sender. Si no está, créala con su email (y su nombre, si lo tienes) y guárdala **sin** rellenar el Estado.
3. Rellena su **Cupón** con un código de pretix sin usar (ver [Cupones de pretix](#cupones-de-pretix)) y su **Año** con el de la edición. **Guarda.** En pretix, pon su email en el _Comment_ de ese cupón: así se sabe de quién es cada código y cuáles quedan libres.
4. Edítala otra vez y cambia su **Estado** a `Inscrito`. **Guarda.** → empieza el workflow _Inscritos sin pagar_ y le llega «Haz el pago» con su código.
5. Cuando su compra aparezca pagada en pretix (_Orders_), cambia su **Estado** a `Pagado` → sale del workflow anterior y empieza _Pagados_, que la añade al grupo **Asistentes AAAA**, le manda «Plaza confirmada» y, al día siguiente, el enlace al grupo de Telegram. Este paso no es automático: mientras la venta esté abierta, mira los pedidos de pretix una vez al día.

Por qué en dos pasos (3 y 4): el workflow se dispara cuando el Estado _cambia_. Si el cupón se carga después, el email sale con el código vacío; y si se crea la persona ya con el Estado puesto, puede que Sender no lo cuente como un cambio y no se envíe nada.

Si alguien deja vencer la reserva, el workflow pone su Estado en `Vencido`: borra su cupón en pretix para que no se pueda usar y dale un código nuevo a la siguiente persona de la lista de espera.

## Probar un email antes de activarlo

Los **emails de prueba** de Sender (_Send test email_) **no reemplazan las etiquetas**: muestran `{{cupon}}` tal cual. Para ver un email como lo recibirá alguien, haz el recorrido completo con una dirección de prueba (por ejemplo `info+prueba@pycamp.es`, que llega al Gmail del PyCamp): créala, ponle un cupón de prueba y cambia su Estado. Después bórrala.
