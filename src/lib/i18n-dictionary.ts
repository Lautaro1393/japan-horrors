import en from "@/dictionaries/en.json";
import es from "@/dictionaries/es.json";
import type { Locale } from "./i18n";

export type Dictionary = typeof es;

// Los diccionarios se incorporan cuando su interfaz fue revisada.
// El español es el idioma de referencia y el fallback del resto.
const dictionaries: Partial<Record<Locale, Dictionary>> = { en };

export function getDictionary(lang: Locale): Dictionary {
  return dictionaries[lang] ?? es;
}

export function hasLocalizedDictionary(lang: Locale): boolean {
  return Boolean(dictionaries[lang]);
}

export function uiLocale(lang: Locale): Locale {
  return hasLocalizedDictionary(lang) ? lang : "es";
}
