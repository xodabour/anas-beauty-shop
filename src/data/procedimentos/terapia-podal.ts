import type { Procedimento } from "../../types/procedimento";

import { config } from "../config";
import { imagens } from "../imagens";
import { precos } from "../precos";
import { perguntaSinal } from "../agendamento";

export const terapiaPodal: Procedimento = {
  slug: "terapia-podal",

  categoria: "Unhas",

  nome: "Terapia Podal",

  tituloSeo: "Terapia Podal em Balneário Camboriú | Ana's Beauty Shop",

  descricaoSeo:
    `Terapia podal em Balneário Camboriú por ${precos.terapiaPodal}. Cuidados especializados para promover conforto, bem-estar e saúde dos pés no Ana's Beauty Shop.`,

  titulo: "Terapia Podal em Balneário Camboriú",

  subtitulo:
    "Mais conforto, saúde e bem-estar para os seus pés com um atendimento cuidadoso e especializado.",

  imagemHero: imagens.unhas,

  imagemDestaque: imagens.unhas,

  preco: precos.terapiaPodal,

  whatsapp: config.whatsapp(
    "Olá! Gostaria de agendar uma terapia podal."
  ),

  introducao: [
    "A terapia podal é um cuidado especializado voltado para a saúde, conforto e bem-estar dos pés.",
    "O procedimento auxilia na remoção de calosidades, melhora a aparência da pele e proporciona uma sensação de leveza e relaxamento.",
    "No Ana's Beauty Shop, cada atendimento é realizado com higiene, atenção aos detalhes e foco no conforto da cliente."
  ],

  beneficios: [
    "Mais conforto ao caminhar",
    "Redução de calosidades",
    "Pés mais saudáveis",
    "Sensação de bem-estar",
    "Atendimento especializado"
  ],

  faq: [
    {
      pergunta: "Qual o valor da terapia podal?",
      resposta:
        `A terapia podal custa ${precos.terapiaPodal}.`
    },
    {
      pergunta: "Para quem a terapia podal é indicada?",
      resposta:
        "É indicada para pessoas que desejam melhorar a saúde, aparência e conforto dos pés."
    },
    {
      pergunta: "A terapia podal substitui atendimento médico?",
      resposta:
        "Não. A terapia podal é um cuidado estético e preventivo. Em casos de problemas de saúde, recomendamos procurar um profissional da área médica."
    },
    {
      pergunta: "Preciso agendar horário?",
      resposta:
        "Sim. O agendamento é recomendado para garantir um atendimento tranquilo e personalizado."
    },
    perguntaSinal,
    {
      pergunta: "Onde fica o salão?",
      resposta:
        "Estamos na Rua 1536, nº 719, Centro, Balneário Camboriú - SC."
    }
  ]
};