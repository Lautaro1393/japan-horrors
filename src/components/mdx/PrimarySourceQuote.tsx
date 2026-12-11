import type { ReactNode } from "react";
import type { Locale } from "@/lib/i18n";
import { getDictionary } from "@/lib/i18n-dictionary";

export function PrimarySourceQuote({
  author,
  date,
  archive,
  code,
  url,
  locale = "es",
  children,
}: {
  author?: string;
  date?: string;
  archive?: string;
  code?: string;
  url?: string;
  locale?: Locale;
  children: ReactNode;
}) {
  const dict = getDictionary(locale);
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
            {dict.article.viewInArchive} ↗
          </a>
        ) : null}
      </figcaption>
    </figure>
  );
}
