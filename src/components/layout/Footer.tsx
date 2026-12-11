import Link from "next/link";
import type { Locale } from "@/lib/i18n";
import { getProject } from "@/lib/project";

export function Footer({ lang }: { lang: Locale }) {
  const { titles } = getProject();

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
            Proyecto independiente de investigación histórica y memoria pública.
            <br />
            Publicación en español, inglés, chino, coreano y japonés.
          </p>
        </div>
        <div className="footer-meta">
          ES · EN · 中文 · 한국어 · 日本語
          <br />
          <Link href={`/${lang}/biblioteca`}>Biblioteca</Link> ·{" "}
          <Link href={`/${lang}/metodologia`}>Metodología</Link> · MIT
          <br />
          © 2026
        </div>
      </div>
    </footer>
  );
}
