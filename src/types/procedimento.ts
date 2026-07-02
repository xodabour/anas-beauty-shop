import type { ImageMetadata } from "astro";

export interface FAQItem {
  pergunta: string;
  resposta: string;
}

export interface Procedimento {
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
}