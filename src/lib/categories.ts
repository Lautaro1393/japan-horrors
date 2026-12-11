import type { Locale } from "./i18n";

export const categorySlugs = [
  "historia-cultural",
  "colonialismo",
  "nankin",
  "unidad-731",
  "explotacion-sexual-en-la-guerra",
  "historia-y-educacion",
  "japon-contemporaneo",
] as const;

export type CategorySlug = (typeof categorySlugs)[number];

export interface Category {
  slug: CategorySlug;
  label: string;
  short: string;
  intro: string;
  period?: string;
}

export const categories: Category[] = [
  {
    slug: "historia-cultural",
    label: "Historia cultural",
    short: "China, Corea y la formación histórica de Japón.",
    intro:
      "Transmisión de escritura, budismo, tecnologías, artes y conocimientos desde China y la península coreana hacia el archipiélago japonés. Distinguir transmisión, adaptación y desarrollos propios.",
  },
  {
    slug: "colonialismo",
    label: "Colonialismo",
    short: "Corea y otros territorios bajo dominio japonés.",
    intro:
      "Documentos oficiales, registros administrativos, prensa de época, testimonios, archivos coreanos y estudios historiográficos sobre el dominio colonial japonés.",
    period: "1910–1945",
  },
  {
    slug: "nankin",
    label: "Nankín",
    short: "Documentos, testimonios, fotografías y debates historiográficos.",
    intro:
      "Documentos contemporáneos, diarios, fotografías, informes de la Zona de Seguridad y estudios académicos sobre la masacre de Nankín, 1937-1938.",
    period: "1937–1938",
  },
  {
    slug: "unidad-731",
    label: "Unidad 731",
    short: "Investigación, archivos y estudios académicos.",
    intro:
      "Estudios académicos, archivos y documentación contrastada sobre experimentación humana y guerra biológica, con sus controversias historiográficas y límites documentales.",
    period: "1932–1945",
  },
  {
    slug: "explotacion-sexual-en-la-guerra",
    label: "Mujeres sometidas a explotación sexual durante la guerra",
    short: "Testimonios, documentación y contexto histórico.",
    intro:
      "Testimonios, documentos gubernamentales, informes internacionales y estudios especializados, con terminología cuidada y tratamiento digno de las sobrevivientes.",
    period: "1932–1945",
  },
  {
    slug: "historia-y-educacion",
    label: "Historia y educación",
    short: "Libros escolares, memoria pública y controversias.",
    intro:
      "Controversias concretas sobre libros escolares, memoria pública y educación, con fechas, actores, fuentes primarias y contexto.",
  },
  {
    slug: "japon-contemporaneo",
    label: "Japón contemporáneo",
    short: "Justicia, política y asuntos actuales de memoria histórica.",
    intro:
      "Debates contemporáneos sobre justicia, política y memoria histórica en Japón, sin generalizar sobre toda la sociedad japonesa.",
  },
];

const categoryCopyEn: Record<
  CategorySlug,
  Pick<Category, "label" | "short" | "intro">
> = {
  "historia-cultural": {
    label: "Cultural history",
    short: "China, Korea and the historical formation of Japan.",
    intro:
      "Transmission of writing, Buddhism, technologies, arts and knowledge from China and the Korean peninsula to the Japanese archipelago. Distinguishing transmission, adaptation and independent developments.",
  },
  colonialismo: {
    label: "Colonialism",
    short: "Korea and other territories under Japanese rule.",
    intro:
      "Official documents, administrative records, period press, testimonies, Korean archives and historiographical studies on Japanese colonial rule.",
  },
  nankin: {
    label: "Nanjing",
    short: "Documents, testimonies, photographs and historiographical debates.",
    intro:
      "Contemporary documents, diaries, photographs, Safety Zone reports and academic studies on the Nanjing Massacre, 1937–1938.",
  },
  "unidad-731": {
    label: "Unit 731",
    short: "Research, archives and academic studies.",
    intro:
      "Academic studies, archives and verified documentation on human experimentation and biological warfare, with their historiographical controversies and documentary limits.",
  },
  "explotacion-sexual-en-la-guerra": {
    label: "Women subjected to sexual exploitation during the war",
    short: "Testimonies, documentation and historical context.",
    intro:
      "Testimonies, government documents, international reports and specialized studies, with careful terminology and dignified treatment of survivors.",
  },
  "historia-y-educacion": {
    label: "History and education",
    short: "School textbooks, public memory and controversies.",
    intro:
      "Specific controversies over school textbooks, public memory and education, with dates, actors, primary sources and context.",
  },
  "japon-contemporaneo": {
    label: "Contemporary Japan",
    short: "Justice, politics and current issues of historical memory.",
    intro:
      "Contemporary debates on justice, politics and historical memory in Japan, without generalizing about Japanese society as a whole.",
  },
};

export function getCategories(lang: Locale = "es"): Category[] {
  if (lang === "en") {
    return categories.map((category) => ({
      ...category,
      ...categoryCopyEn[category.slug],
    }));
  }
  return categories;
}

export function getCategory(
  slug: string,
  lang: Locale = "es",
): Category | undefined {
  return getCategories(lang).find((category) => category.slug === slug);
}

export function isCategorySlug(value: string): value is CategorySlug {
  return (categorySlugs as readonly string[]).includes(value);
}
