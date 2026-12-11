# La historia que Japón no debe ocultar — el workspace

El flujo en una línea: **una fuente se ficha, una imagen se autoriza, un artículo se escribe y se revisa en español, se traduce a cuatro idiomas y se publica.**

## El registro

La unidad de trabajo es el **artículo**: una carpeta en `03_articulos/<slug>/` con esta forma.

| Archivo | Contenido |
|---|---|
| `CONTEXT.md` | ficha del registro: estado, eje, fuentes, idiomas |
| `articulo.<lang>.mdx` | la versión en cada idioma: `es`, `en`, `zh`, `ko`, `ja` |
| `notas.md` | dudas, decisiones y trabajo en curso |
| `check.md` | `pass` o `fail: <motivo>`, escrito por quien revisa |

Ciclo de vida: `borrador` → `revisado` → `traducido` → `publicado`.

## Las estanterías

| Carpeta | Registro | Se cita desde |
|---|---|---|
| `01_fuentes/` | fuente | `archivalSources` del artículo |
| `02_imagenes/` | imagen | `<SensitiveImage />` y pies de foto |
| `03_articulos/` | artículo | el sitio |

Una ficha nace como copia de su plantilla en `_templates/`; no se escribe de cero.

## La fábrica

`_shared/` guarda lo estable: criterios editoriales, esquema del artículo, diseño, arquitectura del sitio y stack. Se lee; no se reescribe durante una corrida.

## La app

La app Next.js vive en `src/` y lee `03_articulos/`, `01_fuentes/` y `00_proyecto/` en build. No hay copia de contenido en `content/`.

## El estado

El estado es lo que existe: fichas con `status: verificada`, imágenes con `derechos: verificado`, artículos con `check.md` en `pass` y traducciones con `translationStatus: verified`. No se lleva en un archivo aparte.
