import type { CollectionEntry } from "astro:content";

// Um post do blog (arquivo .md de src/content/blog), com os dados do topo em `data`
export type PostBlog = CollectionEntry<"blog">;
