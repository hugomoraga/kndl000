---
version: 1
slug: "poemas-index"
primary_target: "poemas/index.md"
related_targets:
  - "_includes/poema-traza.html"
  - "assets/css/style.css#poemas-index"
---

# Poemas — índice de voz

## Scope and mode

- Surface: `/poemas/` (`poemas/index.md`).
- Mode: Experience. El visitante recorre un cuerpo de obra; la interfaz se retira.
- Out of scope: detalle del poema (`_layouts/poems.html`), páginas de serie, efectos
  de poema, contenido de los poemas.

## Audience and job

Lectoras y lectores de poesía que llegan sin una tarea. Tienen que reconocer una
voz y elegir un poema, no navegar un calendario. La serie es una unidad de
lectura; el resto es una sucesión de voces.

## Contract

El índice mide **la voz**:

1. Cada poema deja una línea: la primera línea del cuerpo, o una traza curada.
2. La serie es el contenedor: se lee completa, con sus partes en orden.
3. La fecha es marginalia: mono, pequeña, a la derecha.
4. El título es la etiqueta; la traza es lo que se lee.
5. No hay meses, miniaturas, tarjetas ni contadores dominantes.

## Data

- `trace` opcional en el frontmatter del poema.
- Fallback: primera línea no vacía del cuerpo después del primer heading,
  salteando headings, citas, listas e imágenes; se saltean las definiciones
  completamente en itálica (`_..._`).
- Rango real: 9 poemas publicados, series de 2 partes, títulos y trazas largas.
- Estado vacío: “Todavía no hay poemas publicados.”

## Interaction and layout

- Cuaderno continuo: las entradas se suceden sin reglas por poema; el aire
  separa una voz de la siguiente.
- Serie: bloque con regla lateral; label mono “Serie · nombre · N partes” +
  fecha marginal; después cada parte con número, título etiqueta y traza.
- Suelto: título etiqueta mono + traza grande en un solo enlace; fecha marginal.
- Traza: serif itálica, `--umbral-ink`, 1.25–1.55rem, máximo 56ch y 2 líneas
  (`line-clamp`). Es lo que se lee; el título es la etiqueta.
- Fecha: mono 0.7rem, tabular, `white-space: nowrap`.
- Enlaces con `min-height: 44px`; foco visible; fechas en `<time>`.
- Sin radios, sombras, thumbnails ni hover de tarjeta. El encabezado de Poemas
  no lleva glyph; el sigilo vive en el rail y la navegación.

## Responsive

- ≤600px: una columna; fecha arriba de la entrada; cabecera de serie en columna
  y regla lateral conservada.
- La traza conserva 1–2 líneas; el título no se trunca.

## Acceptance checks

- Ningún mes ni etiqueta de mes en el índice.
- Cada poema con cuerpo muestra una traza; las definiciones en itálica no se usan.
- La serie “Persistir en el algo” se lee como bloque de 2 partes.
- La fecha no compite con el título ni con la traza.
- El encabezado de Poemas no muestra glyph; el título queda solo.
- El detector no marca texto de UI por debajo de 11px en este índice.
