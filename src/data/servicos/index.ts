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

export const listaServicosDestaque = [
  cabelo,
  depilacao,
  maquiagem,
  saudeCapilar,
  sobrancelhas,
  unhas,
] as const;
