import type { ImageMetadata } from "astro";
import type { FAQItem } from "./procedimento";

export type GaleriaImagem = ImageMetadata | string;

export type ServicoOferecido = {
  titulo: string;
  texto: string;
  procedimentoSlug?: string;
};

export type DiferencialServico = {
  titulo: string;
  texto: string;
};

export type EtapaServico = {
  numero: string;
  titulo: string;
  texto: string;
};

export type ServicoCategoria = {
  slug: string;
  nome: string;
  tituloSeo: string;
  descricaoSeo: string;
  keywords: string;
  titulo: string;
  subtitulo: string;
  resumoHome: string;
  estatisticasServicosLabel: string;
  imagemHero: ImageMetadata;
  imagemDestaque: ImageMetadata;
  imagemHome: ImageMetadata;
  galeria: GaleriaImagem[];
  whatsapp: string;
  introducao: string[];
  servicosOferecidos: ServicoOferecido[];
  diferenciais: DiferencialServico[];
  etapas: EtapaServico[];
  faq: FAQItem[];
};

export type ServiceSchemaData = {
  nome: string;
  descricaoSeo: string;
  imagemHero: GaleriaImagem;
  whatsapp: string;
  preco?: string;
};
