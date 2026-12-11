import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getArticles, getSources } from "@/lib/content";
import { isLocale, locales } from "@/lib/i18n";
import { renderMdx } from "@/lib/mdx";
import { getCriteriaSource } from "@/lib/project";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};

  return {
    title: "Metodología editorial",
    description:
      "Criterios editoriales, derechos de reproducción y trazabilidad de fuentes del proyecto.",
    alternates: {
      canonical: `/${lang}/metodologia`,
      languages: {
        ...Object.fromEntries(
          locales.map((locale) => [locale, `/${locale}/metodologia`]),
        ),
        "x-default": "/es/metodologia",
      },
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

  const sources = getSources();
  const articles = getArticles();
  const source = getCriteriaSource().replace(/^\s*#\s+.*(?:\r?\n)+/, "");
  const content = await renderMdx(source);

  return (
    <>
      <header className="wrap page-head">
        <div className="breadcrumb">
          <Link href={`/${lang}`}>Inicio</Link>
          <span>/</span>
          Metodología
        </div>
        <div className="kicker">
          <span className="line" />
          Metodología
        </div>
        <h1>Metodología editorial</h1>
        <p className="deck">
          Cómo se seleccionan, verifican y citan las fuentes; qué se publica y
          qué no; cómo se tratan los derechos y la memoria de las víctimas.
        </p>
      </header>

      <section className="wrap status-strip">
        <div>
          <span className="mono">Fuentes verificadas</span>
          <strong>
            {sources.filter((item) => item.status === "verificada").length}/
            {sources.length}
          </strong>
        </div>
        <div>
          <span className="mono">Artículos con check</span>
          <strong>{articles.length}</strong>
        </div>
        <div>
          <span className="mono">Idioma revisado</span>
          <strong>ES</strong>
        </div>
      </section>

      <section className="wrap page-section">
        <div className="prose">{content}</div>
      </section>
    </>
  );
}
