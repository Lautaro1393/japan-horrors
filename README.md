# La historia que Japón no debe ocultar

Archivo documental y de memoria pública sobre la historia de Japón y sus vecinos, en cinco idiomas.

Este repositorio es el workspace editorial: fuentes, imágenes, artículos, traducciones y la especificación del sitio. El punto de entrada para personas y agentes es [AGENTS.md](AGENTS.md); el contrato de trabajo, [CONTEXT.md](CONTEXT.md).

Licencia MIT. Las referencias externas se enlazan; no se redistribuyen documentos ni imágenes protegidas.

## Desarrollo

Requisitos: Node 20 o superior.

```bash
npm install
npm run dev
npm run build
```

La app vive en la raíz y lee el contenido editorial desde `03_articulos/`, `01_fuentes/` y `00_proyecto/` en build. No hay copia de contenido en `content/`.

Para producción, definí `NEXT_PUBLIC_SITE_URL` (canonical, hreflang, sitemap y JSON-LD).

## Deploy

Vercel, raíz del repo, framework Next.js, build `npm run build`.

Producción pública: https://japan-horrors.vercel.app

- `main` = producción pública: publica solo artículos con `status: publicado`.
- Ramas y pull requests = previews protegidos: incluyen `revisado` y `traducido`, responden `noindex, nofollow` y piden Vercel Authentication.
- `NEXT_PUBLIC_SITE_URL` es necesario para dominio propio; el dominio `*.vercel.app` se resuelve con `VERCEL_PROJECT_PRODUCTION_URL`.
- `.vercelignore` excluye `_archive/`, `_tools/`, `.agents/`, `skills-lock.json` y la imagen de referencia.

Flujo de revisión: crear una rama `preview/<slug>`, abrir el preview de Vercel, revisar el dossier y, si aprueba, cambiar `status: publicado` en `03_articulos/<slug>/CONTEXT.md` antes de mergear a `main`.
