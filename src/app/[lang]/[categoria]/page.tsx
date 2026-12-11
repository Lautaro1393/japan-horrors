import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArticleCard } from "@/components/article/ArticleCard";
import { SourceCard } from "@/components/library/SourceCard";
import { categories, getCategory } from "@/lib/categories";
import { getArticlesByCategory, getSourcesByCategory } from "@/lib/content";
import { isLocale, locales } from "@/lib/i18n";
import { getDictionary } from "@/lib/i18n-dictionary";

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

  return {
    title: category.label,
    description: category.intro,
    alternates: {
      canonical: `/${lang}/${category.slug}`,
      languages: {
        ...Object.fromEntries(
          locales.map((locale) => [locale, `/${locale}/${category.slug}`]),
        ),
        "x-default": `/es/${category.slug}`,
      },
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

  const index = categories.findIndex((item) => item.slug === category.slug);
  const dict = getDictionary(lang);
  const articles = getArticlesByCategory(category.slug);
  const sources = getSourcesByCategory(category.slug);

  return (
    <>
      <header className="wrap category-head">
        <div className="breadcrumb">
          <Link href={`/${lang}`}>Inicio</Link>
          <span>/</span>
          {category.label}
        </div>
        <div className="kicker">
          <span className="line" />
          Eje {String(index + 1).padStart(2, "0")}
          {category.period ? (
            <span className="stamp">{category.period}</span>
          ) : null}
        </div>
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
