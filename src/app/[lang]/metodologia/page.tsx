import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { TranslationBanner } from "@/components/layout/TranslationBanner";
import { getArticles, getSources } from "@/lib/content";
import { isLocale, type Locale } from "@/lib/i18n";
import { renderMdx } from "@/lib/mdx";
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
  const description =
    "Criterios editoriales, derechos de reproducción y trazabilidad de fuentes del proyecto.";

  return {
    title: "Metodología editorial",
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
      title: "Metodología editorial",
      description,
      url: `/${lang}/metodologia`,
      locale: lang,
      images: [socialImage],
    },
    twitter: {
      card: "summary_large_image",
      title: "Metodología editorial",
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

  const sources = getSources();
  const articles = getArticles();
  const source = getCriteriaSource().replace(/^\s*#\s+.*(?:\r?\n)+/, "");
  const content = await renderMdx(source);

  return (
    <>
      <TranslationBanner lang={lang as Locale} href="/es/metodologia" />
      <header className="wrap page-head">
        <nav className="breadcrumb" aria-label="Ruta de navegación">
          <Link href={`/${lang}`}>Inicio</Link>
          <span aria-hidden="true">/</span>
          Metodología
        </nav>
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
