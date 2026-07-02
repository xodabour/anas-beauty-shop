import type { ImageMetadata } from "astro";

export type FAQItem = {
  pergunta: string;
  resposta: string;
};

export type Procedimento = {
  slug: string;
  categoria: string;

  nome: string;

  tituloSeo: string;
  descricaoSeo: string;

  titulo: string;
  subtitulo: string;

  imagemHero: ImageMetadata | string;
  imagemDestaque: ImageMetadata | string;

  preco: string;

  whatsapp: string;

  introducao: string[];

  beneficios: string[];

  faq: FAQItem[];
};