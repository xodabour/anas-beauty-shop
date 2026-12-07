// Leitura dos posts do blog (compartilhada pelas páginas, pelo sitemap e pelo llms.txt)
import { getCollection } from "astro:content";

import type { PostBlog } from "../types/blog";

// Posts publicados (sem rascunhos), do mais novo para o mais antigo
export async function postsPublicados(): Promise<PostBlog[]> {
  const posts = await getCollection("blog", (post) => !post.data.rascunho);
  return posts.sort((a, b) => b.data.data.getTime() - a.data.data.getTime());
}

export const caminhoPost = (post: PostBlog) => `/blog/${post.id}/`;

// Data por extenso, em português (ex.: 7 de dezembro de 2026)
export function formatarData(data: Date): string {
  return new Intl.DateTimeFormat("pt-BR", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(data);
}

// Data no formato da máquina (AAAA-MM-DD), para o <time datetime>
export const dataIso = (data: Date) => data.toISOString().slice(0, 10);
