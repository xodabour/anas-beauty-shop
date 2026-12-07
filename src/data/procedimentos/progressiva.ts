import type { Procedimento } from "../../types/procedimento";

import { config } from "../config";
import { imagens } from "../imagens";
import { precos } from "../precos";
import { perguntaSinal } from "../agendamento";

export const progressiva: Procedimento = {
  slug: "progressiva",

  categoria: "Cabelo",

  nome: "Progressiva",

  tituloSeo: "Progressiva em Balneário Camboriú | Ana's Beauty Shop",

  descricaoSeo:
    "Progressiva em Balneário Camboriú para alinhamento dos fios, redução de volume, brilho e controle do frizz. Agende no Ana's Beauty Shop.",

  titulo: "Progressiva em Balneário Camboriú",

  subtitulo:
    "Alinhamento dos fios, redução de volume e controle do frizz com um acabamento elegante e sofisticado.",

  imagemHero: imagens.cabelo,

  imagemDestaque: imagens.cabelo,

  preco: precos.avaliacao,

  whatsapp: config.whatsapp(
    "Olá! Gostaria de agendar uma avaliação para progressiva."
  ),

  introducao: [
    "A progressiva é indicada para quem deseja fios mais alinhados, com menos volume e mais praticidade na rotina.",
    "No Ana's Beauty Shop, o procedimento é realizado após uma avaliação dos fios, considerando histórico químico, comprimento, volume e objetivo da cliente.",
    "Por isso, o valor da progressiva pode variar conforme o tipo e tamanho do cabelo, garantindo um atendimento mais justo, seguro e personalizado."
  ],

  beneficios: [
    "Redução do frizz",
    "Fios mais alinhados",
    "Mais brilho e maciez",
    "Maior praticidade no dia a dia",
    "Acabamento elegante"
  ],

  faq: [
    {
      pergunta: "Quanto custa uma progressiva?",
      resposta:
        "O valor depende do comprimento, volume e estado atual dos fios. Recomendamos uma avaliação pelo WhatsApp ou presencialmente."
    },
    {
      pergunta: "A progressiva reduz o volume?",
      resposta:
        "Sim. A progressiva ajuda a alinhar os fios, reduzir volume e controlar o frizz."
    },
    {
      pergunta: "Preciso agendar?",
      resposta:
        "Sim. O agendamento é recomendado para garantir o melhor horário e uma avaliação adequada."
    },
    perguntaSinal,
    {
      pergunta: "Onde fica o salão?",
      resposta:
        "Estamos na Rua 1536, nº 719, Centro, Balneário Camboriú - SC."
    }
  ]
};