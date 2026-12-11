# Hoja de ruta y gestión de tareas

**Proyecto:** La historia que Japón no debe ocultar
**Enfoque:** desarrollo técnico (solo dev) e integración editorial multilingüe (`es`, `en`, `zh`, `ko`, `ja`).

## Leyenda

- **Prioridad:** `[P0]` crítico (MVP) · `[P1]` alto (lanzamiento) · `[P2]` medio (post-lanzamiento) · `[P3]` mejora futura.
- **Responsable:** `[DEV]` desarrollo y diseño · `[EDIT]` investigación y traducción.

## Estado actual (2026-12-11)

- App Next.js en la raíz: build estático de 60 páginas; capa táctil publicada.
- Dossier «Nankín, 1937-1938: qué documenta el archivo de Yale» publicado en español.
- Borrador en inglés `in_review`; no se sirve en producción hasta la revisión humana.
- 8 fuentes verificadas y 2 fichas de imagen (solo enlace, derechos restringidos).
- SEO técnico: canonical, hreflang, sitemap, robots, JSON-LD y tarjeta social 1200×630.
- Compuerta de publicación por artículo y por idioma; producción pública y previews protegidos.
- Interfaz y etiquetas de ejes en español e inglés; diccionarios `zh`, `ko`, `ja` pendientes.
- Páginas inglesas de inicio, ejes, biblioteca y metodología localizadas, pero aún `noindex` hasta revisar el contenido editorial que muestran.
- Traducciones revisadas, imágenes propias y dominio propio: pendientes.

## Cola inmediata

Orden de trabajo acordado. Cada punto vive en su fase; acá solo se prioriza.

1. Revisión humana del dossier en inglés y paso a `verified` (Fase 4).
2. Publicar la versión inglesa del dossier y agregar `en` a `idiomas` (Fase 4).
3. Traducir manifiesto, fichas de fuentes y criterios editoriales al inglés para levantar el `noindex` de las páginas inglesas (Fases 3 y 4).
4. Segundo dossier: Unidad 731, completando 3–5 fuentes académicas (Fase 4).
5. Diccionarios, ejes y traducciones para `zh`, `ko`, `ja` (Fases 1 y 4).
6. Permisos de reproducción de Yale y uso de imágenes propias (Fase 5).
7. Dominio propio y `NEXT_PUBLIC_SITE_URL` (Fase 3).

## Fase 1: cimientos técnicos y sistema de diseño `[P0]`

*Objetivo: repositorio funcionando, estética aplicada y soporte multilingüe listo antes de cargar textos largos.*

- [x] **[DEV]** Inicializar el proyecto Next.js (App Router) con TypeScript y Tailwind CSS en la raíz del repo.
- [x] **[DEV]** Configurar la paleta de `_shared/diseno.md` (`#F7F5F0`, `#1A1918`, `#8B2626`, `#233D4D`) como tokens en `globals.css`.
- [x] **[DEV]** Configurar carga optimizada de fuentes `Noto Serif`, `Noto Sans` y `JetBrains Mono` vía `next/font/google`.
- [x] **[DEV]** Implementar enrutamiento dinámico por idioma (`src/app/[lang]/...`) con soporte para `es`, `en`, `zh`, `ko`, `ja`.
- [x] **[DEV]** Crear diccionarios de interfaz y etiquetas de los siete ejes para `es` y `en`.
- [ ] **[DEV]** Crear diccionarios de interfaz y etiquetas de los ejes para `zh`, `ko` y `ja`.
- [x] **[DEV]** Construir `Header` institucional con el selector de idioma nativo (`Español · English · 中文 · 한국어 · 日本語`) y menú de navegación responsive.
- [x] **[DEV]** Construir `Footer` con declaración de proyecto independiente, licencia y enlaces rápidos.

## Fase 2: motor editorial MDX y componentes de archivo `[P0]`

*Objetivo: poder renderizar artículos históricos con rigor académico, citas verificables y protección de contenido sensible.*

- [x] **[DEV]** Configurar pipeline MDX (`next-mdx-remote` o `@next/mdx`) con `gray-matter`, `remark-gfm` (tablas y notas al pie) y validación de frontmatter con Zod.
- [x] **[DEV]** Desarrollar componente `<PrimarySourceQuote />` (ficha azul archivística con autor, fecha, código de archivo y enlace externo).
- [x] **[DEV]** Desarrollar componente `<SensitiveImage />` con velo, aviso de contenido sensible y pie de foto obligatorio (procedencia + licencia).
- [ ] **[EDIT]** Usar `<SensitiveImage />` solo con imágenes autorizadas y ficha completa; bloqueado por permisos de reproducción.
- [x] **[DEV]** Desarrollar componente `<EditorialNote />` para separar hechos documentados de debates historiográficos.
- [x] **[DEV]** Crear plantilla de vista de artículo (`/[lang]/[categoria]/[slug]`) con grilla de 3 columnas (TOC lateral izquierdo sticky + lectura central `65ch` + metadatos).
- [x] **[DEV]** Implementar sistema de *fallback* de idioma: si un artículo no existe en el idioma activo, mostrar la versión disponible con un banner informativo de estado de traducción.
- [x] **[DEV]** Implementar compuerta por idioma: solo `original` y `verified` se sirven en producción; `in_review` y `machine_draft` quedan en preview y desarrollo.

## Fase 3: páginas core y lanzamiento MVP `[P1]`

*Objetivo: publicar la primera versión funcional con el manifiesto, los ejes temáticos y el directorio de fuentes.*

