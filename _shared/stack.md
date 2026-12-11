# Stack — cómo se construye el sitio

## Tecnología

- **Framework:** Next.js (App Router, SSG/ISR para rendimiento y SEO multilingüe).
- **Lenguaje:** TypeScript en modo strict.
- **Estilos:** Tailwind CSS 4 con configuración CSS-first en `globals.css` (no hay `tailwind.config.ts`).
- **Contenido:** MDX local (`next-mdx-remote` + `gray-matter` + `remark-gfm` para notas al pie y tablas).
- **i18n:** subrutas `/es`, `/en`, `/zh`, `/ko`, `/ja`; diccionarios JSON para la interfaz y una carpeta de contenido por idioma.
- **Despliegue:** Vercel, CI/CD desde GitHub. La app vive en la raíz del repo; Vercel usa el repo como root y lee `03_articulos/` en build. Producción publica solo `publicado`; los previews incluyen `revisado` y `traducido` y se marcan `noindex`.

## Fuentes

- Latinas: `next/font` (Noto Serif, Noto Sans, JetBrains Mono).
- CJK: stack del sistema (`Noto Serif CJK`, `Songti SC`, `Yu Mincho`); no se descargan familias CJK completas.

## Variables

- `NEXT_PUBLIC_SITE_URL`: URL pública del sitio. Se usa en canonical, hreflang, sitemap, robots y JSON-LD. En Vercel se define en Production y Preview.

## Aceptación técnica

- Contraste AAA en textos largos.
- Navegación completa por teclado.
- `<html lang>` correcto por idioma, para lectores de pantalla y tipografía CJK.
- `hreflang` y `sitemap.xml` para los cinco idiomas.
- Ninguna imagen se renderiza sin atribución (ver [`criterios_editoriales.md`](criterios_editoriales.md)).

## Componentes MDX

El motor inyecta los componentes que describe [`esquema_articulo.md`](esquema_articulo.md): `<PrimarySourceQuote />`, `<SensitiveImage />`, `<EditorialNote />` y notas al pie GFM.
