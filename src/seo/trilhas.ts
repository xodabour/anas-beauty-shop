// Trilhas de navegação de cada tipo de página (usadas pelos dados para o Google e pela trilha visível)
import { caminhoCategoria } from "../data/servicos";
import type { PostBlog } from "../types/blog";
import type { BreadcrumbItem } from "../types/componentes";
import type { Procedimento } from "../types/procedimento";
import type { ServicoCategoria } from "../types/servico";

const inicio: BreadcrumbItem = { nome: "Início", caminho: "/" };
const servicos: BreadcrumbItem = { nome: "Serviços", caminho: "/servicos/" };

const blog: BreadcrumbItem = { nome: "Blog", caminho: "/blog/" };

export const trilhaBlog = (): BreadcrumbItem[] => [inicio, blog];

export const trilhaPost = (post: PostBlog): BreadcrumbItem[] => [
  inicio,
  blog,
  { nome: post.data.titulo, caminho: `/blog/${post.id}/` },
];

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
