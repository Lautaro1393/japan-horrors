import Link from "next/link";
import type { Locale } from "@/lib/i18n";
import { getDictionary } from "@/lib/i18n-dictionary";
import { LanguageSwitcher } from "./LanguageSwitcher";

export function Header({ lang }: { lang: Locale }) {
  const dict = getDictionary(lang);

  return (
    <header className="site-header">
      <div className="wrap header-inner">
        <Link className="brand" href={`/${lang}`}>
          {dict.brand}{" "}
          <span className="hanko" aria-hidden="true">
            史
          </span>
        </Link>
        <nav className="site-nav" aria-label={dict.nav.sections}>
          <Link href={`/${lang}`}>{dict.nav.home}</Link>
          <Link href={`/${lang}#ejes`}>{dict.nav.axes}</Link>
          <Link href={`/${lang}/biblioteca`}>{dict.nav.library}</Link>
        </nav>
        <LanguageSwitcher current={lang} label={dict.nav.languages} />
      </div>
    </header>
  );
}
