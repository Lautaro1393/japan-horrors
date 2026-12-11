# 01_fuentes — una ficha por fuente

One job: convertir cada fuente consultada en una ficha verificable que los artículos puedan citar.

## Inputs
- Working (esta corrida): el tema del artículo que estás escribiendo, en `../03_articulos/`.
- Reference (cada corrida): `../_shared/criterios_editoriales.md` (derechos y trazabilidad).
- Reference (cada corrida): `../_templates/fuente.md` (la forma de la ficha).

Do NOT load: todos los artículos ni las demás fichas; buscá por `tema` en `_index.md`.

## Process
1. Si la fuente no existe, no se inventa: se descarta.
2. Copiá `_templates/fuente.md` a `<slug>.md` en esta carpeta.
3. Completá los campos. `url` es una URL plana. `fecha` es la fecha de publicación o actualización, o el período que cubre la fuente; usá `s.f.` si no consta. Si no conocés el autor, dejalo vacío; no lo estimes.
4. Verificá que la URL responda, que la procedencia sea identificable y que los derechos estén claros (`derechos: pendiente | revisar | verificado | restringido`).
5. Registrá en `## Verificación` la fecha y qué confirmaste. Marcá `status: verificada` solo después de la verificación.
6. Regenerá el índice: `python -I _tools/index.py 01_fuentes`.

## Outputs
- `<slug>.md` — una ficha por fuente.
- `_index.md` — generado; no se edita a mano.

## Check
Quien ficha confirma cuatro cosas antes de marcar `verificada`: la URL abre, el autor o la institución es identificable, la fecha o el período está documentado, y los derechos de reproducción están declarados (aunque sea `restringido`). El resultado y la fecha quedan escritos en `## Verificación`.
