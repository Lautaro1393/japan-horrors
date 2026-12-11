import Link from "next/link";
import { getCategory } from "@/lib/categories";
import type { Article } from "@/lib/content";
import type { Locale } from "@/lib/i18n";
import type { Dictionary } from "@/lib/i18n-dictionary";

export function ArticleCard({
  article,
  lang,
  dict,
}: {
  article: Article;
  lang: Locale;
  dict: Dictionary;
}) {
  const isFallback = !article.versions[lang];
  const version = article.versions[lang] ?? article.versions.es;
  if (!version) return null;

  const category = getCategory(article.category, lang);

  return (
    <Link
      className="article-card"
      href={`/${lang}/${article.category}/${article.slug}`}
    >
      <div className="article-card__meta">
        <span>{category?.label ?? article.category}</span>
        {isFallback ? <span>{dict.common.inSpanish}</span> : null}
        <time dateTime={version.frontmatter.datePublished}>
          {version.frontmatter.datePublished}
        </time>
      </div>
      <h3 lang={isFallback ? "es" : undefined}>
        {version.frontmatter.title}
      </h3>
      <p lang={isFallback ? "es" : undefined}>
        {version.frontmatter.summary}
      </p>
      <span className="article-card__cta">{dict.common.readDossier} →</span>
    </Link>
  );
}
