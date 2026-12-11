import es from "@/dictionaries/es.json";
import type { Locale } from "./i18n";

export type Dictionary = typeof es;

export function getDictionary(_lang: Locale): Dictionary {
  // Solo el español está revisado. Hasta tener traducciones revisadas,
  // todas las rutas usan el diccionario español y muestran el aviso de idioma.
  return es;
}
