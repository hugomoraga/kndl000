---
version: 1
slug: "vestigios-index"
primary_target: "vestigios/index.md"
related_targets:
  - "content/collections/_vestigios"
  - "assets/css/style.css#vestigios"
---

# Vestigios — registro de recuperación

## Scope and mode

- Surface: `/vestigios/` (`vestigios/index.md`).
- Mode: Experience. El visitante recorre restos; la interfaz se retira.
- Out of scope: detalle de cada vestigio (`layout: default`), navegación global.

## Audience and job

Lectores que llegan sin una tarea y quieren reconocer un resto: un texto incompleto, una imagen sin fecha, un objeto sin origen, una URL caída. Tienen que poder escanear el registro y elegir una entrada, no leer un blog.

## Contract

El índice mide **el resto**, no la publicación:

1. Cada vestigio es un registro con ID, fecha, soporte, estado y un fragmento recuperado.
2. El fragmento es una cita textual del vestigio; no se inventa ni se parafrasea.
3. La evidencia visual es una miniatura 4:3 al margen, nunca una lámina a sangre.
4. La espina vertical continua separa metadatos de contenido; no hay reglas horizontales por fila.
5. Hermes se firma con `∴` en ámbar; el estado se marca con un punto Trace Cyan.

## Data

- `kind`: `URL`, `TEXTO`, `IMAGEN`, `OBJETO`.
- `support`: `DNS`, `papel`, `libro`, `teléfono`, `cámara`, `hallazgo`.
- `state`: `caída`, `parcial`, `ilegible`, `sin fecha`, `sin origen`, `inconclusa`.
- `fragment`: cita textual del cuerpo.
- `image`: evidencia opcional.
- `hermes: true`: firma de Hermes.
- Estado vacío: el registro no se muestra; el título y la lede quedan.

## Interaction and layout

- Lista de recuperación, ordenada por fecha descendente.
- Cada fila es un solo enlace; el foco visible rodea la fila.
- Grid: `6.5rem` de metadatos, contenido flexible, evidencia automática.
- La lista abre con una hairline superior; la espina vertical corre por el borde izquierdo del contenido.
- Hover: título a Trace Cyan, `Abrir` a marfil, evidencia a opacidad plena.

## Responsive

- ≤760px: metadatos en fila, contenido debajo, espina oculta; evidencia hasta 18rem.
- El fragmento conserva 58ch y no se trunca.
- Sin overflow horizontal.

## Acceptance checks

- Cada registro muestra ID, fecha, kind, support, state y fragmento.
- La evidencia no supera 18rem en móvil ni 9rem en escritorio.
- La espina es continua en escritorio y desaparece en móvil.
- El detector no marca texto funcional por debajo de 11px.
- No hay imágenes vacías ni fragmentos inventados.

## Direction contract

THESIS: Vestigios es un registro de recuperación, no una lista de objetos. Cada resto deja un ID, un soporte, un estado y una cita; la página rechaza la tarjeta y el blog.

OWN-WORLD: Chamber Black, Newsreader para el fragmento recuperado, JetBrains Mono para el registro, Trace Cyan para el estado y ámbar para Hermes. Hairlines, sin radios, sin sombras.

STORY: El visitante escanea una bitácora de restos, reconoce uno por su estado y su fragmento, y abre el registro completo.

FIRST VIEWPORT: Título, lede, `Registro 006`, y la primera fila `V.01 · URL · DNS · caída` con el fragmento del error; la espina arranca debajo del encabezado.

FORM: Recovery ledger; la espina vertical es la línea de condensación del registro. seed: a4cf1939935810e0.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance.
