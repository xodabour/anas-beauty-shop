// Trilhas de navegação de cada tipo de página (usadas pelos dados para o Google e pela trilha visível)
import { caminhoCategoria } from "../data/servicos";
import type { BreadcrumbItem } from "../types/componentes";
import type { Procedimento } from "../types/procedimento";
import type { ServicoCategoria } from "../types/servico";

const inicio: BreadcrumbItem = { nome: "Início", caminho: "/" };
const servicos: BreadcrumbItem = { nome: "Serviços", caminho: "/servicos/" };

export const trilhaServicos = (): BreadcrumbItem[] => [inicio, servicos];

export const trilhaCategoria = (servico: ServicoCategoria): BreadcrumbItem[] => [
  inicio,
  servicos,
  { nome: servico.nome, caminho: `/servicos/${servico.slug}/` },
];

export function trilhaProcedimento(procedimento: Procedimento): BreadcrumbItem[] {
  const caminhoDaCategoria = caminhoCategoria[procedimento.categoria];

  return [
    inicio,
    servicos,
    ...(caminhoDaCategoria ? [{ nome: procedimento.categoria, caminho: caminhoDaCategoria }] : []),
    { nome: procedimento.nome, caminho: `/procedimentos/${procedimento.slug}/` },
  ];
}