- [x] **[DEV]** Maquetar página de **Inicio** (`/[lang]`) integrando el manifiesto oficial de `00_proyecto/manifiesto.md` y tarjetas de acceso a los 7 ejes temáticos.
- [ ] **[EDIT]** Revisar y aprobar las traducciones oficiales del manifiesto en inglés, chino, coreano y japonés.
- [x] **[DEV]** Crear página de **Biblioteca** (`/[lang]/biblioteca`) alimentada por las fichas de `01_fuentes/`, con filtros por eje temático (*Nankín, Unidad 731, Corea colonial*) y tipo de fuente.
- [ ] **[DEV]** Evaluar una exportación `bibliografia.json` desde las fichas para reutilización externa. `[P3]`
- [x] **[DEV]** Crear páginas índice para cada eje temático (`/[lang]/[categoria]`) con introducción editorial y listado de artículos.
- [x] **[DEV]** Configurar metadatos SEO dinámicos (`generateMetadata`), etiquetas `hreflang` para los 5 idiomas y `sitemap.xml`.
- [x] **[DEV]** Añadir tarjeta social Open Graph 1200×630 para home, ejes y artículos.
- [x] **[DEV]** Desplegar entorno de producción en Vercel conectado al repositorio de GitHub.
- [ ] **[DEV]** Configurar dominio propio y `NEXT_PUBLIC_SITE_URL`; actualizar canonical, sitemap y redirecciones. `[P2]`
- [ ] **[DEV]** Quitar `noindex` de las páginas inglesas de inicio, ejes, biblioteca y metodología cuando manifiesto, fichas y criterios estén revisados.

## Fase 4: producción de contenido histórico (por ejes) `[P1 - P2]`

*Objetivo: poblar progresivamente las secciones temáticas respetando los criterios editoriales.*

- [ ] **[EDIT]** **Eje A (Historia cultural):** redactar artículo introductorio sobre transmisión de escritura, budismo y artes desde China y Corea hacia Japón.
- [ ] **[EDIT]** **Eje B (Colonialismo):** compilar documentos iniciales y cronología del dominio colonial japonés en Corea.
- [x] **[EDIT]** **Eje C (Nankín, 1937-1938):** redactar dossier basado en informes de la Zona de Seguridad y archivos de Yale Divinity Library.
- [ ] **[EDIT]** **Eje D (Unidad 731):** redactar síntesis historiográfica basada en estudios académicos revisados.
- [ ] **[EDIT]** **Eje E (Mujeres sometidas a explotación sexual):** redactar marco histórico y testimonios con tratamiento digno y terminología verificada.
- [ ] **[EDIT]** **Eje F (Memoria y educación):** documentar controversias sobre libros escolares y debates contemporáneos.
- [x] **[DEV]** Formatear y subir cada artículo aprobado a `03_articulos/<slug>/articulo.<lang>.mdx` verificando notas al pie y fuentes.
- [x] **[EDIT]** Redactar el borrador de traducción al inglés del dossier de Nankín (`articulo.en.mdx`, `translationStatus: in_review`).
- [ ] **[EDIT]** Revisión de un hablante competente del dossier en inglés; marcar `verified` y completar `translationReviewer`.
- [ ] **[DEV]** Publicar la versión inglesa: agregar `en` a `idiomas` y verificar el sitemap y el `hreflang`.
- [ ] **[EDIT]** Traducir el dossier de Nankín a `zh`, `ko` y `ja`; revisión competente por idioma.
- [ ] **[EDIT]** Traducir las fichas de fuentes al inglés y revisarlas; después a `zh`, `ko` y `ja`.
- [ ] **[EDIT]** Traducir los criterios editoriales al inglés y revisarlos; después a `zh`, `ko` y `ja`.
- [x] **[DEV]** Localizar la interfaz y las etiquetas de los ejes para que el artículo traducido no aparezca sobre una interfaz en español (`en` listo; faltan `zh`, `ko`, `ja`).

## Fase 5: gestión de archivos visuales y derechos `[P2]`

*Objetivo: incorporar material gráfico verificando estrictamente la propiedad intelectual.*

- [ ] **[EDIT]** Solicitar permisos de reproducción a **Yale Divinity Library** (y otros archivos) para fotografías históricas específicas.
- [ ] **[DEV]** Configurar almacenamiento de imágenes optimizadas (por ejemplo Cloudinary o `public/archivos`) si se obtienen derechos; incluir atribución y marcas de agua si corresponde.
- [x] **[EDIT]** Crear fichas técnicas (`autor, fecha, archivo, licencia`) con `_templates/imagen.md` para cada imagen aprobada antes de su publicación.
- [ ] **[EDIT]** Incorporar imágenes propias o con permiso expreso, con atribución visible.

## Fase 6: evolución y escalabilidad `[P3]`

*Objetivo: reducir la carga operativa manual cuando crezca el volumen de artículos y traductores.*

- [ ] **[DEV]** Implementar buscador global instantáneo en el cliente (por ejemplo `Pagefind` o `Fuse.js`) que indexe los 5 idiomas.
- [ ] **[DEV]** Desarrollar **línea de tiempo interactiva** transversal que conecte eventos de los 7 ejes históricos.
- [ ] **[DEV]** Evaluar e integrar un editor visual basado en Git (como **Keystatic** o **TinaCMS**) o migrar a **Sanity** si el equipo editorial necesita autonomía para publicar sin pasar por el desarrollador.
- [ ] **[DEV]** Añadir modo oscuro opcional (`bg-obsidian`) con interruptor accesible en el header.
