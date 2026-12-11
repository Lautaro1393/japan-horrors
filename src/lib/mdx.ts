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

export async function renderMdx(source: string): Promise<ReactNode> {
  const { content } = await compileMDX({
    source,
    components,
    options: {
      mdxOptions: {
        remarkPlugins: [remarkGfm],
        rehypePlugins: [rehypeSlug, rewriteWorkspaceLinks],
      },
    },
  });

  return content;
}
