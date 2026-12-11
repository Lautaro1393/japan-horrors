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