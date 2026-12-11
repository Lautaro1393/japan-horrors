"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { isLocale, type Locale } from "@/lib/i18n";
import { getDictionary } from "@/lib/i18n-dictionary";

export function NotFoundContent() {
  const pathname = usePathname() ?? "/es";
  const segment = pathname.split("/")[1] ?? "es";
  const lang: Locale = isLocale(segment) ? segment : "es";
  const dict = getDictionary(lang);

  return (
    <div className="wrap not-found">
      <div className="mono">404</div>
      <h1>{dict.notFound.title}</h1>
      <p>{dict.notFound.body}</p>
      <div className="home-actions">
        <Link className="btn-primary" href={`/${lang}`}>
          {dict.notFound.home} →
        </Link>
        <Link className="btn-secondary" href={`/${lang}/biblioteca`}>
          {dict.notFound.library}
        </Link>
      </div>
    </div>
  );
}
