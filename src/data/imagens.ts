import type { ImageMetadata } from "astro";

import hero from "../assets/images/hero-salao.png";

import cabelo from "../assets/images/services/cabelo.jpg";
import depilacao from "../assets/images/services/depilacao.jpg";
import maquiagem from "../assets/images/services/maquiagem.jpg";
import sobrancelhas from "../assets/images/services/sobrancelhas.jpg";
import unhas from "../assets/images/services/unhas.jpg";
import unhasAtendimento from "../assets/images/services/unhas-atendimento.jpg";

import jeise from "../assets/images/team/01.png";
import adriana from "../assets/images/team/02.png";
import gleice from "../assets/images/team/03.png";

import gallery01 from "../assets/images/gallery/01.jpeg";
import gallery02 from "../assets/images/gallery/02.jpeg";
import gallery03 from "../assets/images/gallery/03.jpeg";
import gallery04 from "../assets/images/gallery/04.jpeg";
import gallery05 from "../assets/images/gallery/05.jpeg";
import gallery06 from "../assets/images/gallery/06.jpeg";

export const imagens = {
  hero,

  cabelo,
  depilacao,
  maquiagem,
  sobrancelhas,
  unhas,
  unhasAtendimento,
  
  jeise,
  adriana,
  gleice,

  gallery01,
  gallery02,
  gallery03,
  gallery04,
  gallery05,
  gallery06,
} as const;

// Texto alternativo de cada foto: descreve o que aparece nela (leitores de tela e Google)
const textosAlternativos = new Map<ImageMetadata, string>([
  [hero, "As três profissionais do Ana's Beauty Shop, de uniforme preto, no salão"],

  [cabelo, "Cabelo castanho longo com mechas douradas e ondas, visto de costas"],
  [depilacao, "Profissional de luvas aplicando cera na perna da cliente"],
  [maquiagem, "Maquiadora aplicando sombra com pincel nos olhos da cliente, deitada na cadeira do salão"],
  [sobrancelhas, "Profissional de luvas fazendo o design da sobrancelha com pincel"],
  [unhas, "Manicure de luvas aplicando esmalte nude nas unhas da cliente"],
  [unhasAtendimento, "Manicure cuidando das unhas da cliente na mesa de manicure do salão, com prateleira de esmaltes ao fundo"],

  [gallery01, "Unhas quadradas com esmalte branco perolado"],
  [gallery02, "Unhas amendoadas com esmalte amarelo-claro"],
  [gallery03, "Unhas quadradas curtas com esmalte azul royal"],
  [gallery04, "Penteado semipreso com trança e cachos, em cabelo com mechas"],
  [gallery05, "Cabelo castanho com mechas douradas e ondas, visto de costas"],
  [gallery06, "Cabelo loiro com mechas e ondas, visto de costas"],
]);

export function textoAlternativo(
  imagem: ImageMetadata | string,
  padrao: string
): string {
  return (typeof imagem === "string" ? undefined : textosAlternativos.get(imagem)) ?? padrao;
}

// Parte da foto que deve aparecer quando ela é cortada (fotos em pé em espaços quadrados ou largos).
// Sem valor aqui, o corte fica no centro. A busca é pelo arquivo (src), para valer também
// para as fotos dos posts do blog, que chegam por outro caminho.
const enquadramentos = new Map<string, string>([
  [cabelo.src, "50% 20%"],
  [maquiagem.src, "50% 10%"],
  [hero.src, "50% 22%"],
]);

export function enquadramento(imagem: ImageMetadata | string): string | undefined {
  const posicao = typeof imagem === "string" ? undefined : enquadramentos.get(imagem.src);

  return posicao && `object-position: ${posicao}`;
}
