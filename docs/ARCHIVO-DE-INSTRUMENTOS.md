---
title: "Archivo de instrumentos — modelo de CENIZAS"
date: 2026-11-30
estado: vigente
---

# Archivo de instrumentos

CENIZAS no es una sola cámara de niebla. Es un **archivo de instrumentos**: un
cuarto oscuro donde cada sección es un detector distinto de la misma materia.
La cámara de niebla es el primer instrumento, el de la entrada; no es el
edificio.

## Lenguaje común

- **Sigilo** — canal o sección.
- **Mono** — lectura de instrumento: fecha, posición, estado, medida.
- **1px** — camino de señal; hairline, no adorno.
- **Cian** — traza viva, estado activo.
- **Ámbar** — evento, excepción, foco.
- **Serif** — la voz que se mide.

## Contratos de lectura

Cada sección mide una propiedad distinta del archivo. El índice no es una lista:
es la lectura de esa propiedad.

| Sección | Qué mide | Instrumento |
|---|---|---|
| Home | La llegada al archivo | Cámara de niebla + cita + Archivo + Rizoma |
| Poemas | La voz | Primera línea como traza; serie como contenedor; fecha marginal |
| Imaginario | La placa y su formato | Hoja de contactos + mesa de luz + fin de rollo |
| Rastros | El pensamiento continuo | Cuaderno sin clicks + sismógrafo |
| Melange | La travesía | Cuaderno de campo + reporte |
| Código | La operación | Bus + banco de pruebas |
| Dispositivos | La versión y el estado | Atelier + tabla de versiones |
| Diario | El registro | Logbook |
| Vestigios | El residuo | Registro de recuperación: ID, soporte, estado y fragmento |
| Música | La escucha | Cuaderno de escucha |
| Rizoma | La deriva | Mapa externo; índice y enlaces |

## Navegación

Un solo modelo: **cuatro primarias y cuatro secundarias**. Diario y Música
quedan fuera del menú.

- Cuatro primarias: Poemas, Imaginario, Rastros, Melange.
- Cuatro secundarias: Código, Dispositivos, Vestigios, Rizoma.
- Fuera del menú: Diario y Música. Sus páginas siguen vivas y accesibles por
  URL, pero no aparecen en el home, el rail, el índice compacto ni el 404.
- En el home, las cuatro primarias van en la fila del hero; las cuatro
  secundarias debajo de una hairline, más silenciosas.
- En el rail, los nombres están presentes; el rail no es solo sigilos.
- En móvil, un índice compacto con `<details>` además del rail al final.

## Límites

- No se agregan efectos nuevos.
- No se usan tarjetas, sombras, radios ni halos decorativos.
- El mono se usa para medir, no como disfraz técnico.
- La cámara de niebla no se repite fuera del home.
- Archivo rota una selección curada de seis piezas (`_data/destacados.yml`):
  serie, imagen, vestigio, código, reporte y dispositivo. Rastro y Archivo
  comparten una retícula marginal; Rizoma abre un spread de dos columnas,
  como deriva secundaria.
- Cada sección conserva su material y su voz; el modelo no homogeneiza.

## Estado

- **Poemas**: índice de voz implementado.
- **Navegación**: cuatro primarias + cuatro secundarias implementado; Diario y
  Música fuera del menú. Rail con nombres a partir de 1440px e índice compacto
  debajo de 1440px.
- **Resto de las secciones**: contratos definidos, implementación pendiente.

## Referencias

- `PRODUCT.md`
- `DESIGN.md`
- `.impeccable/critique/` — crítica de conjunto del 2026-11-30.
- `.impeccable/surfaces/poemas-index.md`
