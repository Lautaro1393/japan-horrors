
---

### `SPEC.md`

```markdown
# SPEC.md — Especificación Técnica y Funcional
**Proyecto:** La historia que Japón no debe ocultar  
**Tipo:** Plataforma web multilingüe de investigación histórica, documentación y memoria pública.  
**Autoría:** Proyecto independiente (sin nombre personal).  
**Idiomas soportados:** Español (`es`), Inglés (`en`), Chino Simplificado (`zh`), Coreano (`ko`), Japonés (`ja`).

---

## 1. Stack Tecnológico
- **Framework:** Next.js (App Router, SSG/ISR para rendimiento máximo y SEO multilingüe).
- **Lenguaje:** TypeScript (strict mode).
- **Estilos:** Tailwind CSS.
- **Contenido:** MDX local (`next-mdx-remote` o `@next/mdx` + `gray-matter` + `rehype`/`remark` plugins para notas al pie y tablas).
- **Internacionalización (`i18n`):** Enrutamiento basado en subrutas (`/es`, `/en`, `/zh`, `/ko`, `/ja`) con diccionarios JSON para la UI y carpetas separadas para el contenido MDX.
- **Despliegue:** Vercel (CI/CD automático desde GitHub).

---

## 2. Arquitectura de Carpetas Propuesta

```text
/
├── content/
│   ├── es/                  # Artículos MDX en español
│   │   ├── historia-cultural/
│   │   ├── colonialismo/
│   │   ├── nankin/
│   │   ├── unidad-731/
│   │   ├── mujeres-de-consuelo/
│   │   ├── historia-y-educacion/
│   │   └── japon-contemporaneo/
│   ├── en/                  # Réplica exacta de estructura por idioma
│   ├── zh/
│   ├── ko/
│   ├── ja/
│   └── data/
│       └── bibliografia.json # Base estructurada de fuentes y archivos (para /biblioteca)
├── src/
│   ├── app/
│   │   └── [lang]/
│   │       ├── layout.tsx
│   │       ├── page.tsx                 # 1. Inicio (Manifiesto + Destacados)
│   │       ├── [categoria]/
│   │       │   ├── page.tsx             # Índice de eje temático
│   │       │   └── [slug]/page.tsx      # Vista de artículo histórico
│   │       └── biblioteca/
│   │           └── page.tsx             # 9. Directorio filtrable de fuentes y metodología
│   ├── components/
│   │   ├── layout/          # Header, LanguageSwitcher, Footer, Navigation
│   │   ├── mdx/             # Componentes custom incrustables en los textos
│   │   └── ui/              # Badges de estado, filtros, modales
│   ├── dictionaries/        # Textos de interfaz (es.json, en.json, zh.json, ko.json, ja.json)
│   └── lib/
│       ├── mdx.ts           # Lectura, parseo de frontmatter y validación de esquemas
│       └── i18n.ts          # Configuración de locales y fallbacks
├── SPEC.md
└── DESIGN.md

```

---

## 3. Esquema de Datos (Frontmatter MDX)

Todo archivo `.mdx` debe incluir obligatoriamente este encabezado YAML para garantizar el rigor editorial y archivístico:

```yaml
---
title: "Título del artículo"
subtitle: "Bajada o contexto breve"
category: "nankin" # Valores: historia-cultural | colonialismo | nankin | unidad-731 | mujeres-de-consuelo | historia-y-educacion | japon-contemporaneo
datePublished: "2026-12-15"
lastUpdated: "2026-12-15"
translationStatus: "verified" # Valores: original | verified | in_review | machine_draft
translationReviewer: "Iniciales o institución (opcional)"
sensitiveContent: true # Activa banner de advertencia antes de leer
summary: "Resumen ejecutivo de 2-3 líneas para tarjetas y metadatos SEO."
archivalSources:
  - name: "The Nanking Massacre Project – Yale Divinity Library"
    code: "YALE-DIV-1937"
    url: "[https://adhoc.yalepages.org/Collections/Nanking/index.html](https://adhoc.yalepages.org/Collections/Nanking/index.html)"
---

