import type { ImageMetadata } from "astro";
import type { FAQItem } from "./procedimento";

export type HeroServicoData = {
  nome?: string;
  categoria?: string;
  titulo: string;
  subtitulo: string;
  imagemHero: ImageMetadata | string;
  preco?: string;
  whatsapp: string;
};

export type IntroducaoServicoData = {
  nome: string;
  titulo?: string;
  introducao: string[];
  imagemDestaque: ImageMetadata | string;
};

export type BeneficiosServicoData = {
  beneficios: string[];
};

export type FAQServicoData = {
  faq: FAQItem[];
};

export type BreadcrumbItem = {
  nome: string;
  caminho: string;
};

