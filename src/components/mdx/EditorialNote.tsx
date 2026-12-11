import type { ReactNode } from "react";

export function EditorialNote({ children }: { children: ReactNode }) {
  return (
    <aside className="editorial-note">
      <div className="editorial-note__label">Nota editorial</div>
      <div className="editorial-note__body">{children}</div>
    </aside>
  );
}