```

---

## 4. Componentes MDX Personalizados (Core Editorial)

Para cumplir con los criterios editoriales del proyecto, el motor MDX inyectará los siguientes componentes:

1. **`<PrimarySourceQuote />`**: Bloque de cita de documento histórico. Muestra el texto citado junto con autor, fecha exacta, archivo de procedencia y enlace a la fuente primaria.
2. **`<SensitiveImage />`**: Contenedor de fotografía histórica.
* Si `sensitive={true}`, renderiza la imagen con `blur-xl` y una capa superpuesta con advertencia de contenido sensible + botón `"Mostrar documento visual"`.
* Pie de foto obligatorio con: descripción, fecha, archivo de origen y estado de derechos/licencia (nunca renderiza si falta atribución).


3. **`<EditorialNote />`**: Caja lateral o intercalada para distinguir explícitamente **consenso historiográfico / hecho documentado** frente a **debate académico o controversia contemporánea**.
4. **`<Footnote />` / Referencias**: Soporte nativo GFM (`[^1]`) estilizado para saltar suavemente a la sección de notas al pie y bibliografía al final del artículo.

---

## 5. Requerimientos Funcionales por Sección

* **1. Inicio (`/[lang]`):** Presentación del manifiesto oficial del proyecto, declaración de principios editoriales (distinción entre Estado/instituciones y población civil) y acceso directo a los 6 ejes temáticos.
* **2. a 8. Ejes Temáticos (`/[lang]/[categoria]`):** Introducción histórica del eje + listado cronológico o temático de artículos + badge visual del estado de traducción.
* **9. Biblioteca (`/[lang]/biblioteca`):** Buscador y filtro por tema (`Nankín`, `Unidad 731`, `Corea colonial`, etc.) y tipo de fuente (`Archivo digital`, `Artículo académico`, `Guía bibliotecaria`) alimentado desde `bibliografia.json`, más la sección de metodología editorial.
* **Fallback de idioma:** Si un artículo aún no está traducido al idioma seleccionado (ej. `ko`), mostrar la versión disponible (`es` o `en`) con un aviso superior claro indicando que la traducción está en proceso.

---

## 6. Criterios de Aceptación y Restricciones

* **Cero redistribución no autorizada:** No alojar imágenes de archivos externos (como Yale Divinity Library) sin verificar términos de uso; priorizar enlaces directos o fichas referenciales hasta contar con permisos.
* **Trazabilidad:** Ningún artículo puede pasar a producción sin al menos una fuente en `archivalSources` y bibliografía al pie.
* **Accesibilidad:** Contraste AAA en textos largos, navegación completa por teclado y etiquetas `lang` correctas en el HTML (`<html lang="ja">`, etc.) para lectores de pantalla y tipografía CJK.

```

---

### `DESIGN.md`

```markdown
# DESIGN.md — Sistema de Diseño e Identidad Visual
**Proyecto:** La historia que Japón no debe ocultar  
**Concepto Visual:** *Archivo Documental y Memorial Sobrio*  
**Tono:** Riguroso, académico, respetuoso, libre de sensacionalismo y amarillismo.

---

## 1. Principios Estéticos
1. **Materialidad de Archivo:** La interfaz debe evocar papel de conservación, fichas catalográficas y tipografía editorial clásica, evitando estéticas corporativas o agresivas.
2. **Dignidad y Contención:** Al tratar crímenes de guerra y testimonios de sobrevivientes, el diseño prioriza la calma visual, el espacio en blanco generoso y el control del usuario sobre imágenes crudas.
3. **Equidad Multilingüe (CJK + Latino):** La jerarquía visual y los pesos tipográficos deben verse igual de equilibrados en español/inglés que en chino, coreano y japonés.

---

## 2. Paleta de Color (Tokens CSS / Tailwind)

### Modo Claro (Por defecto — Lectura prolongada)
- **Fondo Principal (`bg-paper`):** `#F7F5F0` (Papel hueso cálido; reduce fatiga ocular frente al blanco puro).
- **Fondo Secundario / Tarjetas (`bg-surface`):** `#EFECE6` (Cartulina de archivo sutil).
- **Bordes y Divisores (`border-archive`):** `#D6D1C7` (Líneas finas de `1px` estilo ficha técnica).
- **Texto Principal (`text-ink`):** `#1A1918` (Tinta carbón profunda).
- **Texto Secundario / Metadatos (`text-muted`):** `#57534E` (Gris piedra).

