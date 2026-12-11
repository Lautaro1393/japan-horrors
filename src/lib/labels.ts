import type { Locale } from "./i18n";

export const SOURCE_TYPES: Record<string, string> = {
  "archivo-digital": "Archivo digital",
  "articulo-academico": "Artículo académico",
  "guia-bibliotecaria": "Guía bibliotecaria",
  documento: "Documento",
  otro: "Otro",
};

const SOURCE_TYPES_EN: Record<string, string> = {
  "archivo-digital": "Digital archive",
  "articulo-academico": "Academic article",
  "guia-bibliotecaria": "Library guide",
  documento: "Document",
  otro: "Other",
};

export const RIGHTS_LABELS: Record<string, string> = {
  pendiente: "Derechos pendientes",
  revisar: "Derechos por revisar",
  verificado: "Derechos verificados",
  restringido: "Derechos restringidos",
};

const RIGHTS_LABELS_EN: Record<string, string> = {
  pendiente: "Rights pending",
  revisar: "Rights under review",
  verificado: "Rights verified",
  restringido: "Restricted rights",
};

export const TRANSLATION_STATUS_LABELS: Record<string, string> = {
  original: "Original",
  verified: "Verificada",
  in_review: "En revisión",
  machine_draft: "Borrador automático",
};

const TRANSLATION_STATUS_LABELS_EN: Record<string, string> = {
  original: "Original",
  verified: "Verified",
  in_review: "In review",
  machine_draft: "Machine draft",
};

const RECORD_STATUS_LABELS: Record<string, string> = {
  borrador: "Borrador",
  revisado: "Revisado",
  traducido: "Traducido",
  publicado: "Publicado",
};

const RECORD_STATUS_LABELS_EN: Record<string, string> = {
  borrador: "Draft",
  revisado: "Reviewed",
  traducido: "Translated",
  publicado: "Published",
};

export function getSourceTypeLabel(value: string, lang: Locale): string {
  const labels = lang === "en" ? SOURCE_TYPES_EN : SOURCE_TYPES;
  return labels[value] ?? value;
}

export function getRightsLabel(value: string, lang: Locale): string {
  const labels = lang === "en" ? RIGHTS_LABELS_EN : RIGHTS_LABELS;
  return labels[value] ?? value;
}

export function getTranslationStatusLabel(
  value: string,
  lang: Locale,
): string {
  const labels =
    lang === "en" ? TRANSLATION_STATUS_LABELS_EN : TRANSLATION_STATUS_LABELS;
  return labels[value] ?? value;
}

export function getRecordStatusLabel(value: string, lang: Locale): string {
  const labels =
    lang === "en" ? RECORD_STATUS_LABELS_EN : RECORD_STATUS_LABELS;
  return labels[value] ?? value;
}
