# Diseño — Archivo Documental Táctil

**Concepto visual:** archivo documental táctil, tinta sumi-e y memoria sobria.
**Tono:** riguroso, académico, material y respetuoso; sin sensacionalismo ni amarillismo.
**Referencia:** [`referencias_visuales/inicio-mockup.jpeg`](referencias_visuales/inicio-mockup.jpeg) (mockup de la página de inicio).

## 1. Principios

1. **Materialidad de archivo.** La interfaz evoca papel de conservación, fichas catalográficas y tipografía editorial clásica; evita estéticas corporativas o agresivas.
2. **Dignidad y contención.** Al tratar crímenes de guerra y testimonios de sobrevivientes, el diseño prioriza la calma visual, el espacio en blanco generoso y el control del usuario sobre las imágenes crudas.
3. **Equidad multilingüe (CJK + latino).** La jerarquía y los pesos tipográficos se ven igual de equilibrados en español e inglés que en chino, coreano y japonés.
4. **Textura de papel washi.** El fondo hueso lleva una textura sutil de fibra (`feTurbulence` en SVG o patrón repetible, `opacity: 0.035`), para evitar superficies digitales planas.
5. **Trazos de tinta orgánica (sumi-e).** Botones primarios, estados activos y separadores abandonan el rectángulo perfecto: radio asimétrico o máscaras SVG de pincelada.
6. **Sellos de archivo (hanko).** Metadatos críticos, fechas clave y certificaciones se presentan como sellos rectangulares o circulares de borde fino (`1px`) en rojo lacre.

## 2. Color y superficies

### Claro (por defecto, lectura prolongada)

| Token | Valor | Uso |
|---|---|---|
| `bg-paper` | `#F7F5F0` | fondo principal, con textura de papel |
| `bg-surface` | `#EFECE6` | tarjetas y fichas |
| `border-archive` | `#D6D1C7` | bordes y divisores de `1px` |
| `text-ink` | `#1A1918` | texto principal |
| `text-muted` | `#57534E` | metadatos y texto secundario |

### Oscuro (testimonios y galerías)

| Token | Valor |
|---|---|
| `bg-obsidian` | `#141413` |
| `bg-charcoal` | `#1E1D1B` |
| `text-parchment` | `#E6E4DF` |

### Acentos semánticos (uso medido)

| Token | Valor | Uso |
|---|---|---|
| `accent-seal` | `#8B2626` | sellos, etiquetas de contenido sensible, líneas de tiempo y subrayados; nunca como fondo de pantalla completo |
| `accent-archival` | `#233D4D` | enlaces, citas y badges de fuentes primarias |
| `status-verified` | `#2D5A27` | traducciones revisadas |

## 3. Tipografía

Familia **Google Noto** como columna vertebral, para que no haya saltos de grosor al alternar latino y CJK.

- **Títulos y citas (`font-serif`):** Noto Serif; Noto Serif SC / KR / JP. Interlineado ajustado (`leading-tight`) y tracking levemente negativo en títulos grandes.
- **Cuerpo y navegación (`font-sans`):** Noto Sans (o Inter); Noto Sans SC / KR / JP. Ancho de lectura entre `65ch` y `72ch`; `leading-relaxed` (`1.75` en bloques CJK).
- **Metadatos, fechas y códigos (`font-mono`):** JetBrains Mono o IBM Plex Mono, para `1937-12-13`, `[REF: YALE-DIV-04]`, estado de derechos y paginación.

## 4. Layout y grilla

### Artículo (desktop)

Grilla asimétrica de 12 columnas, ancho máximo `1280px`:

- **Izquierda (3 cols, sticky):** índice del artículo, metadatos rápidos (fecha, eje, estado de traducción) y fuentes primarias citadas.
- **Centro (7 cols):** cuerpo editorial con tipografía amplia y notas intercaladas.
- **Derecha (2 cols):** notas al margen y referencias rápidas en pantallas grandes.

### Header

- Barra superior limpia con el título en el idioma activo y, debajo en escala menor, el subtítulo institucional.
- Selector de idioma siempre accesible, cada lengua en su nombre nativo: `Español` · `English` · `中文` · `한국어` · `日本語`.

