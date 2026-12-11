import type { MetadataRoute } from "next";
import { categories } from "@/lib/categories";
import { getArticles } from "@/lib/content";
import { absoluteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const articles = getArticles();

  // Solo URLs canónicas indexables en español. Las rutas de otros idiomas
  // son fallback noindex hasta tener traducciones revisadas.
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
    ...articles.map((article) => ({
      url: absoluteUrl(`/es/${article.category}/${article.slug}`),
      lastModified: new Date(
        article.versions.es?.frontmatter.lastUpdated ??
          article.versions.es?.frontmatter.datePublished ??
          Date.now(),
      ),
      changeFrequency: "monthly" as const,
      priority: 0.9,
    })),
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
