# Stack — cómo se construye el sitio

## Tecnología

- **Framework:** Next.js (App Router, SSG/ISR para rendimiento y SEO multilingüe).
- **Lenguaje:** TypeScript en modo strict.
- **Estilos:** Tailwind CSS.
- **Contenido:** MDX local (`next-mdx-remote` o `@next/mdx` + `gray-matter` + `remark`/`rehype` para notas al pie y tablas).
- **i18n:** subrutas `/es`, `/en`, `/zh`, `/ko`, `/ja`; diccionarios JSON para la interfaz y una carpeta de contenido por idioma.
- **Despliegue:** Vercel, CI/CD desde GitHub. La app vive en `sitio/`; la raíz del proyecto en Vercel es `sitio/`.

## Aceptación técnica

- Contraste AAA en textos largos.
- Navegación completa por teclado.
- `<html lang>` correcto por idioma, para lectores de pantalla y tipografía CJK.
- `hreflang` y `sitemap.xml` para los cinco idiomas.
- Ninguna imagen se renderiza sin atribución (ver [`criterios_editoriales.md`](criterios_editoriales.md)).

## Componentes MDX

El motor inyecta los componentes que describe [`esquema_articulo.md`](esquema_articulo.md): `<PrimarySourceQuote />`, `<SensitiveImage />`, `<EditorialNote />` y notas al pie GFM.
