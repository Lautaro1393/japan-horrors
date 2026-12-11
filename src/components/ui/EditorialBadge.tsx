interface EditorialBadgeProps {
  label: string;
  stampText?: string;
}

export function EditorialBadge({ label, stampText }: EditorialBadgeProps) {
  return (
    <div className="editorial-badge">
      <span
        className="editorial-badge__bracket editorial-badge__bracket--left"
        aria-hidden="true"
      />
      <span className="editorial-badge__label">{label}</span>
      <span
        className="editorial-badge__bracket editorial-badge__bracket--right"
        aria-hidden="true"
      />
      {stampText ? (
        <span className="stamp stamp--badge">{stampText}</span>
      ) : null}
    </div>
  );
}
