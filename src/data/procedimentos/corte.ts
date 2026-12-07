import type { Procedimento } from "../../types/procedimento";

import { config } from "../config";
import { imagens } from "../imagens";
import { precos } from "../precos";
import { perguntaSinal } from "../agendamento";

export const corte: Procedimento = {
  slug: "corte",

  categoria: "Cabelo",

  nome: "Corte",

  tituloSeo: "Corte Feminino em Balneário Camboriú | Ana's Beauty Shop",

  descricaoSeo:
    "Corte feminino em Balneário Camboriú com atendimento personalizado para valorizar seu rosto, estilo e beleza natural no Ana's Beauty Shop.",

  titulo: "Corte Feminino em Balneário Camboriú",

  subtitulo:
    "Cortes pensados para valorizar seu formato de rosto, estilo pessoal e rotina com elegância e sofisticação.",

  imagemHero: imagens.cabelo,

  imagemDestaque: imagens.cabelo,

  preco: precos.avaliacao,

  whatsapp: config.whatsapp(
    "Olá! Gostaria de agendar um corte feminino."
  ),

  introducao: [
    "O corte feminino é uma forma de renovar o visual, valorizar os traços e trazer mais praticidade para o dia a dia.",
    "No Ana's Beauty Shop, cada corte é pensado de forma personalizada, considerando o formato do rosto, tipo de cabelo, estilo da cliente e resultado desejado.",
    "O atendimento é realizado com cuidado, escuta e técnica para entregar um resultado elegante, natural e alinhado à sua personalidade."
  ],

  beneficios: [
    "Visual renovado",
    "Mais leveza aos fios",
    "Corte personalizado",
    "Valorização do rosto",
    "Praticidade no dia a dia"
  ],

  faq: [
    {
      pergunta: "Preciso agendar horário para corte?",
      resposta:
        "Sim. Recomendamos agendar pelo WhatsApp para garantir o melhor horário."
    },
    {
      pergunta: "Vocês fazem corte feminino?",
      resposta:
        "Sim. Realizamos cortes femininos personalizados conforme estilo, formato do rosto e tipo de cabelo."
    },
    {
      pergunta: "O valor do corte é fixo?",
      resposta:
        "O valor pode variar conforme o serviço, finalização e avaliação profissional."
    },
    {
      pergunta: "Posso levar referência de corte?",
      resposta:
        "Sim. É recomendado trazer referências para alinharmos melhor o resultado desejado."
    },
    perguntaSinal,
    {
      pergunta: "Onde fica o salão?",
      resposta:
        "Estamos na Rua 1536, nº 719, Centro, Balneário Camboriú - SC."
    }
  ]
};