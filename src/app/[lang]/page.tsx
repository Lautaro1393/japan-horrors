import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArticleCard } from "@/components/article/ArticleCard";
import { categories } from "@/lib/categories";
import {
  getArticles,
  getArticlesByCategory,
  getSources,
  getSourcesByCategory,
} from "@/lib/content";
import { isLocale, locales, type Locale } from "@/lib/i18n";
import { getDictionary } from "@/lib/i18n-dictionary";
import { getProject } from "@/lib/project";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const { titles } = getProject();
  return {
    title: { absolute: titles[lang] },
    description:
      "Proyecto independiente de investigación histórica, documentación y memoria pública. Un archivo abierto en cinco idiomas.",
    alternates: {
      canonical: `/${lang}`,
      languages: {
        ...Object.fromEntries(locales.map((locale) => [locale, `/${locale}`])),
        "x-default": "/es",
      },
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

  return (
    <>
      <section className="home-hero">
        <div className="wrap">
          <div className="kicker">
            <span className="line" />
            Proyecto independiente de memoria pública
            <span className="stamp">5 idiomas</span>
          </div>
          <h1 className="home-title">{project.titles[lang]}</h1>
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
            <div className="mono">{dict.common.manifiesto}</div>
          </div>
          <div
            className="manifesto-copy"
            lang={lang !== "es" ? "es" : undefined}
          >
            {project.manifesto.map((paragraph) => (
              <p key={paragraph.slice(0, 48)}>{paragraph}</p>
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
            {categories.map((category, index) => {
              const articleCount = getArticlesByCategory(category.slug).length;
              const sourceCount = getSourcesByCategory(category.slug).length;
              const empty = articleCount === 0 && sourceCount === 0;
              return (
                <Link
                  key={category.slug}
                  className={`axis-card${empty ? " is-empty" : ""}`}
                  href={`/${lang}/${category.slug}`}
                >
                  <span className="axis-card__num">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3>{category.label}</h3>
                  <p>{category.short}</p>
                  <div className="axis-card__meta">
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
            <div className="section-head">
              <div className="mono">{dict.common.featured}</div>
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
