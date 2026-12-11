import { z } from "zod";
import { categorySlugs } from "./categories";
import { locales } from "./i18n";

export const categorySchema = z.enum(categorySlugs);
export const localeSchema = z.enum(locales);

export const articleSchema = z.object({
  title: z.string().min(1),
  subtitle: z.string().default(""),
  category: categorySchema,
  datePublished: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  lastUpdated: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  translationStatus: z.enum(["original", "verified", "in_review", "machine_draft"]),
  translationReviewer: z.string().default(""),
  sensitiveContent: z.boolean().default(false),
  summary: z.string().min(1),
  archivalSources: z
    .array(
      z.object({
        name: z.string().min(1),
        code: z.string().min(1),
        url: z.string().regex(/^https?:\/\//),
      }),
    )
    .min(1),
});

export const recordSchema = z.object({
  title: z.string().min(1),
  description: z.string().default(""),
  status: z.enum(["borrador", "revisado", "traducido", "publicado"]),
  eje: categorySchema,
  slug: z.string().min(1),
  idiomas: z.array(localeSchema).min(1),
  check: z.string().optional(),
});

export const sourceSchema = z.object({
  title: z.string().min(1),
  description: z.string().default(""),
  tema: categorySchema,
  tipo: z.enum([
    "archivo-digital",
    "articulo-academico",
    "guia-bibliotecaria",
    "documento",
    "otro",
  ]),
  autor: z.string().default(""),
  fecha: z.string().default(""),
  url: z.string().regex(/^https?:\/\//),
  archivo: z.string().default(""),
  signatura: z.string().default(""),
  derechos: z.enum(["pendiente", "revisar", "verificado", "restringido"]),
  status: z.enum(["por-verificar", "verificada"]),
});

export const imageSchema = z.object({
  title: z.string().min(1),
  description: z.string().default(""),
  autor: z.string().default(""),
  fecha: z.string().default(""),
  archivo: z.string().default(""),
  signatura: z.string().default(""),
  url_origen: z.string().regex(/^https?:\/\//),
  licencia: z.string().default(""),
  restricciones: z.string().default(""),
  sensible: z.boolean().default(false),
  derechos: z.enum(["pendiente", "verificado", "restringido"]),
  status: z.enum(["por-verificar", "verificada"]),
});

export type ArticleFrontmatter = z.infer<typeof articleSchema>;
export type RecordFrontmatter = z.infer<typeof recordSchema>;
export type SourceFrontmatter = z.infer<typeof sourceSchema>;
export type ImageFrontmatter = z.infer<typeof imageSchema>;
