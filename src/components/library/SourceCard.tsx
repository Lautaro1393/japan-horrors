import { getCategory } from "@/lib/categories";
import type { Source } from "@/lib/content";
import type { Dictionary } from "@/lib/i18n-dictionary";
import { RIGHTS_LABELS, SOURCE_TYPES } from "@/lib/labels";

export function SourceCard({
  source,
  dict,
}: {
  source: Source;
  dict: Dictionary;
}) {
  const category = getCategory(source.tema);

  return (
    <article className="bib-card">
      <div className="bib-card__top">
        <span>{category?.label ?? source.tema}</span>
        <span>{SOURCE_TYPES[source.tipo] ?? source.tipo}</span>
      </div>
      <h3>{source.title}</h3>
      <p>{source.description}</p>
      <dl className="bib-card__meta">
        {source.autor ? (
          <>
            <dt>Autor</dt>
            <dd>{source.autor}</dd>
          </>
        ) : null}
        {source.fecha ? (
          <>
            <dt>Fecha</dt>
            <dd>{source.fecha}</dd>
          </>
        ) : null}
        {source.archivo ? (
          <>
            <dt>Archivo</dt>
            <dd>{source.archivo}</dd>
          </>
        ) : null}
        {source.signatura ? (
          <>
            <dt>Signatura</dt>
            <dd>{source.signatura}</dd>
          </>
        ) : null}
        <dt>Derechos</dt>
        <dd>{RIGHTS_LABELS[source.derechos] ?? source.derechos}</dd>
      </dl>
      <div className="bib-card__foot">
        <span
          className={`badge ${
            source.status === "verificada" ? "badge--ok" : "badge--pending"
          }`}
        >
          {source.status === "verificada"
            ? dict.common.verified
            : "Por verificar"}
        </span>
        <a href={source.url} target="_blank" rel="noopener noreferrer">
          Abrir fuente ↗
        </a>
      </div>
    </article>
  );
}
