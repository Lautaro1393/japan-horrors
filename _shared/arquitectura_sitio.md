# Arquitectura del sitio — páginas, rutas y contenido

La app vive en la raíz del repo (`src/`). `03_articulos/` es la fuente canónica del contenido y se lee en build; no hay copia en `content/`.

## Rutas

| Ruta | Página |
|---|---|
| `/[lang]` | Inicio: manifiesto, principios editoriales y acceso a los ejes |
| `/[lang]/[categoria]` | Índice del eje temático: introducción y artículos |
| `/[lang]/[categoria]/[slug]` | Artículo histórico |
| `/[lang]/biblioteca` | Directorio filtrable de fuentes y metodología |

`lang` ∈ `es`, `en`, `zh`, `ko`, `ja`.

## Las nueve secciones

1. **Inicio:** presentación, propósito editorial y artículos destacados.
2. **Historia cultural:** China, Corea y la formación histórica de Japón.
3. **Colonialismo:** Corea y otros territorios bajo dominio japonés.
4. **Nankín:** documentos, testimonios, fotografías y debates historiográficos.
5. **Unidad 731:** investigación, archivos y estudios académicos.
6. **Mujeres sometidas a explotación sexual durante la guerra:** testimonios, documentación y contexto histórico.
7. **Historia y educación:** libros escolares, memoria pública y controversias.
8. **Japón contemporáneo:** justicia, política y asuntos actuales de memoria histórica.
9. **Biblioteca:** documentos, fotografías, bibliografía y metodología.

## Estructura de contenido del sitio

```text
src/
├── app/[lang]/...
├── components/{layout,mdx,article,home,library,ui}/
├── dictionaries/
└── lib/{content,i18n,schema}.ts
03_articulos/            fuente canónica (un registro por artículo)
01_fuentes/              biblioteca
00_proyecto/             identidad y manifiesto
_shared/                 criterios y diseño
```

## Comportamiento

- **Fallback de idioma:** si un artículo no está traducido al idioma activo, se muestra la versión `es` con un aviso superior, `lang="es"` en el contenido, canonical propio y `robots: noindex, follow`. El `hreflang` solo declara los idiomas con contenido revisado.
- **Compuerta de publicación:** producción solo lee artículos `publicado`; preview y desarrollo leen también `revisado` y `traducido`. Los previews de Vercel están protegidos y se marcan `noindex`; producción es pública.
- **Compuerta por idioma:** una versión `articulo.<lang>.mdx` solo se sirve en producción si su `translationStatus` es `original` o `verified`. Los estados `in_review` y `machine_draft` se validan en el build, pero quedan visibles únicamente en desarrollo y previews protegidos. `availableLocales`, `hreflang` y el sitemap solo cuentan las versiones publicables.
- **Interfaz localizada:** `src/dictionaries/es.json` y `en.json` comparten la misma estructura. `getDictionary(lang)` devuelve el diccionario revisado o cae en español; `uiLocale(lang)` fija el `lang` del documento. Las etiquetas de los siete ejes se localizan en `src/lib/categories.ts` con `getCategories(lang)` y `getCategory(slug, lang)`. El contenido editorial que sigue en español (manifiesto, criterios, fichas de fuentes) se marca con `lang="es"` y una nota visible.
- **Páginas inglesas:** inicio, ejes, biblioteca y metodología usan interfaz inglesa pero siguen `noindex` hasta que se revisen los textos editoriales que muestran. El artículo inglés se indexará recién cuando su versión pase a `verified`.
- **Biblioteca:** buscador y filtro por tema y por tipo de fuente (`archivo-digital`, `articulo-academico`, `guia-bibliotecaria`), alimentado en build desde las fichas de `01_fuentes/`.
- **SEO:** `generateMetadata` por artículo, canonical, `hreflang`, `sitemap.xml`, `robots.txt` y JSON-LD (`Article`, `BreadcrumbList`, `WebSite`). La tarjeta social es `public/og.png` (1200×630), declarada como `openGraph.images` y `twitter:summary_large_image`.
- **Estado de traducción:** badge visible en el índice y en el artículo, desde `translationStatus`.

## Datos

- `bibliografia.json` se genera desde las fichas de `01_fuentes/`; no se escribe a mano.
- El frontmatter de cada artículo sigue [`esquema_articulo.md`](esquema_articulo.md).
- Las imágenes se citan desde `02_imagenes/` y nunca se publican sin ficha.

## Navegación

La nav es «Inicio · Ejes · Biblioteca»; la metodología vive dentro de Biblioteca. La «Cronología» del mockup queda para una fase posterior.
