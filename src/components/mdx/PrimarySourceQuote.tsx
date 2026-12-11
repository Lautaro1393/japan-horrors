import type { ReactNode } from "react";

export function PrimarySourceQuote({
  author,
  date,
  archive,
  code,
  url,
  children,
}: {
  author?: string;
  date?: string;
  archive?: string;
  code?: string;
  url?: string;
  children: ReactNode;
}) {
  return (
    <figure className="source-card">
      <div className="source-card__head">
        <span>{archive}</span>
        <span>{code}</span>
      </div>
      <blockquote>{children}</blockquote>
      <figcaption>
        {author ? <span>{author}</span> : null}
        {date ? <time dateTime={date}>{date}</time> : null}
        {url ? (
          <a href={url} target="_blank" rel="noopener noreferrer">
            Ver en el archivo ↗
          </a>
        ) : null}
      </figcaption>
    </figure>
  );
}