### Modo Oscuro (Opcional o para secciones de testimonios/galerías)
- **Fondo Principal (`bg-obsidian`):** `#141413`
- **Superficie (`bg-charcoal`):** `#1E1D1B`
- **Texto Principal (`text-parchment`):** `#E6E4DF`

### Acentos Semánticos (Uso medido)
- **Acento Editorial / Alerta (`accent-seal`):** `#8B2626` (Rojo sello/lacre apagado. Uso exclusivo para etiquetas de contenido sensible, líneas de tiempo y subrayados editoriales; nunca como fondo de pantalla completo).
- **Acento Documental / Enlaces (`accent-archival`):** `#233D4D` (Azul tinta archivística para citas, enlaces a repositorios y badges de fuentes primarias).
- **Estado Verificado (`status-verified`):** `#2D5A27` (Verde musgo apagado para indicar traducciones revisadas).

---

## 3. Sistema Tipográfico (Soporte Global 5 Idiomas)
Se utiliza la familia **Google Noto** como columna vertebral para garantizar que no haya saltos visuales ni cambios bruscos de grosor al alternar entre alfabeto latino y sistemas CJK.

- **Títulos y Citas Históricas (`font-serif`):**
  - Latino: `Noto Serif`
  - Chino: `Noto Serif SC`
  - Coreano: `Noto Serif KR`
  - Japonés: `Noto Serif JP`
  - *Estilo:* Interlineado ajustado (`leading-tight`), tracking sutilmente negativo en títulos grandes.

- **Cuerpo de Lectura y Navegación (`font-sans`):**
  - Latino: `Noto Sans` (o `Inter`)
  - Chino: `Noto Sans SC`
  - Coreano: `Noto Sans KR`
  - Japonés: `Noto Sans JP`
  - *Estilo:* Ancho de columna óptimo de lectura entre `65ch` y `72ch`. Interlineado amplio (`leading-relaxed` / `1.75` para bloques CJK).

- **Metadatos, Fechas y Códigos de Archivo (`font-mono`):**
  - `JetBrains Mono` o `IBM Plex Mono`
  - *Uso:* Fechas (`1937-12-13`), códigos de catálogo (`[REF: YALE-DIV-04]`), estado de derechos y paginación.

---

## 4. Layout y Grilla

### Estructura de Página de Artículo (Desktop)
Grilla asimétrica de 12 columnas con ancho máximo de `1280px`:
- **Columna Izquierda (3 cols — Sticky):** Índice del artículo (Table of Contents), metadatos rápidos (fecha, eje temático, estado de traducción) y lista resumida de fuentes primarias citadas.
- **Columna Central (7 cols):** Cuerpo editorial del artículo con tipografía amplia y notas intercaladas.
- **Columna Derecha (2 cols):** Espacio reservado para notas al margen o referencias rápidas en pantallas grandes.

### Header y Selector de Idioma
- Barra superior limpia con el título del proyecto en el idioma activo y debajo (en escala menor y sutil) el subtítulo institucional.
- **Selector de idioma siempre accesible** mostrando cada lengua en su propio nombre nativo:
  `Español` · `English` · `中文` · `한국어` · `日本語`

---

## 5. Patrones de Componentes Clave

### Ficha de Documento / Fuente Primaria
- Borde izquierdo sólido de `3px` en color `accent-archival` (`#233D4D`), fondo `bg-surface` (`#EFECE6`).
- Encabezado en `font-mono` tamaño `12px` en mayúsculas con el archivo de procedencia y signatura.
- Cuerpo de la cita en `font-serif` itálica.

### Bloque de Advertencia de Contenido Sensible
- Banner sobrio con borde de `1px` en `accent-seal` (`#8B2626`).
- Texto claro e informativo (sin morbo): *"Este documento contiene descripciones históricas de violencia de guerra y crímenes contra la humanidad."*
- En fotografías sensibles: desenfoque total (`backdrop-blur-xl`), icono de ojo tachado y acción explícita del usuario para revelar.

### Tarjetas de Biblioteca (Fuentes y Bibliografía)
- Diseño tipo ficha bibliotecaria clásica: borde superior grueso (`2px` sólido `#1A1918`), etiqueta de categoría en píldora rectangular sin bordes redondeados excesivos (`rounded-sm`), título de la obra/archivo, breve nota de alcance y enlace externo con indicador `↗`.

```

---