## 5. Componentes

### Ficha de documento / fuente primaria

- Borde izquierdo sólido de `3px` en `accent-archival`, fondo `bg-surface`.
- Encabezado en `font-mono` de `12px`, mayúsculas, con archivo de procedencia y signatura.
- Cuerpo de la cita en `font-serif` itálica.

### Advertencia de contenido sensible

- Banner sobrio con borde de `1px` en `accent-seal`.
- Texto informativo, sin morbo: «Este documento contiene descripciones históricas de violencia de guerra y crímenes contra la humanidad.»
- En fotografías: desenfoque total (`backdrop-blur-xl`), icono de ojo tachado y acción explícita para revelar.

### Tarjetas de biblioteca

- Ficha bibliotecaria clásica: borde superior de `2px` sólido `#1A1918`, etiqueta de categoría en píldora rectangular (`rounded-sm`), título, nota de alcance y enlace externo con `↗`.

### Botón primario con forma de tinta

- Fondo `#1A1918`, texto `#F7F5F0`.
- `border-radius: 255px 15px 225px 15px / 15px 225px 15px 255px`.
- Hover: `250ms ease-out`, `scale-[1.02]` y desplazamiento de la flecha (`translate-x-1`).

### Botón secundario de archivo (tipo sello)

- Borde `1px solid #1A1918` con esquinas extendidas (marcas de corte).
- Hover: relleno con tinta diluida (`bg-[#1A1918]/5`).

### Corchetes editoriales (`EditorialBracket`)

- Encabezados y subtítulos institucionales como `[ PROYECTO INDEPENDIENTE DE MEMORIA PÚBLICA ]`, con `::before` y `::after` en `font-mono` (`11px`, `tracking-[0.15em]`).

### Divisor de tinta (`InkDivider`)

- SVG full-width con textura de pincel seco en los bordes, para pasar del papel claro (`#F7F5F0`) a bloques oscuros (`#141413`) o al pie.

### Ficha fotográfica tipo cartulina

- Marco de cartulina clara (`#EFECE6`) con margen inferior ancho, estilo ficha catalográfica.
- Al pie, en `font-mono` (`10px`): `ARCHIVO MEMORIAL · FOTOGRAFÍA DOCUMENTAL · [REF: YALE-DIV-1937]`.
- Estado velado: `backdrop-blur-md` con grano; al hacer clic se revela con opacidad suave (`duration-500`).

## 6. Micro-interacciones

Las animaciones se sienten como tinta asentándose en el papel: rápidas al inicio, desaceleración suave, sin rebotes elásticos.

- **Curva global:** `cubic-bezier(0.22, 1, 0.36, 1)`.
- **Aparición de textos y citas:** `fade-up` sutil (`translateY(12px)` a `0`, `600ms`) por scroll (`IntersectionObserver` o `framer-motion`).
- **Selector de idioma:** el idioma activo lleva un subrayado tipo pincelada (`h-[2px]` en `#1A1918`, extremos irregulares) que se desliza al cambiar de lengua.
- **Sellos hanko:** al entrar en pantalla, `scale(1.08)` a `scale(1)` y opacidad `0` a `0.9` en `400ms`, como un estampado.

## 7. Capa táctil implementada

- **Textura:** `body::before` con `feTurbulence`, `opacity: 0.04`, `z-index: 9999`, `pointer-events: none`. Cubre header, contenido y footer.
- **Botón primario:** `border-radius` de tinta, `hover` con `#2B2927` y `cubic-bezier(0.22, 1, 0.36, 1)`.
- **Botón secundario:** marcas de corte en las cuatro esquinas.
- **Sellos:** `.stamp` rectangular con borde lacre; `.hanko` cuadrado para la marca. No hay una tercera variante.
- **`EditorialBadge`:** `src/components/ui/EditorialBadge.tsx`; corchetes decorativos y sello. Home: `1895–1945`. Artículo y eje: período del eje.
- **Subrayado de idioma:** `.langs a.on::after` con pincelada irregular.
- **`InkDivider`:** `src/components/ui/InkDivider.tsx`; una instancia en el layout, `filterId` único, transición de papel a tinta sobre el footer.
