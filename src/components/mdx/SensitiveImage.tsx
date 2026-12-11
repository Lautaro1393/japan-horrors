"use client";

import { useState } from "react";

export function SensitiveImage({
  src,
  alt,
  caption,
  credit,
  license,
  sensitive = true,
}: {
  src: string;
  alt: string;
  caption: string;
  credit: string;
  license: string;
  sensitive?: boolean;
}) {
  const [revealed, setRevealed] = useState(!sensitive);

  return (
    <figure className={`sensitive-image${revealed ? "" : " is-veiled"}`}>
      <div className="sensitive-image__frame">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} alt={alt} />
        {!revealed ? (
          <button type="button" onClick={() => setRevealed(true)}>
            Mostrar documento visual
          </button>
        ) : null}
      </div>
      <figcaption>
        {caption} · {credit} · {license}
      </figcaption>
    </figure>
  );
}
