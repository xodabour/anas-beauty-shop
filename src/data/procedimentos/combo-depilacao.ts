import { config } from "../config";
import { imagens } from "../imagens";
import { formatarReais, precos, valorEmReais } from "../precos";
import { perguntaSinal } from "../agendamento";

// Serviços do combo: o total avulso e a economia saem de precos.ts
const avulsos = [
  precos.depilacaoPernaInteira,
  precos.depilacaoVirilhaCompleta,
  precos.depilacaoAxila,
  precos.depilacaoGluteos,
];
const totalAvulso = avulsos.reduce((soma, preco) => soma + valorEmReais(preco), 0);
const economia = formatarReais(totalAvulso - valorEmReais(precos.comboDepilacao));

export const comboDepilacao = {
  slug: "combo-depilacao",

  categoria: "Depilação",

  nome: "Combo de Depilação",

  tituloSeo: "Combo de Depilação em Balneário Camboriú | Ana's Beauty Shop",

  descricaoSeo:
    `Combo de depilação em Balneário Camboriú por ${precos.comboDepilacao}. Inclui perna inteira, virilha completa, axila e glúteos com economia e atendimento profissional.`,

  titulo: "Combo de Depilação em Balneário Camboriú",

  subtitulo:
    "Mais praticidade, economia e uma pele completamente renovada em um único atendimento.",

  imagemHero: imagens.depilacao,

  imagemDestaque: imagens.depilacao,

  preco: precos.comboDepilacao,

  whatsapp: config.whatsapp(
    "Olá! Gostaria de agendar um Combo de Depilação."
  ),

  introducao: [
    "O Combo de Depilação foi criado para quem deseja realizar os principais procedimentos corporais em uma única sessão, economizando tempo e dinheiro.",
    "O pacote reúne os serviços mais procurados do salão com um valor especial e atendimento realizado com toda a atenção, higiene e conforto.",
    "É uma excelente opção para quem busca praticidade, bem-estar e uma pele lisa por muito mais tempo."
  ],

  beneficios: [
    `Economia de ${economia}`,
    "Quatro procedimentos em uma única sessão",
    "Mais praticidade",
    "Pele completamente lisa",
    "Excelente custo-benefício"
  ],

  servicosInclusos: [
    "Perna Inteira",
    "Virilha Completa",
    "Axila",
    "Glúteos"
  ],

  faq: [
    {
      pergunta: "Quanto custa o Combo de Depilação?",
      resposta:
        `O Combo de Depilação custa ${precos.comboDepilacao}.`
    },
    {
      pergunta: "Quanto economizo escolhendo o combo?",
      resposta:
        `Os serviços separados totalizam ${formatarReais(totalAvulso)}. No combo você paga ${precos.comboDepilacao}, economizando ${economia}.`
    },
    {
      pergunta: "Quais serviços estão incluídos?",
      resposta:
        "Perna inteira, virilha completa, axila e glúteos."
    },
    {
      pergunta: "Preciso fazer todos os procedimentos no mesmo dia?",
      resposta:
        "Recomendamos realizar todos no mesmo atendimento para aproveitar toda a praticidade do pacote."
    },
    perguntaSinal,
    {
      pergunta: "Onde fica o salão?",
      resposta:
        "Estamos na Rua 1536, nº 719, Centro, Balneário Camboriú - SC."
    }
  ]
};