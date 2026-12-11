"use client";

import { useMemo, useState } from "react";
import { getCategories } from "@/lib/categories";
import type { Source } from "@/lib/content";
import type { Locale } from "@/lib/i18n";
import type { Dictionary } from "@/lib/i18n-dictionary";
import { getSourceTypeLabel } from "@/lib/labels";
import { SourceCard } from "./SourceCard";

export function SourceList({
  sources,
  dict,
  lang,
}: {
  sources: Source[];
  dict: Dictionary;
  lang: Locale;
}) {
  const [tema, setTema] = useState("todos");
  const [tipo, setTipo] = useState("todos");

  const categories = getCategories(lang);
  const temas = Array.from(new Set(sources.map((source) => source.tema)));
  const tipos = Array.from(new Set(sources.map((source) => source.tipo)));

  const filtered = useMemo(
    () =>
      sources.filter(
        (source) =>
          (tema === "todos" || source.tema === tema) &&
          (tipo === "todos" || source.tipo === tipo),
      ),
    [sources, tema, tipo],
  );

  return (
    <div className="library">
      <div className="filters">
        <label>
          <span>{dict.library.topic}</span>
          <select value={tema} onChange={(event) => setTema(event.target.value)}>
            <option value="todos">{dict.library.all}</option>
            {temas.map((slug) => (
              <option key={slug} value={slug}>
                {categories.find((category) => category.slug === slug)?.label ??
                  slug}
              </option>
            ))}
          </select>
        </label>
        <label>
          <span>{dict.library.type}</span>
          <select value={tipo} onChange={(event) => setTipo(event.target.value)}>
            <option value="todos">{dict.library.all}</option>
            {tipos.map((value) => (
              <option key={value} value={value}>
                {getSourceTypeLabel(value, lang)}
              </option>
            ))}
          </select>
        </label>
        <span className="filters__count">
          {filtered.length} {dict.library.countOf} {sources.length}
        </span>
      </div>

      {filtered.length > 0 ? (
        <div className="bib-grid">
          {filtered.map((source) => (
            <SourceCard
              key={source.slug}
              source={source}
              dict={dict}
              lang={lang}
            />
          ))}
        </div>
      ) : (
        <p className="empty">{dict.library.empty}</p>
      )}
    </div>
  );
}
