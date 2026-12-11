import Link from "next/link";
import type { Locale } from "@/lib/i18n";
import { getDictionary } from "@/lib/i18n-dictionary";

export function TranslationBanner({ lang }: { lang: Locale }) {
  if (lang === "es") return null;
  const dict = getDictionary(lang);

  return (
    <div className="i18n-banner">
      <span>{dict.common.translationBanner}</span>
      <Link href="/es">Ver en español</Link>
    </div>
  );
}
