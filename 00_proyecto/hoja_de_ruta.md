# Hoja de ruta y gestión de tareas

**Proyecto:** La historia que Japón no debe ocultar
**Enfoque:** desarrollo técnico (solo dev) e integración editorial multilingüe (`es`, `en`, `zh`, `ko`, `ja`).

## Leyenda

- **Prioridad:** `[P0]` crítico (MVP) · `[P1]` alto (lanzamiento) · `[P2]` medio (post-lanzamiento) · `[P3]` mejora futura.
- **Responsable:** `[DEV]` desarrollo y diseño · `[EDIT]` investigación y traducción.

## Estado actual (2026-12-11)

- App Next.js en la raíz: build estático de 60 páginas.
- Artículo publicado en local: «Nankín, 1937-1938: qué documenta el archivo de Yale».
- 8 fuentes verificadas y 2 fichas de imagen (solo enlace, derechos restringidos).
- SEO técnico: canonical, hreflang, sitemap, robots y JSON-LD.
- Gate de publicación implementado; producción y preview creados en Vercel.
- Producción pública desde 2026-12-11; previews protegidos.
- Dossier publicado el 2026-12-11.
- Traducciones revisadas, imágenes propias y dominio propio: pendientes.

## Fase 1: cimientos técnicos y sistema de diseño `[P0]`

*Objetivo: repositorio funcionando, estética aplicada y soporte multilingüe listo antes de cargar textos largos.*

- [ ] **[DEV]** Inicializar el proyecto Next.js (App Router) con TypeScript y Tailwind CSS en la raíz del repo.
- [ ] **[DEV]** Configurar la paleta de `_shared/diseno.md` (`#F7F5F0`, `#1A1918`, `#8B2626`, `#233D4D`) en `tailwind.config.ts`.
- [ ] **[DEV]** Configurar carga optimizada de fuentes `Noto Serif`, `Noto Sans` (incluyendo variantes `SC`, `KR`, `JP`) y `JetBrains Mono` vía `next/font/google`.
- [ ] **[DEV]** Implementar enrutamiento dinámico por idioma (`src/app/[lang]/...`) con soporte para `es`, `en`, `zh`, `ko`, `ja`.
- [ ] **[DEV]** Crear archivos de diccionario base (`src/dictionaries/*.json`) con traducciones de navegación y etiquetas de interfaz.
- [ ] **[DEV]** Construir `Header` institucional con el selector de idioma nativo (`Español · English · 中文 · 한국어 · 日本語`) y menú de navegación responsive.
- [ ] **[DEV]** Construir `Footer` con declaración de proyecto independiente, licencia y enlaces rápidos.

## Fase 2: motor editorial MDX y componentes de archivo `[P0]`

*Objetivo: poder renderizar artículos históricos con rigor académico, citas verificables y protección de contenido sensible.*

- [ ] **[DEV]** Configurar pipeline MDX (`next-mdx-remote` o `@next/mdx`) con `gray-matter`, `remark-gfm` (tablas y notas al pie) y validación de frontmatter.
- [ ] **[DEV]** Desarrollar componente `<PrimarySourceQuote />` (ficha azul archivística con autor, fecha, código de archivo y enlace externo).
- [ ] **[DEV]** Desarrollar componente `<SensitiveImage />` con filtro `blur-xl`, banner de advertencia de contenido sensible y pie de foto obligatorio (procedencia + licencia).
- [ ] **[DEV]** Desarrollar componente `<EditorialNote />` para separar hechos documentados de debates historiográficos.
- [ ] **[DEV]** Crear plantilla de vista de artículo (`/[lang]/[categoria]/[slug]`) con grilla de 3 columnas (TOC lateral izquierdo sticky + lectura central `65ch` + metadatos).
- [ ] **[DEV]** Implementar sistema de *fallback* de idioma: si un artículo no existe en el idioma activo, mostrar la versión disponible con un banner informativo de estado de traducción.

## Fase 3: páginas core y lanzamiento MVP `[P1]`

