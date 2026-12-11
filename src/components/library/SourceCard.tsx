import { getCategory } from "@/lib/categories";
import type { Source } from "@/lib/content";
import type { Locale } from "@/lib/i18n";
import type { Dictionary } from "@/lib/i18n-dictionary";
import { getRightsLabel, getSourceTypeLabel } from "@/lib/labels";

export function SourceCard({
  source,
  dict,
  lang,
}: {
  source: Source;
  dict: Dictionary;
  lang: Locale;
}) {
  const category = getCategory(source.tema, lang);

  return (
    <article className="bib-card">
      <div className="bib-card__top">
        <span>{category?.label ?? source.tema}</span>
        <span>{getSourceTypeLabel(source.tipo, lang)}</span>
      </div>
      <h3>{source.title}</h3>
      <p lang="es">{source.description}</p>
      <dl className="bib-card__meta">
        {source.autor ? (
          <>
            <dt>{dict.common.author}</dt>
            <dd>{source.autor}</dd>
          </>
        ) : null}
        {source.fecha ? (
          <>
            <dt>{dict.common.date}</dt>
            <dd>{source.fecha}</dd>
          </>
        ) : null}
        {source.archivo ? (
          <>
            <dt>{dict.common.archive}</dt>
            <dd>{source.archivo}</dd>
          </>
        ) : null}
        {source.signatura ? (
          <>
            <dt>{dict.common.reference}</dt>
            <dd>{source.signatura}</dd>
          </>
        ) : null}
        <dt>{dict.common.rights}</dt>
        <dd>{getRightsLabel(source.derechos, lang)}</dd>
      </dl>
      <div className="bib-card__foot">
        <span
          className={`badge ${
            source.status === "verificada" ? "badge--ok" : "badge--pending"
          }`}
        >
          {source.status === "verificada"
            ? dict.common.verified
            : dict.common.toVerify}
        </span>
        <a href={source.url} target="_blank" rel="noopener noreferrer">
          {dict.common.openSource} ↗
        </a>
      </div>
    </article>
  );
}
