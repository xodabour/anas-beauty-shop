import type { Procedimento } from "../../types/procedimento";

import { config } from "../config";
import { imagens } from "../imagens";
import { precos } from "../precos";
import { perguntaSinal } from "../agendamento";

export const blindagem: Procedimento = {
  slug: "blindagem",

  categoria: "Unhas",

  nome: "Blindagem de Unhas",

  tituloSeo: "Blindagem de Unhas em Balneário Camboriú | Ana's Beauty Shop",

  descricaoSeo:
    `Blindagem de unhas em Balneário Camboriú por ${precos.blindagem}. Fortaleça suas unhas naturais com acabamento elegante e maior durabilidade no Ana's Beauty Shop.`,

  titulo: "Blindagem de Unhas em Balneário Camboriú",

  subtitulo:
    "Proteção, resistência e brilho para quem deseja manter as unhas naturais sempre bonitas.",

  imagemHero: imagens.unhas,

  imagemDestaque: imagens.unhas,

  preco: precos.blindagem,

  whatsapp: config.whatsapp(
    "Olá! Gostaria de agendar uma blindagem de unhas."
  ),

  introducao: [
    "A blindagem de unhas é indicada para quem deseja fortalecer as unhas naturais sem realizar alongamentos.",
    "O procedimento cria uma camada protetora que aumenta a resistência, reduz quebras e proporciona um acabamento com brilho intenso.",
    "No Ana's Beauty Shop, utilizamos produtos profissionais para garantir um resultado bonito, resistente e confortável."
  ],

  beneficios: [
    "Fortalece as unhas naturais",
    "Reduz quebras",
    "Mais brilho",
    "Maior durabilidade do esmalte",
    "Acabamento elegante"
  ],

  faq: [
    {
      pergunta: "Qual o valor da blindagem de unhas?",
      resposta:
        `A blindagem de unhas custa ${precos.blindagem}.`
    },
    {
      pergunta: "Blindagem é a mesma coisa que alongamento?",
      resposta:
        "Não. A blindagem fortalece as unhas naturais, enquanto o alongamento aumenta o comprimento das unhas."
    },
    {
      pergunta: "Para quem a blindagem é indicada?",
      resposta:
        "É ideal para pessoas com unhas naturais frágeis, que quebram facilmente ou desejam maior durabilidade da esmaltação."
    },
    {
      pergunta: "Quanto tempo dura a blindagem?",
      resposta:
        "A durabilidade depende do crescimento natural das unhas e dos cuidados diários, sendo recomendada a manutenção periódica."
    },
    perguntaSinal,
    {
      pergunta: "Onde fica o salão?",
      resposta:
        "Estamos na Rua 1536, nº 719, Centro, Balneário Camboriú - SC."
    }
  ]
};