# 03_articulos — un registro por artículo

One job: producir un artículo verificable en español y sus cuatro traducciones revisadas.

## Inputs
- Working (esta corrida): las fichas de fuentes del eje, en `../01_fuentes/`; las imágenes autorizadas, en `../02_imagenes/`.
- Reference (cada corrida): `../_shared/criterios_editoriales.md`.
- Reference (cada corrida): `../_shared/esquema_articulo.md`.
- Reference (cada corrida): `../_templates/articulo.mdx`.
- Reference (cada corrida): `../_templates/registro_articulo.md`.

Do NOT load: el resto de los artículos ni el sitio.

## Process
1. Creá la carpeta `<slug>/` (kebab ASCII) y copiá `_templates/registro_articulo.md` a `CONTEXT.md`.
2. Copiá `_templates/articulo.mdx` a `articulo.es.mdx`.
3. Escribí con las fichas de `01_fuentes/`; cada afirmación factual lleva nota al pie.
4. Revisión editorial: aplicá la checklist de abajo y escribí `check.md` con `pass` o `fail: <motivo>`. Si falla, se corrige en el lugar y se repite.
5. Traducción: copiá `articulo.es.mdx` a `articulo.<lang>.mdx`, traducí y actualizá `translationStatus`. Una persona competente revisa y marca `verified` con `translationReviewer`. Hasta entonces, la compuerta por idioma mantiene la versión fuera de producción (`in_review` y `machine_draft` solo se ven en preview y desarrollo).
6. Actualizá la ficha del registro (`status`, `idiomas`) y regenerá el índice: `python -I _tools/index.py 03_articulos`.

## Outputs
- `<slug>/CONTEXT.md` — ficha del registro.
- `<slug>/articulo.<lang>.mdx` — versiones por idioma.
- `<slug>/notas.md` — trabajo y decisiones.
- `<slug>/check.md` — `pass` o `fail: <motivo>`.

## Check

Checklist editorial:

- [ ] Hechos documentados, interpretaciones y opiniones están separados.
- [ ] Cada afirmación factual tiene fuente citada.
- [ ] `archivalSources` incluye al menos una fuente con `name`, `code` y `url`.
- [ ] `sensitiveContent` está activo si el artículo describe violencia de guerra, experimentación o explotación sexual.
- [ ] La terminología es la acordada y el tratamiento de las sobrevivientes es digno.
- [ ] Notas al pie y bibliografía completas al final.
- [ ] Ninguna imagen aparece sin ficha y atribución.

Para publicar, además, cada idioma necesita revisión de un hablante competente (`translationStatus: verified`).
