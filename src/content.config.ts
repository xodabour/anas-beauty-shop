// Coleções de conteúdo escritas em Markdown.
// Blog: cada post é um arquivo .md em src/content/blog/ (o nome do arquivo vira o endereço: /blog/<nome>/).
// O `npm run check` acusa campo faltando ou com valor errado no topo de um post.
import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

import { servicos } from "./data/servicos";

const slugsServicos = Object.keys(servicos) as [keyof typeof servicos, ...(keyof typeof servicos)[]];

const blog = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/blog" }),
  schema: ({ image }) =>
    z.object({
      // Título do post (também vai para o Google; ideal até ~60 letras)
      titulo: z.string().max(80),
      // Resumo que aparece no Google e na lista do blog (ideal até ~155 letras)
      descricao: z.string().max(170),
      // Data de publicação (AAAA-MM-DD)
      data: z.coerce.date(),
      // Data da última revisão, se o texto mudar depois de publicado
      atualizado: z.coerce.date().optional(),
      // Foto do post, com o caminho a partir do arquivo .md (ex.: ../../assets/images/services/cabelo.jpg)
      imagem: image(),
      textoAlternativo: z.string(),
      // Serviço ligado ao post (cabelo, depilacao, unhas, maquiagem ou sobrancelhas).
      // Deixe sem para um post sobre vários serviços: ele aponta para a página de todos os serviços.
      servico: z.enum(slugsServicos).optional(),
      // true = não aparece no site nem no sitemap
      rascunho: z.boolean().default(false),
    }),
});

export const collections = { blog };
