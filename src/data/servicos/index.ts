import { cabelo } from "./cabelo";
import { depilacao } from "./depilacao";
import { unhas } from "./unhas";
import { maquiagem } from "./maquiagem";
import { sobrancelhas } from "./sobrancelhas";

export const servicos = {
  cabelo,
  depilacao,
  unhas,
  maquiagem,
  sobrancelhas,
};

export const listaServicos = [
  cabelo,
  depilacao,
  unhas,
  maquiagem,
  sobrancelhas,
] as const;

// Nome da categoria → caminho da página dela (ex.: "Cabelo" → "/servicos/cabelo/")
export const caminhoCategoria: Record<string, string> = Object.fromEntries(
  listaServicos.map((servico) => [servico.nome, `/servicos/${servico.slug}/`])
);

export const listaServicosDestaque = [
  cabelo,
  depilacao,
  maquiagem,
  sobrancelhas,
  unhas,
] as const;
