import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArticleCard } from "@/components/article/ArticleCard";
import { TranslationBanner } from "@/components/layout/TranslationBanner";
import { EditorialBadge } from "@/components/ui/EditorialBadge";
import { categories } from "@/lib/categories";
import {
  getArticles,
  getArticlesByCategory,
  getSources,
  getSourcesByCategory,
} from "@/lib/content";
import { isLocale, type Locale } from "@/lib/i18n";
import { getDictionary } from "@/lib/i18n-dictionary";
import { getProject } from "@/lib/project";
import { siteUrl, socialImage } from "@/lib/site";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const { titles } = getProject();
  const isFallback = lang !== "es";
  const robots = isFallback
    ? { index: false, follow: true }
    : undefined;
  const description =
    "Proyecto independiente de investigación histórica, documentación y memoria pública. Un archivo abierto en cinco idiomas.";
  return {
    title: { absolute: titles[lang] },
    description,
    ...(robots ? { robots } : {}),
    alternates: {
      canonical: `/${lang}`,
      languages: {
        es: "/es",
        "x-default": "/es",
      },
    },
    openGraph: {
      type: "website",
      siteName: titles.es,
      title: titles[lang],
      description,
      url: `/${lang}`,
      locale: lang,
      images: [socialImage],
    },
    twitter: {
      card: "summary_large_image",
      title: titles[lang],
      description,
      images: [socialImage.url],
    },
  };
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();

  const project = getProject();
  const dict = getDictionary(lang as Locale);
  const articles = getArticles();
  const sources = getSources();
  const featured = articles[0];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: project.titles.es,
    url: siteUrl,
    inLanguage: "es",
    description:
      "Proyecto independiente de investigación histórica, documentación y memoria pública.",
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <TranslationBanner lang={lang as Locale} href="/es" />
      <section className="home-hero">
        <div className="wrap">
          <EditorialBadge
            label="Proyecto independiente de memoria pública"
            stampText="1895–1945"
          />
          <h1
            className="home-title"
            lang={lang !== "es" ? lang : undefined}
          >
            {project.titles[lang]}
          </h1>
          <p className="home-deck">
            Un archivo abierto en cinco idiomas dedicado a investigar, reunir
            documentos y difundir testimonios históricos.
          </p>
          <div className="home-actions">
            <Link className="btn-primary" href="#ejes">
              {dict.common.exploreAxes} →
            </Link>
            {featured ? (
              <Link
                className="btn-secondary"
                href={`/${lang}/${featured.category}/${featured.slug}`}
              >
                {dict.common.readDossier}
              </Link>
            ) : null}
          </div>
        </div>
      </section>

      <section id="manifiesto" className="home-manifesto">
        <div className="wrap manifesto-grid">
          <div className="manifesto-label">
            <h2 className="mono">{dict.common.manifiesto}</h2>
          </div>
          <div
            className="manifesto-copy"
            lang={lang !== "es" ? "es" : undefined}
          >
            {project.manifesto.map((paragraph, index) => (
              <p key={`${index}-${paragraph.slice(0, 32)}`}>{paragraph}</p>
            ))}
          </div>
        </div>
      </section>

      <section id="ejes" className="home-axes">
        <div className="wrap">
          <div className="section-head">
            <div className="mono">Ejes de trabajo</div>
            <h2>Los siete ejes</h2>
            <p>
              Siete puertas de entrada al archivo. Cada eje reúne artículos,
              fuentes y documentación verificable.
            </p>
          </div>
          <div className="axis-grid">
            {categories.map((category) => {
              const articleCount = getArticlesByCategory(category.slug).length;
              const sourceCount = getSourcesByCategory(category.slug).length;
              const empty = articleCount === 0 && sourceCount === 0;
              return (
                <Link
                  key={category.slug}
                  className={`axis-card${empty ? " is-empty" : ""}`}
                  href={`/${lang}/${category.slug}`}
                >
                  <h3>{category.label}</h3>
                  <p>{category.short}</p>
                  <div className="axis-card__meta">
                    {category.period ? <span>{category.period}</span> : null}
                    {empty ? (
                      <span>{dict.common.inPreparation}</span>
                    ) : (
                      <>
                        <span>
                          {articleCount}{" "}
                          {articleCount === 1 ? "artículo" : "artículos"}
                        </span>
                        <span>
                          {sourceCount}{" "}
                          {sourceCount === 1 ? "fuente" : "fuentes"}
                        </span>
                      </>
                    )}
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {featured ? (
        <section className="home-feature">
          <div className="wrap">
            <div className="home-feature__head">
              <h2 className="mono">{dict.common.featured}</h2>
            </div>
            <ArticleCard article={featured} lang={lang} dict={dict} />
          </div>
        </section>
      ) : null}

      <section className="home-library">
        <div className="wrap home-library__inner">
          <div>
            <div className="mono">Biblioteca</div>
            <h2>{sources.length} fuentes verificadas</h2>
            <p>
              Archivos digitales, artículos académicos y guías bibliotecarias,
              con autor, fecha, derechos y enlace de origen.
            </p>
          </div>
          <Link className="btn-secondary" href={`/${lang}/biblioteca`}>
            {dict.common.browseLibrary} →
          </Link>
        </div>
      </section>
    </>
  );
}
