# 02_imagenes — una ficha por imagen y sus derechos

One job: que ninguna imagen llegue a un artículo sin autor, archivo, licencia y atribución.

## Inputs
- Working (esta corrida): la imagen y su origen (URL del archivo, número de reproducción).
- Reference (cada corrida): `../_shared/criterios_editoriales.md` (derechos).
- Reference (cada corrida): `../_templates/imagen.md` (la forma de la ficha).

Do NOT load: artículos completos. La imagen se registra una vez y se cita por id.

## Process
1. Copiá `_templates/imagen.md` a `<slug>.md`.
2. Completá autor, fecha, archivo, signatura, URL de origen y licencia. Si falta uno, la ficha queda en `derechos: pendiente`.
3. Guardá el archivo en `archivos/<slug>.<ext>` solo si la licencia lo permite; si no, la ficha enlaza al original.
4. Escribí el pie de foto obligatorio.
5. Marcá `derechos: verificado` solo con la licencia confirmada.
6. Registrá en `## Verificación` la fecha y qué confirmaste.

## Outputs
- `<slug>.md` — ficha.
- `archivos/<slug>.<ext>` — copia local, solo cuando la licencia la permite.
- `_index.md` — generado.

## Check
Una persona confirma que la ficha tiene autor, archivo, licencia y atribución, y que la copia local (si existe) está permitida por esos términos. Sin eso, la imagen no entra a ningún artículo.
