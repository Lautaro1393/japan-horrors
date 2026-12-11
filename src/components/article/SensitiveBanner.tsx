export function SensitiveBanner() {
  return (
    <div className="sensitive">
      <span className="glyph" aria-hidden="true">
        !
      </span>
      <div>
        <div className="label">Contenido sensible</div>
        <p>
          Este documento contiene descripciones históricas de violencia de
          guerra y crímenes contra la humanidad. Se presenta con fines de
          investigación y memoria pública.
        </p>
      </div>
    </div>
  );
}
