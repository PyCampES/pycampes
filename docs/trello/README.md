# Tablero de Trello en Markdown

El tablero de Trello de cada edición se puede bajar a Markdown y, al revés, un tablero se puede crear o actualizar desde Markdown. Es el mismo ida y vuelta que los [formularios](../forms/README.md): editas el Markdown, `sync` enseña lo que cambiaría y `update` lo aplica.

**Los archivos no van en este repositorio**, que es público: el tablero tiene pagos, contratos y nombres. Están en el repositorio privado [`humitos/pycamp-trello-board`](https://github.com/humitos/pycamp-trello-board): el volcado de cada año (`2027/`) y la plantilla de la que sale el tablero de cada edición. Aquí solo está el script.

| Archivo                    | Qué es                                                                      |
| -------------------------- | --------------------------------------------------------------------------- |
| [`trello.mjs`](trello.mjs) | Los comandos: lee y escribe en Trello con su API.                           |
| [`cards.mjs`](cards.mjs)   | El formato de Markdown y el cálculo de los cambios entre carpeta y tablero. |

## Comandos

```sh
npm run trello -- volcar <tablero> <carpeta>   # baja el tablero, con los adjuntos
npm run trello -- sync <carpeta> <tablero>     # muestra qué cambiaría en Trello
npm run trello -- update                       # lo aplica
npm run trello -- crear "PyCamp 2028"          # crea un tablero vacío
```

`<tablero>` es la URL del tablero (`https://trello.com/b/...`). `<carpeta>` es una carpeta del repositorio privado, por ejemplo `../pycamp-trello-board/plantilla`.

- `volcar` y `sync` no cambian nada en Trello.
- `sync` guarda los cambios en `build/trello.sync.json`, y `update` aplica ese archivo. Si alguien tocó el tablero después del `sync`, `update` falla: vuelve a ejecutar `sync`.
- `update` **nunca borra**. Si hay una tarjeta en Trello que no está en la carpeta, `sync` la marca con `BORRA` y `update` solo la archiva con `--con-borrados`. Los ítems de checklist y los adjuntos que sobran se avisan, pero no se tocan.
- Lo que es de cada año no se toca: qué ítems están tachados, a quién está asignada una tarjeta y los comentarios.

Para crear el tablero de una edición nueva: `crear`, y después `sync` de la plantilla contra el tablero nuevo.

## Formato

```
plantilla/
  tablero.toml              # listas en orden (carpeta y nombre) y etiquetas con su color
  04-tareas/
    13-compras-supermercado.md
    adjuntos/13-compras-supermercado/lista.pdf
  _archivadas/              # solo en los volcados: tarjetas archivadas (sync no las lee)
  .trello/<tablero>.json    # qué archivo es qué tarjeta en cada tablero (lo escribe el script)
```

El número delante de cada archivo es el orden de la tarjeta en la lista. Una tarjeta:

```markdown
---
labels: "Logistica"
days_before_event: "1"
---

# Compras supermercado

${venue} no da meriendas: el coffee break lo compramos nosotros.

**Hecho cuando:** está todo en el venue y la factura va a nombre de Python España.

## ☑ Lista de la compra

- [ ] Café para cafetera italiana, medio kilo
- [ ] Fruta de temporada

## 📎 Adjuntos

- [Hoja para anotarse](adjuntos/13-compras-supermercado/hoja.pdf)
- [Presupuesto](https://docs.google.com/...)
```

- **Encabezado** (todo opcional): `labels` (separadas por comas), y la fecha de vencimiento como `days_before_event` o `days_after_event` (contados desde `event_start` y `event_end` de [`edition.toml`](../emails/edition.toml), a las 9:00) o `due` con la fecha exacta (`"2027-03-24"`). Los volcados también llevan `trello`, el enlace a la tarjeta, y `archived`.
- **Título**: la línea `# ...`. Es el nombre de la tarjeta.
- **Descripción**: lo que hay entre el título y el primer `## ☑`, `## 📎` o `## 💬`.
- **Checklists**: cada `## ☑ Nombre` es un checklist, con un ítem por línea (`- [ ] ...`).
- **Adjuntos**: archivos con ruta relativa a la tarjeta (se suben) o enlaces (se añaden como enlace).
- **`## 💬 Comentarios`**: solo en los volcados. `sync` los ignora.

En los textos se pueden usar los datos de [`edition.toml`](../emails/edition.toml) como `${venue}` o `${year}`, igual que en los emails. `sync` se niega si alguno sigue en `POR DEFINIR`.

## Clave de la API

Hacen falta dos variables de entorno, `TRELLO_API_KEY` y `TRELLO_TOKEN`. Es gratis, también con el plan gratuito de Trello:

1. En https://trello.com/power-ups/admin, crea un Power-Up (por ejemplo «PyCamp sync»). No hace falta activarlo en ningún tablero: solo da la clave.
2. En la pestaña _API key_ del Power-Up está la clave. Desde ahí mismo se genera el token, que actúa con los permisos de tu cuenta.
3. En tu ordenador, ponlas en `.envrc` (está en `.gitignore`). En las sesiones en la nube van como secretos del entorno, con `trello.com` y `api.trello.com` en los dominios permitidos.
