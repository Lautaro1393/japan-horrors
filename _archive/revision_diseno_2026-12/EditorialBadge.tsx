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