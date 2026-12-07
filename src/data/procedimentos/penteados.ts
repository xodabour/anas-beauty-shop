import type { Procedimento } from "../../types/procedimento";

import { config } from "../config";
import { imagens } from "../imagens";
import { precos } from "../precos";
import { perguntaSinal } from "../agendamento";

export const penteados: Procedimento = {
  slug: "penteados",

  categoria: "Cabelo",

  nome: "Penteados",

  tituloSeo: "Penteados em Balneário Camboriú | Ana's Beauty Shop",

  descricaoSeo:
    "Penteados em Balneário Camboriú para festas, casamentos, formaturas e ocasiões especiais no Ana's Beauty Shop.",

  titulo: "Penteados em Balneário Camboriú",

  subtitulo:
    "Produções elegantes para eventos, festas, casamentos e momentos especiais.",

  imagemHero: imagens.cabelo,

  imagemDestaque: imagens.cabelo,

  preco: precos.avaliacao,

  whatsapp: config.whatsapp(
    "Olá! Gostaria de agendar um penteado."
  ),

  introducao: [
    "Os penteados são ideais para quem deseja uma produção especial, elegante e bem finalizada para eventos importantes.",
    "No Ana's Beauty Shop, cada penteado é pensado de acordo com a ocasião, estilo da cliente, tipo de cabelo e resultado desejado.",
    "Atendemos produções para festas, casamentos, formaturas, ensaios fotográficos e momentos especiais."
  ],

  beneficios: [
    "Produção elegante",
    "Acabamento profissional",
    "Ideal para eventos",
    "Valorização do visual",
    "Resultado personalizado"
  ],

  faq: [
    {
      pergunta: "Preciso agendar penteado com antecedência?",
      resposta:
        "Sim. Para eventos, recomendamos agendar com antecedência para garantir disponibilidade."
    },
    {
      pergunta: "Vocês fazem penteados para casamento?",
      resposta:
        "Sim. Realizamos penteados para casamentos, festas, formaturas e ocasiões especiais."
    },
    {
      pergunta: "Posso levar referência do penteado?",
      resposta:
        "Sim. É recomendado levar referências para alinharmos o estilo desejado."
    },
    {
      pergunta: "O valor do penteado é fixo?",
      resposta:
        "O valor pode variar conforme o tipo de penteado, comprimento e complexidade da produção."
    },
    perguntaSinal,
    {
      pergunta: "Onde fica o salão?",
      resposta:
        "Estamos na Rua 1536, nº 719, Centro, Balneário Camboriú - SC."
    }
  ]
};