import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArticleCard } from "@/components/article/ArticleCard";
import { TranslationBanner } from "@/components/layout/TranslationBanner";
import { SourceCard } from "@/components/library/SourceCard";
import { EditorialBadge } from "@/components/ui/EditorialBadge";
import { categories, getCategory } from "@/lib/categories";
import { getArticlesByCategory, getSourcesByCategory } from "@/lib/content";
import { isLocale, type Locale } from "@/lib/i18n";
import { getDictionary } from "@/lib/i18n-dictionary";
import { socialImage } from "@/lib/site";

export function generateStaticParams() {
  return categories.map((category) => ({ categoria: category.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string; categoria: string }>;
}): Promise<Metadata> {
  const { lang, categoria } = await params;
  if (!isLocale(lang)) return {};
  const category = getCategory(categoria);
  if (!category) return {};

  const robots =
    lang !== "es" ? { index: false, follow: true } : undefined;

  return {
    title: category.label,
    description: category.intro,
    ...(robots ? { robots } : {}),
    alternates: {
      canonical: `/${lang}/${category.slug}`,
      languages: {
        es: `/es/${category.slug}`,
        "x-default": `/es/${category.slug}`,
      },
    },
    openGraph: {
      type: "website",
      title: category.label,
      description: category.intro,
      url: `/${lang}/${category.slug}`,
      locale: lang,
      images: [socialImage],
    },
    twitter: {
      card: "summary_large_image",
      title: category.label,
      description: category.intro,
      images: [socialImage.url],
    },
  };
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ lang: string; categoria: string }>;
}) {
  const { lang, categoria } = await params;
  if (!isLocale(lang)) notFound();

  const category = getCategory(categoria);
  if (!category) notFound();

  const dict = getDictionary(lang);
  const articles = getArticlesByCategory(category.slug);
  const sources = getSourcesByCategory(category.slug);

  return (
    <>
      <TranslationBanner
        lang={lang as Locale}
        href={`/es/${category.slug}`}
      />
      <header className="wrap category-head">
        <nav className="breadcrumb" aria-label="Ruta de navegación">
          <Link href={`/${lang}`}>Inicio</Link>
          <span aria-hidden="true">/</span>
          {category.label}
        </nav>
        <EditorialBadge
          label="Eje temático"
          stampText={category.period}
        />
        <h1>{category.label}</h1>
        <p className="deck">{category.intro}</p>
      </header>

      <section className="wrap category-section">
        <div className="section-head">
          <div className="mono">Artículos</div>
          <h2>
            {articles.length > 0
              ? `${articles.length} ${
                  articles.length === 1 ? "artículo" : "artículos"
                }`
              : dict.common.inPreparation}
          </h2>
        </div>
        {articles.length > 0 ? (
          <div className="article-grid-cards">
            {articles.map((article) => (
              <ArticleCard
                key={article.slug}
                article={article}
                lang={lang}
                dict={dict}
              />
            ))}
          </div>
        ) : (
          <p className="empty">
            Todavía no hay artículos publicados en este eje. Estamos reuniendo
            fuentes y documentación para el próximo dossier.
          </p>
        )}
      </section>

      {sources.length > 0 ? (
        <section className="wrap category-section">
          <div className="section-head">
            <div className="mono">Fuentes del eje</div>
            <h2>
              {sources.length} {sources.length === 1 ? "fuente" : "fuentes"}{" "}
              verificadas
            </h2>
          </div>
          <div className="bib-grid">
            {sources.map((source) => (
              <SourceCard key={source.slug} source={source} dict={dict} />
            ))}
          </div>
        </section>
      ) : null}

      {articles.length === 0 && sources.length === 0 ? (
        <section className="wrap category-empty">
          <p>
            Este eje está en preparación. Mientras tanto, podés consultar la{" "}
            <Link href={`/${lang}/biblioteca`}>biblioteca de fuentes</Link> y la{" "}
            <Link href={`/${lang}/metodologia`}>metodología editorial</Link>.
          </p>
        </section>
      ) : null}
    </>
  );
}
