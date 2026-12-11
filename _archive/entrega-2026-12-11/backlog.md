# BACKLOG.md — Hoja de Ruta y Gestión de Tareas
**Proyecto:** La historia que Japón no debe ocultar  
**Enfoque:** Desarrollo técnico (Solo Dev) + Integración editorial multilingüe (`es`, `en`, `zh`, `ko`, `ja`).

---

## Leyenda de Prioridades y Estados
- **Prioridad:** `[P0]` Crítico (MVP) | `[P1]` Alto (Lanzamiento) | `[P2]` Medio (Post-lanzamiento) | `[P3]` Mejora futura
- **Responsable:** `[DEV]` Desarrollo / Diseño | `[EDIT]` Equipo de Investigación / Traducción

---

## Fase 1: Cimientos Técnicos y Sistema de Diseño `[P0]`
*Objetivo: Tener el repositorio funcionando, la estética aplicada y el soporte multilingüe listo antes de cargar textos largos.*

- [ ] **[DEV]** Inicializar proyecto Next.js (App Router) con TypeScript y Tailwind CSS.
- [ ] **[DEV]** Configurar paleta de colores (`#F7F5F0`, `#1A1918`, `#8B2626`, `#233D4D`) en `tailwind.config.ts` según `DESIGN.md`.
- [ ] **[DEV]** Configurar carga optimizada de fuentes `Noto Serif`, `Noto Sans` (incluyendo variantes `SC`, `KR`, `JP`) y `JetBrains Mono` vía `next/font/google`.
- [ ] **[DEV]** Implementar enrutamiento dinámico por idioma (`src/app/[lang]/...`) con soporte para `es`, `en`, `zh`, `ko`, `ja`.
- [ ] **[DEV]** Crear archivos de diccionario base (`src/dictionaries/*.json`) con traducciones de navegación y etiquetas de interfaz.
- [ ] **[DEV]** Construir `Header` institucional con el selector de idioma nativo (`Español · English · 中文 · 한국어 · 日本語`) y menú de navegación responsive.
- [ ] **[DEV]** Construir `Footer` con declaración de proyecto independiente, licencia y enlaces rápidos.

---

## Fase 2: Motor Editorial MDX y Componentes de Archivo `[P0]`
*Objetivo: Poder renderizar artículos históricos con rigor académico, citas verificables y protección de contenido sensible.*

- [ ] **[DEV]** Configurar pipeline MDX (`next-mdx-remote` o `@next/mdx`) con `gray-matter`, `remark-gfm` (tablas y notas al pie) y validación de frontmatter.
- [ ] **[DEV]** Desarrollar componente `<PrimarySourceQuote />` (ficha azul archivística con autor, fecha, código de archivo y enlace externo).
- [ ] **[DEV]** Desarrollar componente `<SensitiveImage />` con filtro `blur-xl`, banner de advertencia de contenido sensible y pie de foto obligatorio (procedencia + licencia).
- [ ] **[DEV]** Desarrollar componente `<EditorialNote />` para separar hechos documentados de debates historiográficos.
- [ ] **[DEV]** Crear plantilla de vista de artículo (`/[lang]/[categoria]/[slug]`) con grilla de 3 columnas (TOC lateral izquierdo sticky + lectura central `65ch` + metadatos).
- [ ] **[DEV]** Implementar sistema de *fallback* de idioma: si un artículo no existe en el idioma activo, mostrar la versión disponible con un banner informativo de estado de traducción.

---

## Fase 3: Páginas Core y Lanzamiento MVP `[P1]`
*Objetivo: Publicar la primera versión funcional con el manifiesto, los ejes temáticos y el directorio de fuentes.*

- [ ] **[DEV]** Maquetar página de **Inicio** (`/[lang]`) integrando el manifiesto oficial de `proyecto_maestro.md` y tarjetas de acceso a los 6 ejes temáticos.
- [ ] **[EDIT]** Revisar y aprobar las traducciones oficiales del manifiesto en inglés, chino, coreano y japonés.
- [ ] **[DEV]** Crear página de **Biblioteca** (`/[lang]/biblioteca`) alimentada por `bibliografia.json`, con filtros por eje temático (*Nankín, Unidad 731, Corea colonial*) y tipo de fuente.
- [ ] **[DEV]** Migrar los enlaces de `fuentes_y_bibliografia.md` al esquema estructurado `bibliografia.json`.
- [ ] **[DEV]** Crear páginas índice para cada eje temático (`/[lang]/[categoria]`) con introducción editorial y listado de artículos.
- [ ] **[DEV]** Configurar metadatos SEO dinámicos (`generateMetadata`), etiquetas `hreflang` para los 5 idiomas y `sitemap.xml`.
- [ ] **[DEV]** Desplegar entorno de producción en Vercel conectado al repositorio de GitHub.

---

## Fase 4: Producción de Contenido Histórico (Por Ejes) `[P1 - P2]`
*Objetivo: Poblar progresivamente las secciones temáticas respetando los criterios editoriales.*

- [ ] **[EDIT]** **Eje A (Historia cultural):** Redactar artículo introductorio sobre transmisión de escritura, budismo y artes desde China y Corea hacia Japón.
- [ ] **[EDIT]** **Eje B (Colonialismo):** Compilar documentos iniciales y cronología del dominio colonial japonés en Corea.
- [ ] **[EDIT]** **Eje C (Nankín, 1937-1938):** Redactar dossier basado en informes de la Zona de Seguridad y archivos de Yale Divinity Library.
- [ ] **[EDIT]** **Eje D (Unidad 731):** Redactar síntesis historiográfica basada en estudios académicos revisados.
- [ ] **[EDIT]** **Eje E (Mujeres sometidas a explotación sexual):** Redactar marco histórico y testimonios con tratamiento digno y terminología verificada.
- [ ] **[EDIT]** **Eje F (Memoria y educación):** Documentar controversias sobre libros escolares y debates contemporáneos.
- [ ] **[DEV]** Formatear y subir cada artículo aprobado a `content/[lang]/...` verificando notas al pie y fuentes.

---

## Fase 5: Gestión de Archivos Visuales y Derechos `[P2]`
*Objetivo: Incorporar material gráfico verificando estrictamente la propiedad intelectual.*

- [ ] **[EDIT]** Solicitar permisos de reproducción a **Yale Divinity Library** (y otros archivos) para fotografías históricas específicas.
- [ ] **[DEV]** Configurar almacenamiento de imágenes optimizadas (ej. Cloudinary o carpeta `public/archivos` con marcas de agua/atribución si corresponde).
- [ ] **[EDIT]** Crear fichas técnicas (`autor, fecha, archivo, licencia`) para cada imagen aprobada antes de su publicación.

---

## Fase 6: Evolución y Escalabilidad `[P3]`
*Objetivo: Reducir la carga operativa manual cuando crezca el volumen de artículos y traductores.*

- [ ] **[DEV]** Implementar buscador global instantáneo en el cliente (ej. con `Pagefind` o `Fuse.js`) que indexe los 5 idiomas.
- [ ] **[DEV]** Desarrollar **Línea de Tiempo Interactiva** transversal que conecte eventos de los 6 ejes históricos.
- [ ] **[DEV]** Evaluar e integrar un editor visual basado en Git (como **Keystatic** o **TinaCMS**) o migrar a **Sanity** si el equipo editorial necesita autonomía para publicar sin pasar por el desarrollador.
- [ ] **[DEV]** Añadir modo oscuro opcional (`bg-obsidian`) con interruptor accesible en el header.