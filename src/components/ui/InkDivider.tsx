export function InkDivider({
  flip = false,
  filterId,
}: {
  flip?: boolean;
  filterId: string;
}) {
  return (
    <div
      className={`ink-divider${flip ? " ink-divider--flip" : ""}`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1440 90"
        preserveAspectRatio="none"
        className="ink-divider__svg"
      >
        <defs>
          <filter
            id={filterId}
            x="-5%"
            y="-20%"
            width="110%"
            height="140%"
          >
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
        <path
          className="ink-divider__wash"
          d="M0,45 Q360,25 720,48 T1440,35 L1440,140 L0,140 Z"
          opacity="0.35"
          filter={`url(#${filterId})`}
        />
        <path
          className="ink-divider__ink"
          d="M0,55 Q400,35 800,58 T1440,45 L1440,140 L0,140 Z"
          filter={`url(#${filterId})`}
        />
      </svg>
    </div>
  );
}
