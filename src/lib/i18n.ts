export const locales = ["es", "en", "zh", "ko", "ja"] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "es";

export const localeNames: Record<Locale, string> = {
  es: "Español",
  en: "English",
  zh: "中文",
  ko: "한국어",
  ja: "日本語",
};

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

export function localePath(lang: Locale, path = ""): string {
  return `/${lang}${path}`;
}
