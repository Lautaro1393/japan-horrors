import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { TranslationBanner } from "@/components/layout/TranslationBanner";
import { getArticles, getSources } from "@/lib/content";
import { isLocale, type Locale } from "@/lib/i18n";
import { renderMdx } from "@/lib/mdx";
import {
  getDictionary,
  hasLocalizedDictionary,
} from "@/lib/i18n-dictionary";
import { getCriteriaSource } from "@/lib/project";
import { socialImage } from "@/lib/site";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};

  const robots =
    lang !== "es" ? { index: false, follow: true } : undefined;
  const dict = getDictionary(lang);
  const description = dict.methodology.deck;

  return {
    title: dict.methodology.title,
    description,
    ...(robots ? { robots } : {}),
    alternates: {
      canonical: `/${lang}/metodologia`,
      languages: {
        es: "/es/metodologia",
        "x-default": "/es/metodologia",
      },
    },
    openGraph: {
      type: "website",
      title: dict.methodology.title,
      description,
      url: `/${lang}/metodologia`,
      locale: lang,
      images: [socialImage],
    },
    twitter: {
      card: "summary_large_image",
      title: dict.methodology.title,
      description,
      images: [socialImage.url],
    },
  };
}

export default async function MethodologyPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();

  const dict = getDictionary(lang);
  const sources = getSources();
  const articles = getArticles();
  const source = getCriteriaSource().replace(/^\s*#\s+.*(?:\r?\n)+/, "");
  const content = await renderMdx(source, "es");

  return (
    <>
      {hasLocalizedDictionary(lang) ? null : (
        <TranslationBanner lang={lang as Locale} href="/es/metodologia" />
      )}
      <header className="wrap page-head">
        <nav
          className="breadcrumb"
          aria-label={dict.article.breadcrumbAria}
        >
          <Link href={`/${lang}`}>{dict.category.home}</Link>
          <span aria-hidden="true">/</span>
          {dict.methodology.kicker}
        </nav>
        <div className="kicker">
          <span className="line" />
          {dict.methodology.kicker}
        </div>
        <h1>{dict.methodology.title}</h1>
        <p className="deck">{dict.methodology.deck}</p>
        {dict.methodology.contentNote ? (
          <p className="note">{dict.methodology.contentNote}</p>
        ) : null}
      </header>

      <section className="wrap status-strip">
        <div>
          <span className="mono">{dict.methodology.verifiedSources}</span>
          <strong>
            {sources.filter((item) => item.status === "verificada").length}/
            {sources.length}
          </strong>
        </div>
        <div>
          <span className="mono">{dict.methodology.articlesChecked}</span>
          <strong>{articles.length}</strong>
        </div>
        <div>
          <span className="mono">{dict.methodology.reviewedLanguage}</span>
          <strong>ES</strong>
        </div>
      </section>

      <section className="wrap page-section">
        <div className="prose" lang="es">
          {content}
        </div>
      </section>
    </>
  );
}
