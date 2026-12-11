"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { Locale } from "@/lib/i18n";
import { getDictionary } from "@/lib/i18n-dictionary";

export function TranslationBanner({ lang }: { lang: Locale }) {
  const pathname = usePathname() ?? `/${lang}`;

  if (lang === "es") return null;
  const dict = getDictionary(lang);
  const segments = pathname.split("/");
  segments[1] = "es";
  const href = segments.join("/") || "/es";

  return (
    <div className="i18n-banner">
      <span>{dict.common.translationBanner}</span>
      <Link href={href}>Ver en español</Link>
    </div>
  );
}
