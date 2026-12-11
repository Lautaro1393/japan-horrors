import type { ReactNode } from "react";
import type { Locale } from "@/lib/i18n";
import { getDictionary } from "@/lib/i18n-dictionary";

export function EditorialNote({
  children,
  locale = "es",
}: {
  children: ReactNode;
  locale?: Locale;
}) {
  const dict = getDictionary(locale);

  return (
    <aside className="editorial-note">
      <div className="editorial-note__label">{dict.editorialNote.label}</div>
      <div className="editorial-note__body">{children}</div>
    </aside>
  );
}
