import type { ComponentType, ReactNode } from "react";
import { compileMDX } from "next-mdx-remote/rsc";
import rehypeSlug from "rehype-slug";
import remarkGfm from "remark-gfm";
import { visit } from "unist-util-visit";
import { EditorialNote } from "@/components/mdx/EditorialNote";
import { PrimarySourceQuote } from "@/components/mdx/PrimarySourceQuote";
import { SensitiveImage } from "@/components/mdx/SensitiveImage";

const components: Record<string, ComponentType<any>> = {
  PrimarySourceQuote,
  EditorialNote,
  SensitiveImage,
};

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

function localizeFootnotes() {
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
            parent.properties["aria-label"] = "Notas al pie";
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
          node.properties["aria-label"] = "Volver al texto";
        }
      },
    );
  };
}

export async function renderMdx(source: string): Promise<ReactNode> {
  const { content } = await compileMDX({
    source,
    components,
    options: {
      mdxOptions: {
        remarkPlugins: [remarkGfm],
        rehypePlugins: [rehypeSlug, rewriteWorkspaceLinks, localizeFootnotes],
      },
    },
  });

  return content;
}
