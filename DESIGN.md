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



# DESIGN.md — Sistema de Diseño e Identidad Visual (v2.0 — Estética de Archivo Táctil)
**Proyecto:** La historia que Japón no debe ocultar  
**Concepto Visual:** *Archivo Documental Táctil, Tinta Sumi-e y Memoria Sobria*  
**Tono:** Riguroso, académico, material y respetuoso, sin caer en el sensacionalismo.

---

## 1. Evolución Visual y Materialidad
Para evitar una apariencia web genérica, la interfaz incorpora imperfecciones orgánicas inspiradas en documentos históricos de archivo y encuadernación tradicional de Asia Oriental:
1. **Textura de Papel Washi / Algodón (`paper-grain`):** El fondo color hueso (`#F7F5F0`) lleva una textura sutil de fibra de papel mediante un overlay SVG (`feTurbulence`) o patrón repetible de baja opacidad (`opacity: 0.035`), evitando superficies digitales planas.
2. **Trazos de Tinta Orgánica (*Sumi-e*):** Los botones principales, estados activos y separadores de sección abandonan los bordes rectos perfectos para adoptar siluetas sutilmente irregulares (`border-radius` asimétrico o máscaras SVG de pincelada).
3. **Sellos de Archivo (*Hanko / Hanko-style Stamps*):** Los metadatos críticos, fechas clave y certificaciones de investigación se presentan como pequeños sellos rectangulares o circulares con borde fino (`1px`) en rojo lacre (`#8B2626`).

---

## 2. Tokens de Color y Texturas

### Superficies y Papel
- **Fondo Papel Base (`bg-paper`):** `#F7F5F0` + capa de ruido/fibra de papel.
- **Superficie Tarjeta (`bg-surface`):** `#EFECE6` (cartulina de archivo con sutil sombra interna).
- **Sección Oscura / Contraste (`bg-obsidian`):** `#141413` (utilizada para testimonios y galerías documentales, conectada al papel claro mediante un divisor SVG de pincelada de tinta negra).

### Acentos y Sellos
- **Rojo Sello / Lacre (`accent-seal`):** `#8B2626`
  - *Uso:* Sellos rectangulares de archivo (ej. `1895–1945`, `独立研究`), puntos de estado en fichas visuales y subrayados de énfasis.
- **Tinta Carbón (`text-ink`):** `#1A1918` (tinta principal para títulos y botones primarios).
- **Tinta Archivística (`accent-archival`):** `#233D4D` (enlaces a fuentes primarias y signaturas).

---

## 3. Componentes Distintivos (Implementación CSS / Tailwind)

### A. Botón Primario con Forma de Tinta
En lugar de un rectángulo estándar, el botón principal simula un trazo de tinta sólido con bordes orgánicos:
- **Fondo:** `#1A1918` con texto `#F7F5F0`.
- **Forma:** `border-radius: 255px 15px 225px 15px / 15px 225px 15px 255px;` (genera una leve irregularidad artesanal en los bordes).
- **Hover / Interacción:** Transición suave (`250ms ease-out`) que expande ligeramente el trazo (`scale-[1.02]`) y desplaza la flecha direccional (`translate-x-1`).

### B. Botón Secundario de Archivo (Tipo Sello)
- **Borde:** `1px solid #1A1918` con esquinas ligeramente extendidas (efecto *crop marks* o marcas de corte editorial en las esquinas).
- **Hover:** Relleno sutil con tinta diluida (`bg-[#1A1918]/5`).

### C. Corchetes Editoriales (`EditorialBracket`)
Para encabezados de sección o subtítulos institucionales (ej. `[ PROYECTO INDEPENDIENTE DE MEMORIA PÚBLICA ]`), utilizar pseudo-elementos `::before` y `::after` con corchetes finos que enmarcan el texto en `font-mono` (`11px`, `tracking-[0.15em]`).

### D. Divisor de Tinta entre Secciones (`InkDivider`)
- Separador SVG full-width con textura de pincel seco en los bordes para transicionar entre el fondo claro (`#F7F5F0`) y bloques oscuros (`#141413`) o pie de página.

### E. Ficha Fotográfica tipo Cartulina Archivística
- Marco de cartulina clara (`#EFECE6`) con un margen inferior más ancho estilo ficha catalográfica.
- Al pie de la imagen, en `font-mono` (`10px`), se imprime la procedencia y código: `ARCHIVO MEMORIAL · FOTOGRAFÍA DOCUMENTAL · [REF: YALE-DIV-1937]`.
- **Estado Velado (Contenido Sensible):** Filtro `backdrop-blur-md` con grano fotográfico superpuesto; al hacer clic, se revela con una transición de opacidad suave (`duration-500`) sin cambios bruscos.

---

## 4. Micro-interacciones y Animaciones
Las animaciones deben sentirse como el asentamiento de tinta sobre papel (rápidas al inicio, desaceleración suave al final, sin rebotes elásticos):
- **Curva de animación global:** `cubic-bezier(0.22, 1, 0.36, 1)`.
- **Aparición de textos y citas:** `fade-up` sutil (`translateY(12px)` a `0`, `600ms`) activado por scroll (`IntersectionObserver` o `framer-motion`).
- **Selector de idioma:** El idioma activo se marca con un subrayado tipo pincelada (`h-[2px]` en `#1A1918` con extremos irregulares) que se desliza al cambiar de lengua.
- **Sellos Hanko:** Al entrar en pantalla, los sellos rojos hacen un asentamiento sutil (`scale(1.08)` a `scale(1)` con cambio de opacidad de `0` a `0.9` en `400ms`), simulando el estampado sobre el papel.