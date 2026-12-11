import { createElement, type ComponentType, type ReactNode } from "react";
import { compileMDX } from "next-mdx-remote/rsc";
import rehypeSlug from "rehype-slug";
import remarkGfm from "remark-gfm";
import { visit } from "unist-util-visit";
import { EditorialNote } from "@/components/mdx/EditorialNote";
import { PrimarySourceQuote } from "@/components/mdx/PrimarySourceQuote";
import { SensitiveImage } from "@/components/mdx/SensitiveImage";
import type { Locale } from "./i18n";
import { getDictionary } from "./i18n-dictionary";

function rewriteWorkspaceLinks() {
  return (tree: any) => {
    visit(tree, "element", (node: any) => {
      const href = node.properties?.href;
      if (typeof href !== "string") return;
      const match = href.match(/02_imagenes\/([^/]+)\.md/);
      if (match) node.properties.href = `#doc-${match[1]}`;
    });
  };
}

function localizeFootnotes(labels: { label: string; back: string }) {
  return (tree: any) => {
    visit(
      tree,
      "element",
      (node: any, index: number | undefined, parent: any) => {
        if (
          node.tagName === "h2" &&
          node.properties?.id === "footnote-label"
        ) {
          if (parent) {
            parent.properties = parent.properties ?? {};
            parent.properties["aria-label"] = labels.label;
          }
          if (parent && typeof index === "number") {
            parent.children.splice(index, 1);
          }
          return;
        }

        const isBackref =
          node.tagName === "a" &&
          (node.properties?.dataFootnoteBackref !== undefined ||
            String(node.properties?.className ?? "").includes(
              "data-footnote-backref",
            ));
        if (isBackref) {
          node.properties["aria-label"] = labels.back;
        }
      },
    );
  };
}

export async function renderMdx(
  source: string,
  locale: Locale = "es",
): Promise<ReactNode> {
  const dict = getDictionary(locale);
  const components: Record<string, ComponentType<any>> = {
    PrimarySourceQuote: (props) =>
      createElement(PrimarySourceQuote, { ...props, locale }),
    EditorialNote: (props) =>
      createElement(EditorialNote, { ...props, locale }),
    SensitiveImage: (props) =>
      createElement(SensitiveImage, { ...props, locale }),
  };

  const { content } = await compileMDX({
    source,
    components,
    options: {
      mdxOptions: {
        remarkPlugins: [remarkGfm],
        rehypePlugins: [
          rehypeSlug,
          rewriteWorkspaceLinks,
          () =>
            localizeFootnotes({
              label: dict.article.footnoteLabel,
              back: dict.article.backToText,
            }),
        ],
      },
    },
  });

  return content;
}
