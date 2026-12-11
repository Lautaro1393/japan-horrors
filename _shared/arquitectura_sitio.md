# Arquitectura del sitio — páginas, rutas y contenido

El sitio se construye en `sitio/` cuando arranque el código. `03_articulos/` es la fuente canónica del contenido; `sitio/content/[lang]/` es salida generada, no se edita a mano.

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
6. **Mujeres de consuelo:** testimonios, documentación y contexto histórico.
7. **Historia y educación:** libros escolares, memoria pública y controversias.
8. **Japón contemporáneo:** justicia, política y asuntos actuales de memoria histórica.
9. **Biblioteca:** documentos, fotografías, bibliografía y metodología.

## Estructura de contenido del sitio

```text
sitio/
├── content/
│   ├── es/  en/  zh/  ko/  ja/
│   │   ├── historia-cultural/
│   │   ├── colonialismo/
│   │   ├── nankin/
│   │   ├── unidad-731/
│   │   ├── mujeres-de-consuelo/
│   │   ├── historia-y-educacion/
│   │   └── japon-contemporaneo/
│   └── data/bibliografia.json
└── src/
    ├── app/[lang]/...
    ├── components/{layout,mdx,ui}/
    ├── dictionaries/
    └── lib/{mdx,i18n}.ts
```

## Comportamiento

- **Fallback de idioma:** si un artículo no está traducido al idioma activo, se muestra la versión disponible (`es` o `en`) con un aviso superior que indica que la traducción está en proceso.
- **Biblioteca:** buscador y filtro por tema y por tipo de fuente (`archivo-digital`, `articulo-academico`, `guia-bibliotecaria`), alimentado por `bibliografia.json`.
- **SEO:** `generateMetadata` por artículo, `hreflang` para los cinco idiomas y `sitemap.xml`.
- **Estado de traducción:** badge visible en el índice y en el artículo, desde `translationStatus`.

## Datos

- `bibliografia.json` se genera desde las fichas de `01_fuentes/`; no se escribe a mano.
- El frontmatter de cada artículo sigue [`esquema_articulo.md`](esquema_articulo.md).
- Las imágenes se citan desde `02_imagenes/` y nunca se publican sin ficha.

## Pendiente

- El mockup de inicio muestra la nav «Cronología · Fuentes · Biblioteca», distinta de los siete ejes. Decidir si se agrega una página de cronología.
