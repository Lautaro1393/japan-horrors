import type { Dictionary } from "@/lib/i18n-dictionary";

export function SensitiveBanner({ dict }: { dict: Dictionary }) {
  return (
    <div className="sensitive">
      <span className="glyph" aria-hidden="true">
        !
      </span>
      <div>
        <div className="label">{dict.sensitive.label}</div>
        <p>{dict.sensitive.body}</p>
      </div>
    </div>
  );
}
