import { cabelo } from "./cabelo";
import { depilacao } from "./depilacao";
import { unhas } from "./unhas";
import { maquiagem } from "./maquiagem";
import { sobrancelhas } from "./sobrancelhas";
import { saudeCapilar } from "./saude-capilar";

export const servicos = {
  cabelo,
  depilacao,
  unhas,
  maquiagem,
  sobrancelhas,
  saudeCapilar,
};

export const listaServicos = [
  cabelo,
  depilacao,
  unhas,
  maquiagem,
  sobrancelhas,
  saudeCapilar,
] as const;

// Nome da categoria → caminho da página dela (ex.: "Cabelo" → "/servicos/cabelo/")
export const caminhoCategoria: Record<string, string> = Object.fromEntries(
  listaServicos.map((servico) => [servico.nome, `/servicos/${servico.slug}/`])
);

export const listaServicosDestaque = [
  cabelo,
  depilacao,
  maquiagem,
  saudeCapilar,
  sobrancelhas,
  unhas,
] as const;
