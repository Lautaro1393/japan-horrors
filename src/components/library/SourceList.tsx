"use client";

import { useMemo, useState } from "react";
import { categories } from "@/lib/categories";
import type { Source } from "@/lib/content";
import type { Dictionary } from "@/lib/i18n-dictionary";
import { SOURCE_TYPES } from "@/lib/labels";
import { SourceCard } from "./SourceCard";

export function SourceList({
  sources,
  dict,
}: {
  sources: Source[];
  dict: Dictionary;
}) {
  const [tema, setTema] = useState("todos");
  const [tipo, setTipo] = useState("todos");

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
          <span>Tema</span>
          <select value={tema} onChange={(event) => setTema(event.target.value)}>
            <option value="todos">Todos</option>
            {temas.map((slug) => (
              <option key={slug} value={slug}>
                {categories.find((category) => category.slug === slug)?.label ??
                  slug}
              </option>
            ))}
          </select>
        </label>
        <label>
          <span>Tipo</span>
          <select value={tipo} onChange={(event) => setTipo(event.target.value)}>
            <option value="todos">Todos</option>
            {tipos.map((value) => (
              <option key={value} value={value}>
                {SOURCE_TYPES[value] ?? value}
              </option>
            ))}
          </select>
        </label>
        <span className="filters__count">
          {filtered.length} de {sources.length}
        </span>
      </div>

      {filtered.length > 0 ? (
        <div className="bib-grid">
          {filtered.map((source) => (
            <SourceCard key={source.slug} source={source} dict={dict} />
          ))}
        </div>
      ) : (
        <p className="empty">No hay fuentes con esos filtros.</p>
      )}
    </div>
  );
}
