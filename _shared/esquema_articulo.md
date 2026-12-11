# Esquema del artículo — campos, valores y componentes

La lista de campos vive en [`_templates/articulo.mdx`](../_templates/articulo.mdx). Esta guía explica cómo se usan.

## Valores permitidos

### `category`

`historia-cultural` · `colonialismo` · `nankin` · `unidad-731` · `mujeres-de-consuelo` · `historia-y-educacion` · `japon-contemporaneo`

> Pendiente editorial: el plan A-F define seis áreas de investigación. `japon-contemporaneo` es la séptima categoría del sitio; el área F (memoria, educación y política contemporánea) se reparte entre `historia-y-educacion` y `japon-contemporaneo`. Hay que unificar el copy de «6 ejes» con esta lista.

### `translationStatus`

`original` · `verified` · `in_review` · `machine_draft`

### `sensitiveContent`

`true` activa el banner de advertencia antes de leer y el velo de las imágenes sensibles. Se usa cuando el artículo describe violencia de guerra, experimentación o explotación sexual.

### `archivalSources`

Cada entrada lleva `name`, `code` y `url` (URL plana, sin formato Markdown). Un artículo necesita al menos una.

## Componentes de escritura

- `<PrimarySourceQuote />`: cita de documento con autor, fecha, archivo y enlace. Toda cita textual va acá.
- `<SensitiveImage />`: fotografía histórica; `sensitive={true}` la vela. El pie es obligatorio: descripción, fecha, archivo y licencia.
- `<EditorialNote />`: separa consenso historiográfico de debate académico o controversia contemporánea.
- Notas al pie: GFM `[^1]`, con la bibliografía al final.

## Pendientes editoriales

- Unificar el copy de «6 ejes» con las siete categorías de arriba.
- Fijar la terminología del eje E: «mujeres de consuelo» (hoja de ruta, arquitectura) frente a «mujeres sometidas a explotación sexual» (plan A-F).

## Reglas de estilo

- La versión canónica se escribe primero en español (`.es.mdx`).
- No se traduce una versión que no pasó `check.md`.
- Las fechas van en formato `AAAA-MM-DD`.
- Las fuentes se citan por su ficha de `01_fuentes/`; no se copian datos de la ficha al artículo.