*Objetivo: publicar la primera versión funcional con el manifiesto, los ejes temáticos y el directorio de fuentes.*

- [ ] **[DEV]** Maquetar página de **Inicio** (`/[lang]`) integrando el manifiesto oficial de `00_proyecto/manifiesto.md` y tarjetas de acceso a los 7 ejes temáticos.
- [ ] **[EDIT]** Revisar y aprobar las traducciones oficiales del manifiesto en inglés, chino, coreano y japonés.
- [ ] **[DEV]** Crear página de **Biblioteca** (`/[lang]/biblioteca`) alimentada por las fichas de `01_fuentes/`, con filtros por eje temático (*Nankín, Unidad 731, Corea colonial*) y tipo de fuente.
- [ ] **[DEV]** Evaluar una exportación `bibliografia.json` desde las fichas para reutilización externa. `[P3]`
- [ ] **[DEV]** Crear páginas índice para cada eje temático (`/[lang]/[categoria]`) con introducción editorial y listado de artículos.
- [ ] **[DEV]** Configurar metadatos SEO dinámicos (`generateMetadata`), etiquetas `hreflang` para los 5 idiomas y `sitemap.xml`.
- [ ] **[DEV]** Desplegar entorno de producción en Vercel conectado al repositorio de GitHub.

## Fase 4: producción de contenido histórico (por ejes) `[P1 - P2]`

*Objetivo: poblar progresivamente las secciones temáticas respetando los criterios editoriales.*

- [ ] **[EDIT]** **Eje A (Historia cultural):** redactar artículo introductorio sobre transmisión de escritura, budismo y artes desde China y Corea hacia Japón.
- [ ] **[EDIT]** **Eje B (Colonialismo):** compilar documentos iniciales y cronología del dominio colonial japonés en Corea.
- [ ] **[EDIT]** **Eje C (Nankín, 1937-1938):** redactar dossier basado en informes de la Zona de Seguridad y archivos de Yale Divinity Library.
- [ ] **[EDIT]** **Eje D (Unidad 731):** redactar síntesis historiográfica basada en estudios académicos revisados.
- [ ] **[EDIT]** **Eje E (Mujeres sometidas a explotación sexual):** redactar marco histórico y testimonios con tratamiento digno y terminología verificada.
- [ ] **[EDIT]** **Eje F (Memoria y educación):** documentar controversias sobre libros escolares y debates contemporáneos.
- [ ] **[DEV]** Formatear y subir cada artículo aprobado a `03_articulos/<slug>/articulo.<lang>.mdx` verificando notas al pie y fuentes.

## Fase 5: gestión de archivos visuales y derechos `[P2]`

*Objetivo: incorporar material gráfico verificando estrictamente la propiedad intelectual.*

- [ ] **[EDIT]** Solicitar permisos de reproducción a **Yale Divinity Library** (y otros archivos) para fotografías históricas específicas.
- [ ] **[DEV]** Configurar almacenamiento de imágenes optimizadas (por ejemplo Cloudinary o `public/archivos` con marcas de agua y atribución si corresponde).
- [ ] **[EDIT]** Crear fichas técnicas (`autor, fecha, archivo, licencia`) con `_templates/imagen.md` para cada imagen aprobada antes de su publicación.

## Fase 6: evolución y escalabilidad `[P3]`

*Objetivo: reducir la carga operativa manual cuando crezca el volumen de artículos y traductores.*

- [ ] **[DEV]** Implementar buscador global instantáneo en el cliente (por ejemplo `Pagefind` o `Fuse.js`) que indexe los 5 idiomas.
- [ ] **[DEV]** Desarrollar **línea de tiempo interactiva** transversal que conecte eventos de los 7 ejes históricos.
- [ ] **[DEV]** Evaluar e integrar un editor visual basado en Git (como **Keystatic** o **TinaCMS**) o migrar a **Sanity** si el equipo editorial necesita autonomía para publicar sin pasar por el desarrollador.
- [ ] **[DEV]** Añadir modo oscuro opcional (`bg-obsidian`) con interruptor accesible en el header.
