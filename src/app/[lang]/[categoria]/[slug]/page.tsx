import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SensitiveBanner } from "@/components/article/SensitiveBanner";
import { TableOfContents } from "@/components/article/TableOfContents";
import { TranslationBanner } from "@/components/layout/TranslationBanner";
import { EditorialBadge } from "@/components/ui/EditorialBadge";
import { getCategory } from "@/lib/categories";
import {
  getArticleParams,
  getArticleView,
  getImagesForArticle,
} from "@/lib/content";
import { isLocale, localeNames } from "@/lib/i18n";
import { getDictionary } from "@/lib/i18n-dictionary";
import { TRANSLATION_STATUS_LABELS } from "@/lib/labels";
import { renderMdx } from "@/lib/mdx";
import { getProject } from "@/lib/project";
import { absoluteUrl, siteUrl, socialImage } from "@/lib/site";

const STATUS_LABELS: Record<string, string> = {
  borrador: "Borrador",
  revisado: "Revisado",
  traducido: "Traducido",
  publicado: "Publicado",
};

export const dynamicParams = false;

export function generateStaticParams() {
  return getArticleParams();
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string; categoria: string; slug: string }>;
}): Promise<Metadata> {
  const { lang, categoria, slug } = await params;
  if (!isLocale(lang)) return {};

  const view = getArticleView(lang, categoria, slug);
  if (!view) return {};

  const { article, version, isFallback } = view;
  const path = `/${lang}/${article.category}/${article.slug}`;
  const languages = {
    ...Object.fromEntries(
      article.availableLocales.map((locale) => [
        locale,
        `/${locale}/${article.category}/${article.slug}`,
      ]),
    ),
    "x-default": `/es/${article.category}/${article.slug}`,
  };
  const robots = isFallback
    ? { index: false, follow: true }
    : undefined;

  return {
    title: version.frontmatter.title,
    description: version.frontmatter.summary,
    ...(robots ? { robots } : {}),
    alternates: {
      canonical: path,
      languages,
    },
    openGraph: {
      title: version.frontmatter.title,
      description: version.frontmatter.summary,
      type: "article",
      url: absoluteUrl(path),
      publishedTime: version.frontmatter.datePublished,
      modifiedTime: version.frontmatter.lastUpdated,
      locale: lang,
      images: [socialImage],
    },
    twitter: {
      card: "summary_large_image",
      title: version.frontmatter.title,
      description: version.frontmatter.summary,
      images: [socialImage.url],
    },
  };
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ lang: string; categoria: string; slug: string }>;
}) {
  const { lang, categoria, slug } = await params;
  if (!isLocale(lang)) notFound();

  const view = getArticleView(lang, categoria, slug);
  if (!view) notFound();

  const { article, version, isFallback } = view;
  const category = getCategory(article.category);
  if (!category) notFound();

  const dict = getDictionary(lang);
  const project = getProject();
  const images = getImagesForArticle(article.slug);
  const content = await renderMdx(version.body);
  const status =
    TRANSLATION_STATUS_LABELS[version.frontmatter.translationStatus] ??
    version.frontmatter.translationStatus;
  const translations =
    article.availableLocales.length > 1
      ? article.availableLocales.map((locale) => localeNames[locale]).join(", ")
      : dict.common.pending;
  const canonicalPath = `/${lang}/${article.category}/${article.slug}`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline: version.frontmatter.title,
        description: version.frontmatter.summary,
        datePublished: version.frontmatter.datePublished,
        dateModified: version.frontmatter.lastUpdated,
        inLanguage: version.lang,
        url: absoluteUrl(canonicalPath),
        mainEntityOfPage: absoluteUrl(canonicalPath),
        author: {
          "@type": "Organization",
          name: project.titles.es,
          url: siteUrl,
        },
        publisher: {
          "@type": "Organization",
          name: project.titles.es,
          url: siteUrl,
        },
        citation: version.frontmatter.archivalSources.map(
          (source) => source.url,
        ),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Inicio",
            item: absoluteUrl(`/${lang}`),
          },
          {
            "@type": "ListItem",
            position: 2,
            name: category.label,
            item: absoluteUrl(`/${lang}/${category.slug}`),
          },
          {
            "@type": "ListItem",
            position: 3,
            name: "Dossier",
            item: absoluteUrl(canonicalPath),
          },
        ],
      },
    ],
  };

  return (
    <article className="article-page" lang={version.lang}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      {isFallback ? (
        <TranslationBanner
          lang={lang}
          href={`/es/${article.category}/${article.slug}`}
        />
      ) : null}
      <header className="wrap article-head">
        <nav className="breadcrumb" aria-label="Ruta de navegación">
          <Link href={`/${lang}`}>Inicio</Link>
          <span aria-hidden="true">/</span>
          <Link href={`/${lang}/${category.slug}`}>{category.label}</Link>
          <span aria-hidden="true">/</span>
          Dossier
        </nav>
        <EditorialBadge
          label="Dossier documental"
          stampText={category.period}
        />
        <h1>{version.frontmatter.title}</h1>
        {version.frontmatter.subtitle ? (
          <p className="deck">{version.frontmatter.subtitle}</p>
        ) : null}
        <div className="meta">
          <time dateTime={version.frontmatter.datePublished}>
            {version.frontmatter.datePublished}
          </time>
          <span className="sep">·</span>
          <span>
            {version.readingMinutes} {dict.common.readingTime}
          </span>
          <span className="sep">·</span>
          <span className="badge">
            {version.lang.toUpperCase()} · {status}
          </span>
          <span className="sep">·</span>
          <span>{version.frontmatter.archivalSources.length} fuentes</span>
        </div>
        {version.frontmatter.sensitiveContent ? <SensitiveBanner /> : null}
      </header>

      <div className="wrap article-grid">
        <aside className="toc" aria-label="Índice del artículo">
          <div className="mono">En este dossier</div>
          <TableOfContents headings={version.headings} />
          <div className="toc-sep" />
          <div className="mono">Fuentes primarias</div>
          <ul className="source-list">
            {version.frontmatter.archivalSources.map((source) => (
              <li key={source.code}>
                <a href={source.url} target="_blank" rel="noopener noreferrer">
                  {source.name}
                </a>
                <span>{source.code}</span>
              </li>
            ))}
          </ul>
        </aside>

        <div className="prose">{content}</div>

        <aside className="rail" aria-label="Ficha del artículo">
          <div className="rail-card">
            <div className="rail-label">Ficha</div>
            <dl>
              <dt>{dict.common.category}</dt>
              <dd>{category.label}</dd>
              <dt>{dict.common.status}</dt>
              <dd>
                <span className="dot" />
                {STATUS_LABELS[article.record.status] ?? article.record.status}
              </dd>
              <dt>{dict.common.language}</dt>
              <dd>{localeNames[version.lang]}</dd>
              <dt>{dict.common.translations}</dt>
              <dd>{translations}</dd>
              <dt>Fuentes</dt>
              <dd>{version.frontmatter.archivalSources.length}</dd>
            </dl>
          </div>

          {images.length > 0 ? (
            <div className="rail-card">
              <div className="rail-label">{dict.common.visualDocuments}</div>
              {images.map((image) => (
                <div className="doc-card" id={`doc-${image.slug}`} key={image.slug}>
                  <div className="doc-card__thumb">
                    <span>
                      {image.sensible
                        ? `⊘ ${dict.common.imageNotReproduced}`
                        : "Documento visual"}
                    </span>
                  </div>
                  <div className="doc-card__body">
                    <span className="mono">{image.signatura}</span>
                    <p>{image.title}</p>
                    <a
                      href={image.url_origen}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {dict.common.viewAtYale} ↗
                    </a>
                  </div>
                </div>
              ))}
              <p className="cite">
                Derechos restringidos: solo enlace. Las imágenes no se
                reproducen en este repositorio.
              </p>
            </div>
          ) : null}

          <div className="rail-card">
            <div className="rail-label">{dict.common.citation}</div>
            <p className="cite">
              «{version.frontmatter.title}». <em>{project.titles[lang]}</em>,{" "}
              {version.frontmatter.datePublished}.
            </p>
          </div>
        </aside>
      </div>
    </article>
  );
}
