import type { MetadataRoute } from "next";
import { categories } from "@/lib/categories";
import { getArticles, getReviewedLocales } from "@/lib/content";
import { absoluteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const articles = getArticles();

  // Las páginas de inicio, ejes, biblioteca y metodología solo se indexan
  // en español. De cada artículo se incluyen únicamente los idiomas cuya
  // versión ya fue revisada y, por lo tanto, puede servirse en producción.
  return [
    {
      url: absoluteUrl("/es"),
      changeFrequency: "monthly",
      priority: 1,
    },
    ...categories.map((category) => ({
      url: absoluteUrl(`/es/${category.slug}`),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...articles.flatMap((article) =>
      getReviewedLocales(article).map((locale) => {
        const version = article.versions[locale];
        return {
          url: absoluteUrl(
            `/${locale}/${article.category}/${article.slug}`,
          ),
          lastModified: new Date(
            version?.frontmatter.lastUpdated ??
              version?.frontmatter.datePublished ??
              Date.now(),
          ),
          changeFrequency: "monthly" as const,
          priority: 0.9,
        };
      }),
    ),
    {
      url: absoluteUrl("/es/biblioteca"),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: absoluteUrl("/es/metodologia"),
      changeFrequency: "yearly",
      priority: 0.6,
    },
  ];
}
