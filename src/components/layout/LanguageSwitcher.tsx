"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { localeNames, locales } from "@/lib/i18n";

export function LanguageSwitcher({
  current,
  label,
}: {
  current: string;
  label: string;
}) {
  const pathname = usePathname() ?? `/${current}`;
  const segments = pathname.split("/");

  return (
    <div className="langs" aria-label={label}>
      {locales.map((lang, index) => {
        const target = [...segments];
        target[1] = lang;
        const href = target.join("/") || `/${lang}`;
        return (
          <span key={lang}>
            {index > 0 ? <i aria-hidden="true">·</i> : null}
            <Link
              href={href}
              lang={lang}
              className={lang === current ? "on" : undefined}
              aria-current={lang === current ? "page" : undefined}
            >
              {localeNames[lang]}
            </Link>
          </span>
        );
      })}
    </div>
  );
}
