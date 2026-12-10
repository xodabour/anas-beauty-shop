import type { Procedimento } from "../../types/procedimento";

import { config } from "../config";
import { imagens } from "../imagens";
import { precos } from "../precos";
import { perguntaSinal } from "../agendamento";

export const depilacaoBuco: Procedimento = {
  slug: "depilacao-buco",

  categoria: "Depilação",

  nome: "Depilação Buço",

  tituloSeo: "Depilação de Buço em Balneário Camboriú | Ana's Beauty Shop",

  descricaoSeo:
    `Depilação de buço em Balneário Camboriú por ${precos.depilacaoBuco}. Procedimento rápido, delicado e cuidadoso no Ana's Beauty Shop.`,

  titulo: "Depilação de Buço em Balneário Camboriú",

  subtitulo:
    "Remoção delicada dos pelos do buço para uma pele mais uniforme e bem cuidada.",

  imagemHero: imagens.depilacao,

  imagemDestaque: imagens.depilacao,

  preco: precos.depilacaoBuco,

  whatsapp: config.whatsapp(
    "Olá! Gostaria de agendar uma depilação do buço."
  ),

  introducao: [
    "A depilação de buço é um procedimento rápido e delicado para remover os pelos da região acima dos lábios.",
    "No Ana's Beauty Shop, o atendimento é feito com cuidado para preservar o conforto da cliente e entregar um acabamento limpo.",
    "É uma excelente opção para quem deseja uma aparência mais uniforme e uma pele bem cuidada."
  ],

  beneficios: [
    "Procedimento rápido",
    "Acabamento delicado",
    "Pele mais uniforme",
    "Mais conforto",
    "Atendimento cuidadoso"
  ],

  faq: [
    {
      pergunta: "Qual o valor da depilação de buço?",
      resposta: `A depilação de buço custa ${precos.depilacaoBuco}.`
    },
    {
      pergunta: "Preciso agendar?",
      resposta: "Sim. Recomendamos agendar pelo WhatsApp."
    },
    {
      pergunta: "A depilação de buço é rápida?",
      resposta: "Sim. É um procedimento rápido e prático."
    },
    {
      pergunta: "A pele pode ficar sensível?",
      resposta:
        "Pode haver sensibilidade temporária, por isso orientamos evitar sol e produtos irritantes logo após o procedimento."
    },
    perguntaSinal,
    {
      pergunta: "Onde fica o salão?",
      resposta: "Rua 1536, nº 719, Centro, Balneário Camboriú - SC."
    }
  ]
};