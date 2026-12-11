"use client";

import { useState } from "react";
import type { Locale } from "@/lib/i18n";
import { getDictionary } from "@/lib/i18n-dictionary";

export function SensitiveImage({
  src,
  alt,
  caption,
  credit,
  license,
  sensitive = true,
  locale = "es",
}: {
  src: string;
  alt: string;
  caption: string;
  credit: string;
  license: string;
  sensitive?: boolean;
  locale?: Locale;
}) {
  const [revealed, setRevealed] = useState(!sensitive);
  const dict = getDictionary(locale);

  return (
    <figure className={`sensitive-image${revealed ? "" : " is-veiled"}`}>
      <div className="sensitive-image__frame">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} alt={alt} />
        {!revealed ? (
          <button type="button" onClick={() => setRevealed(true)}>
            {dict.article.revealImage}
          </button>
        ) : null}
      </div>
      <figcaption>
        {caption} · {credit} · {license}
      </figcaption>
    </figure>
  );
}
