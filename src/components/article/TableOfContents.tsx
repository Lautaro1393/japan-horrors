"use client";

import { useEffect } from "react";
import type { Heading } from "@/lib/content";

export function TableOfContents({ headings }: { headings: Heading[] }) {
  useEffect(() => {
    const links = Array.from(
      document.querySelectorAll<HTMLAnchorElement>(".toc a[href^='#']"),
    );
    const elements = headings
      .map((heading) => document.getElementById(heading.id))
      .filter((element): element is HTMLElement => Boolean(element));

    const update = () => {
      let active = "";
      for (const element of elements) {
        if (element.getBoundingClientRect().top <= 140) {
          active = element.id;
        } else {
          break;
        }
      }
      links.forEach((link) => {
        link.classList.toggle(
          "active",
          Boolean(active) && link.getAttribute("href") === `#${active}`,
        );
      });
    };

    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    update();

    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [headings]);

  return (
    <nav>
      {headings.map((heading) => (
        <a key={heading.id} href={`#${heading.id}`}>
          {heading.label}
        </a>
      ))}
    </nav>
  );
}
