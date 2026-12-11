import fs from "node:fs";
import path from "node:path";
import { cache } from "react";
import { locales, type Locale } from "./i18n";

const IDENTITY = path.join(process.cwd(), "00_proyecto", "identidad.md");
const MANIFESTO = path.join(process.cwd(), "00_proyecto", "manifiesto.md");
const CRITERIA = path.join(
  process.cwd(),
  "_shared",
  "criterios_editoriales.md",
);

export interface Project {
  titles: Record<Locale, string>;
  manifesto: string[];
}

export const getProject = cache((): Project => {
  const identity = fs.readFileSync(IDENTITY, "utf8");
  const titles = {} as Record<Locale, string>;

  for (const match of identity.matchAll(
    /\|[^|]*`(es|en|zh|ko|ja)`[^|]*\|\s*([^|]+?)\s*\|/g,
  )) {
    titles[match[1] as Locale] = match[2].trim();
  }

  for (const lang of locales) {
    if (!titles[lang]) {
      throw new Error(`Falta el título "${lang}" en 00_proyecto/identidad.md.`);
    }
  }

  const manifesto = fs
    .readFileSync(MANIFESTO, "utf8")
    .replace(/^# .*$/m, "")
    .trim()
    .split(/\n\s*\n/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean);

  return { titles, manifesto };
});

export const getCriteriaSource = cache((): string => {
  return fs.readFileSync(CRITERIA, "utf8");
});
