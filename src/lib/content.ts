import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import GithubSlugger from "github-slugger";
import { cache } from "react";
import type { ZodType } from "zod";
import { categorySlugs, type CategorySlug } from "./categories";
import { locales, type Locale } from "./i18n";
import {
  articleSchema,
  imageSchema,
  recordSchema,
  sourceSchema,
  type ArticleFrontmatter,
  type ImageFrontmatter,
  type RecordFrontmatter,
  type SourceFrontmatter,
} from "./schema";

const ROOT = process.cwd();
const ARTICLES_DIR = path.join(ROOT, "03_articulos");
const SOURCES_DIR = path.join(ROOT, "01_fuentes");
const IMAGES_DIR = path.join(ROOT, "02_imagenes");

// En producción solo se publica lo que pasó la revisión humana.
// Los previews y el desarrollo muestran también los artículos en revisión.
const PUBLISHED_STATUSES =
  process.env.VERCEL_ENV === "production"
    ? new Set(["publicado"])
    : new Set(["revisado", "traducido", "publicado"]);

// Una versión solo se sirve en producción si su traducción fue revisada
// por una persona competente. Los borradores quedan visibles únicamente
// en desarrollo y previews protegidos, para poder revisarlos.
const REVIEWED_TRANSLATION_STATUSES = new Set<
  ArticleFrontmatter["translationStatus"]
>(["original", "verified"]);

const SERVED_TRANSLATION_STATUSES =
  process.env.VERCEL_ENV === "production"
    ? REVIEWED_TRANSLATION_STATUSES
    : new Set<ArticleFrontmatter["translationStatus"]>([
        "original",
        "verified",
        "in_review",
        "machine_draft",
      ]);

function parseWithContext<T>(
  schema: ZodType<T>,
  data: unknown,
  source: string,
): T {
  const result = schema.safeParse(data);
  if (!result.success) {
    const issues = result.error.issues
      .map(
        (issue) =>
          `${issue.path.join(".") || "(raíz)"}: ${issue.message}`,
      )
      .join("; ");
    throw new Error(`${source}: ${issues}`);
  }
  return result.data;
}

export interface Heading {
  id: string;
  label: string;
}

export interface ArticleVersion {
  lang: Locale;
  frontmatter: ArticleFrontmatter;
  body: string;
  headings: Heading[];
  readingMinutes: number;
}

export interface Article {
  slug: string;
  category: CategorySlug;
  record: RecordFrontmatter;
  versions: Partial<Record<Locale, ArticleVersion>>;
  availableLocales: Locale[];
}

export interface ArticleView {
  article: Article;
  version: ArticleVersion;
  isFallback: boolean;
  requestedLocale: Locale;
}

export type Source = SourceFrontmatter & { slug: string };

export type ImageRecord = ImageFrontmatter & {
  slug: string;
  caption: string;
};

