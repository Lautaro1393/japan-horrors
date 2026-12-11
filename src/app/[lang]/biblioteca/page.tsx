import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { TranslationBanner } from "@/components/layout/TranslationBanner";
import { SourceList } from "@/components/library/SourceList";
import { getSources } from "@/lib/content";
import { isLocale, type Locale } from "@/lib/i18n";
import {
  getDictionary,
  hasLocalizedDictionary,
} from "@/lib/i18n-dictionary";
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
  const description = dict.library.deck.replace(
    "{count}",
    String(getSources().length),
  );

  return {
    title: dict.library.title,
    description,
    ...(robots ? { robots } : {}),
    alternates: {
      canonical: `/${lang}/biblioteca`,
      languages: {
        es: "/es/biblioteca",
        "x-default": "/es/biblioteca",
      },
    },
    openGraph: {
      type: "website",
      title: dict.library.title,
      description,
      url: `/${lang}/biblioteca`,
      locale: lang,
      images: [socialImage],
    },
    twitter: {
      card: "summary_large_image",
      title: dict.library.title,
      description,
      images: [socialImage.url],
    },
  };
}

export default async function LibraryPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();

  const dict = getDictionary(lang);
  const sources = getSources();

  return (
    <>
      {hasLocalizedDictionary(lang) ? null : (
        <TranslationBanner lang={lang as Locale} href="/es/biblioteca" />
      )}
      <header className="wrap page-head">
        <nav
          className="breadcrumb"
          aria-label={dict.article.breadcrumbAria}
        >
          <Link href={`/${lang}`}>{dict.category.home}</Link>
          <span aria-hidden="true">/</span>
          {dict.library.kicker}
        </nav>
        <div className="kicker">
          <span className="line" />
          {dict.library.kicker}
        </div>
        <h1>{dict.library.title}</h1>
        <p className="deck">
          {dict.library.deck.replace("{count}", String(sources.length))}
        </p>
        {dict.library.sourceLanguageNote ? (
          <p className="note">{dict.library.sourceLanguageNote}</p>
        ) : null}
      </header>

      <section className="wrap page-section">
        <h2 className="visually-hidden">{dict.library.verifiedSources}</h2>
        <SourceList sources={sources} dict={dict} lang={lang} />
      </section>

      <section className="wrap page-section">
        <p className="note">
          {dict.library.noteBefore}
          <Link href={`/${lang}/metodologia`}>{dict.library.noteLink}</Link>
          {dict.library.noteAfter}
        </p>
      </section>
    </>
  );
}
