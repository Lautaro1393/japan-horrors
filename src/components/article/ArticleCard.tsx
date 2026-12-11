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
  const version = article.versions[lang] ?? article.versions.es;
  if (!version) return null;

  const category = getCategory(article.category);

  return (
    <Link
      className="article-card"
      href={`/${lang}/${article.category}/${article.slug}`}
    >
      <div className="article-card__meta">
        <span>{category?.label ?? article.category}</span>
        <time dateTime={version.frontmatter.datePublished}>
          {version.frontmatter.datePublished}
        </time>
      </div>
      <h3>{version.frontmatter.title}</h3>
      <p>{version.frontmatter.summary}</p>
      <span className="article-card__cta">{dict.common.readDossier} →</span>
    </Link>
  );
}
