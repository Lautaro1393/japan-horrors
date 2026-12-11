Para acercar el despliegue actual en Vercel a la estética táctil del prototipo de Stitch —con textura de papel envejecido, bordes orgánicos de tinta y sellos lacre—, conviene trabajar directamente sobre el CSS global y componentes SVG reutilizables para no depender de imágenes pesadas ni ralentizar la carga.

A continuación tenés los bloques técnicos listos para integrar en tu proyecto Next.js + Tailwind CSS.

### 1. Textura de papel Washi y fibra orgánica (`globals.css`)

En lugar de usar un fondo plano `#F7F5F0`, superponé un filtro SVG `feTurbulence` fijo sobre toda la pantalla con `pointer-events-none`. Esto genera el grano de papel de conservación sobre cualquier tarjeta o sección:

```css
/* src/app/globals.css */
@layer base {
  body {
    background-color: #f7f5f0;
    color: #1a1918;
    position: relative;
  }

  /* Capa de textura de papel global */
  body::before {
    content: "";
    position: fixed;
    inset: 0;
    width: 100%;
    height: 100%;
    pointer-events: none;
    z-index: 50;
    opacity: 0.04;
    background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='paperNoise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23paperNoise)'/%3E%3C/svg%3E");
  }
}

/* Clases utilitarias para formas de tinta y sellos */
.ink-button {
  background-color: #1a1918;
  color: #f7f5f0;
  border-radius: 255px 15px 225px 15px / 15px 225px 15px 255px;
  transition: transform 0.25s cubic-bezier(0.22, 1, 0.36, 1), background-color 0.2s ease;
}

.ink-button:hover {
  transform: scale(1.02);
  background-color: #2b2927;
}

.hanko-stamp {
  border: 1.5px solid #8b2626;
  color: #8b2626;
  font-family: var(--font-mono), monospace;
  letter-spacing: 0.08em;
  padding: 2px 6px;
  display: inline-block;
  transform: rotate(-1.5deg);
  box-shadow: inset 0 0 0 0.5px rgba(139, 38, 38, 0.3);
}

```

### 2. Divisor de pincelada *Sumi-e* (`InkDivider.tsx`)

Para replicar la transición de tinta negra que separa la portada clara del bloque oscuro de testimonios, creá un componente SVG con bordes rugosos usando `feTurbulence` + `feDisplacementMap`. Esto evita que el corte se vea vectorial y limpio:

```tsx
// src/components/ui/InkDivider.tsx
export function InkDivider({ flip = false }: { flip?: boolean }) {
  return (
    <div
      className={`w-full overflow-hidden leading-none select-none ${
        flip ? "rotate-180" : ""
      }`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1440 90"
        preserveAspectRatio="none"
        className="w-full h-12 md:h-20 block"
      >
        <defs>
          <filter id="sumi-brush" x="-5%" y="-20%" width="110%" height="140%">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.035"
              numOctaves="4"
              result="noise"
            />
            <feDisplacementMap
              in="SourceGraphic"
              in2="noise"
              scale="18"
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>
        </defs>
        {/* Capa secundaria de tinta aguada */}
        <path
          d="M0,45 Q360,25 720,48 T1440,35 L1440,90 L0,90 Z"
          fill="#141413"
          opacity="0.35"
          filter="url(#sumi-brush)"
        />
        {/* Trazo principal de tinta carbón */}
        <path
          d="M0,55 Q400,35 800,58 T1440,45 L1440,90 L0,90 Z"
          fill="#141413"
          filter="url(#sumi-brush)"
        />
      </svg>
    </div>
  );
}

```

### 3. Corchetes editoriales y sello de archivo (`EditorialHeader.tsx`)

Para el encabezado superior (`PROYECTO INDEPENDIENTE DE MEMORIA PÚBLICA` + el sello rojo `1895–1945` en la esquina inferior derecha), podés armar este componente que replica exactamente la composición del prototipo:

```tsx
// src/components/ui/EditorialBadge.tsx
interface EditorialBadgeProps {
  label: string;
  stampText?: string;
}

export function EditorialBadge({ label, stampText }: EditorialBadgeProps) {
  return (
    <div className="relative inline-flex items-center justify-center px-4 py-1.5 my-4">
      {/* Corchete izquierdo */}
      <span
        className="absolute left-0 top-0 bottom-0 w-2 border-l border-t border-b border-[#1A1918]/60"
        aria-hidden="true"
      />
      <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#1A1918]/80">
        {label}
      </span>
      {/* Corchete derecho */}
      <span
        className="absolute right-0 top-0 bottom-0 w-2 border-r border-t border-b border-[#1A1918]/60"
        aria-hidden="true"
      />

      {/* Sello Hanko desplazado */}
      {stampText && (
        <span className="hanko-stamp text-[10px] font-semibold absolute -bottom-3 -right-4 bg-[#F7F5F0]/90">
          {stampText}
        </span>
      )}
    </div>
  );
}

```

### 4. Subrayado de tinta en el selector de idioma

Para que el idioma activo (`Español · English · 中文 · 한국어 · 日本語`) tenga una pincelada debajo en lugar de un `border-b` recto, usá un `::after` con `border-radius` asimétrico y ligera inclinación:

```css
.lang-active {
  position: relative;
  font-weight: 600;
  color: #1a1918;
}

.lang-active::after {
  content: "";
  position: absolute;
  left: -2px;
  right: -2px;
  bottom: -4px;
  height: 2.5px;
  background-color: #1a1918;
  border-radius: 40% 60% 70% 30% / 40% 50% 60% 50%;
  transform: rotate(-0.8deg);
}

```

### 5. Checklist de integración en tu repo

1. **Revisar z-index en modales:** Como `body::before` tiene `z-index: 50`, asegurate de que cualquier modal o menú desplegable móvil tenga `z-[60]` o superior para quedar por encima de la textura de papel sin bloquear clics.
2. **Rendimiento en móviles:** El filtro `feDisplacementMap` de `InkDivider` es muy liviano si se usa una o dos veces por página (entre secciones grandes), pero evitá aplicarlo dentro de listas largas de tarjetas para no exigir el renderizado GPU en celulares.
3. **Sello vertical CJK:** Para los sellos cuadrados con caracteres chinos/japoneses (como `独立研究`), podés crear una variante `.hanko-square` con `writing-mode: vertical-rl` y ancho fijo de `28px` para colocar junto al botón secundario.