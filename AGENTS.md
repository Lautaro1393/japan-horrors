# La historia que Japón no debe ocultar

Proyecto independiente de investigación histórica y memoria pública. Publica un archivo documental en español, inglés, chino, coreano y japonés. Este workspace produce artículos con sus fuentes, imágenes y traducciones; el sitio los publica.

## Dónde vive cada cosa

| Carpeta | Qué guarda |
|---|---|
| `00_proyecto/` | identidad, manifiesto, plan de investigación, alcance y hoja de ruta |
| `01_fuentes/` | una ficha por fuente: archivos, documentos y guías |
| `02_imagenes/` | una ficha por imagen, con autor, archivo, licencia y restricciones |
| `03_articulos/` | un registro por artículo, con sus versiones por idioma y su `check.md` |
| `_shared/` | fábrica: criterios editoriales, esquema, diseño, arquitectura y stack |
| `_templates/` | plantillas: fuente, artículo, imagen y ficha de registro |
| `_tools/` | `links.py` valida enlaces; `index.py` regenera los índices |
| `_archive/` | paquete original recibido; no se edita |

## Ruta por tarea

| Si vas a… | Leé | Parada |
|---|---|---|
| escribir o editar un artículo | [03_articulos/CONTEXT.md](03_articulos/CONTEXT.md), [_shared/criterios_editoriales.md](_shared/criterios_editoriales.md), [_shared/esquema_articulo.md](_shared/esquema_articulo.md) | `check.md` del artículo en `pass` |
| añadir o verificar una fuente | [01_fuentes/CONTEXT.md](01_fuentes/CONTEXT.md) | ficha con `status: verificada` |
| registrar una imagen | [02_imagenes/CONTEXT.md](02_imagenes/CONTEXT.md) | derechos verificados |
| construir el sitio | [_shared/stack.md](_shared/stack.md), [_shared/arquitectura_sitio.md](_shared/arquitectura_sitio.md), [_shared/diseno.md](_shared/diseno.md) | build del sitio |
| saber qué falta | [00_proyecto/hoja_de_ruta.md](00_proyecto/hoja_de_ruta.md) | — |
| retomar identidad o manifiesto | [00_proyecto/CONTEXT.md](00_proyecto/CONTEXT.md) | — |

## Las dos reglas

1. Ningún artículo se publica sin fuentes citadas y `check.md` en `pass`.
2. Ninguna imagen entra sin autor, archivo, licencia y atribución.

## Convenciones

- Documentos y carpetas en `snake_case`; registros e identificadores en `kebab-case` ASCII.
- Un hecho, un hogar: si hace falta el mismo dato en otro lado, se enlaza.
- `_index.md` se genera con `python -I _tools/index.py 01_fuentes 03_articulos`; no se edita a mano.
- Los enlaces internos se validan con `python -I _tools/links.py`.
