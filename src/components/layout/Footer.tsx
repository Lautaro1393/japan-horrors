import Link from "next/link";
import type { Locale } from "@/lib/i18n";
import { getDictionary } from "@/lib/i18n-dictionary";
import { getProject } from "@/lib/project";

export function Footer({ lang }: { lang: Locale }) {
  const { titles } = getProject();
  const dict = getDictionary(lang);

  return (
    <footer className="site-footer">
      <div className="wrap footer-inner">
        <div className="footer-brand">
          <div className="footer-seal" aria-hidden="true">
            史
          </div>
          <p>
            <strong lang={lang !== "es" ? lang : undefined}>
              {titles[lang]}
            </strong>
            <br />
            {dict.footer.description}
            <br />
            {dict.footer.languages}
          </p>
        </div>
        <div className="footer-meta">
          ES · EN · 中文 · 한국어 · 日本語
          <br />
          <Link href={`/${lang}/biblioteca`}>{dict.footer.library}</Link> ·{" "}
          <Link href={`/${lang}/metodologia`}>{dict.footer.methodology}</Link> ·
          MIT
          <br />
          © 2026
        </div>
      </div>
    </footer>
  );
}