function stripTitle(body: string): string {
  return body.replace(/^\s*#\s+.*(?:\r?\n)+/, "").trim();
}

function readingMinutes(body: string): number {
  const words = body
    .replace(/[#*_`>[\]()]/g, " ")
    .split(/\s+/)
    .filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
}

function readArticleVersion(slug: string, lang: Locale): ArticleVersion | null {
  const file = path.join(ARTICLES_DIR, slug, `articulo.${lang}.mdx`);
  if (!fs.existsSync(file)) return null;

  const parsed = matter(fs.readFileSync(file, "utf8"));
  const frontmatter = parseWithContext(articleSchema, parsed.data, file);
  const body = stripTitle(parsed.content);

  const slugger = new GithubSlugger();
  const headings = Array.from(body.matchAll(/^##\s+(.+)$/gm)).map((match) => {
    const label = match[1].trim();
    return { id: slugger.slug(label), label };
  });

  return {
    lang,
    frontmatter,
    body,
    headings,
    readingMinutes: readingMinutes(body),
  };
}

function loadArticle(slug: string): Article | null {
  const dir = path.join(ARTICLES_DIR, slug);
  const recordFile = path.join(dir, "CONTEXT.md");
  if (!fs.existsSync(recordFile)) return null;

  const record = parseWithContext(
    recordSchema,
    matter(fs.readFileSync(recordFile, "utf8")).data,
    recordFile,
  );
  if (!PUBLISHED_STATUSES.has(record.status)) return null;
  if (record.slug !== slug) {
    throw new Error(`El registro ${slug} declara slug "${record.slug}".`);
  }

  const checkFile = path.join(dir, "check.md");
  if (!fs.existsSync(checkFile)) return null;
  const firstLine = fs
    .readFileSync(checkFile, "utf8")
    .trim()
    .split(/\r?\n/)[0]
    .toLowerCase();
  if (!firstLine.startsWith("pass")) return null;

  // Se leen y validan todas las versiones, incluidas las que todavía no
  // pueden publicarse. Así un borrador con errores falla en el build en
  // lugar de quedar oculto.
  const allVersions: Partial<Record<Locale, ArticleVersion>> = {};
  for (const lang of locales) {
    const version = readArticleVersion(slug, lang);
    if (version) allVersions[lang] = version;
  }

  for (const version of Object.values(allVersions)) {
    if (version && version.frontmatter.category !== record.eje) {
      throw new Error(
        `El artículo ${slug} declara category "${version.frontmatter.category}" pero su registro usa "${record.eje}".`,
      );
    }
  }

  const versions: Partial<Record<Locale, ArticleVersion>> = {};
  for (const [lang, version] of Object.entries(allVersions)) {
    if (
      version &&
      SERVED_TRANSLATION_STATUSES.has(version.frontmatter.translationStatus)
    ) {
      versions[lang as Locale] = version;
    }
  }

  if (!versions.es) {
    throw new Error(
      `El artículo ${slug} no tiene una versión canónica en español publicable.`,
    );
  }

  return {
    slug,
    category: record.eje,
    record,
    versions,
    availableLocales: locales.filter((lang) => Boolean(versions[lang])),
  };
}

export const getArticles = cache((): Article[] => {
  if (!fs.existsSync(ARTICLES_DIR)) return [];

  return fs
    .readdirSync(ARTICLES_DIR, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => loadArticle(entry.name))
    .filter((article): article is Article => Boolean(article))
    .sort((a, b) => {
      const dateA = a.versions.es?.frontmatter.datePublished ?? "";
      const dateB = b.versions.es?.frontmatter.datePublished ?? "";
      return dateB.localeCompare(dateA);
    });
});

export function getArticle(slug: string): Article | undefined {
  return getArticles().find((article) => article.slug === slug);
}

export function getArticlesByCategory(category: CategorySlug): Article[] {
  return getArticles().filter((article) => article.category === category);
}

export function getReviewedLocales(article: Article): Locale[] {
  return locales.filter((lang) => {
    const version = article.versions[lang];
    return (
      version &&
      REVIEWED_TRANSLATION_STATUSES.has(
        version.frontmatter.translationStatus,
      )
    );
  });
}

export function getArticleView(
  lang: Locale,
  category: string,
  slug: string,
): ArticleView | null {
  const article = getArticle(slug);
  if (!article || article.category !== category) return null;

  const version = article.versions[lang] ?? article.versions.es;
  if (!version) return null;

  return {
    article,
    version,
    isFallback: !article.versions[lang],
    requestedLocale: lang,
  };
}

export function getArticleParams(): { categoria: string; slug: string }[] {
  return getArticles().map((article) => ({
    categoria: article.category,
    slug: article.slug,
  }));
}

export const getSources = cache((): Source[] => {
  if (!fs.existsSync(SOURCES_DIR)) return [];

  return fs
    .readdirSync(SOURCES_DIR)
    .filter(
      (file) =>
        file.endsWith(".md") &&
        !["CONTEXT.md", "_index.md"].includes(file),
    )
    .map((file) => {
      const parsed = matter(
        fs.readFileSync(path.join(SOURCES_DIR, file), "utf8"),
      );
      return {
        slug: file.replace(/\.md$/, ""),
        ...parseWithContext(
          sourceSchema,
          parsed.data,
          path.join(SOURCES_DIR, file),
        ),
      };
    })
    .sort((a, b) => {
      const order = categorySlugs.indexOf(a.tema) - categorySlugs.indexOf(b.tema);
      return order !== 0 ? order : a.title.localeCompare(b.title, "es");
    });
});

export function getSourcesByCategory(category: CategorySlug): Source[] {
  return getSources().filter((source) => source.tema === category);
}

export const getImagesForArticle = cache((slug: string): ImageRecord[] => {
  if (!fs.existsSync(IMAGES_DIR)) return [];

  return fs
    .readdirSync(IMAGES_DIR)
    .filter(
      (file) =>
        file.endsWith(".md") &&
        !["CONTEXT.md", "_index.md"].includes(file),
    )
    .map((file) => {
      const parsed = matter(
        fs.readFileSync(path.join(IMAGES_DIR, file), "utf8"),
      );
      const caption =
        parsed.content.match(/## Pie de foto\s*\n([\s\S]*?)(?=\n## |$)/)?.[1]?.trim() ??
        String(parsed.data.description ?? "");
      return {
        slug: file.replace(/\.md$/, ""),
        ...parseWithContext(
          imageSchema,
          parsed.data,
          path.join(IMAGES_DIR, file),
        ),
        caption,
        body: parsed.content,
      };
    })
    .filter((image) => image.body.includes(`03_articulos/${slug}/`))
    .map(({ body: _body, ...image }) => image);
});
