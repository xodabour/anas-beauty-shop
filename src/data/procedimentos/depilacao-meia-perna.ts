import type { Procedimento } from "../../types/procedimento";

import { config } from "../config";
import { imagens } from "../imagens";
import { precos } from "../precos";
import { perguntaSinal } from "../agendamento";

export const depilacaoMeiaPerna: Procedimento = {
  slug: "depilacao-meia-perna",

  categoria: "Depilação",

  nome: "Depilação de Meia Perna",

  tituloSeo: "Depilação de Meia Perna em Balneário Camboriú | Ana's Beauty Shop",

  descricaoSeo:
    `Depilação de meia perna em Balneário Camboriú por ${precos.depilacaoMeiaPerna}. Atendimento cuidadoso, pele lisa e conforto no Ana's Beauty Shop.`,

  titulo: "Depilação de Meia Perna em Balneário Camboriú",

  subtitulo:
    "Pele mais lisa, macia e bem cuidada com um procedimento realizado com atenção e conforto.",

  imagemHero: imagens.depilacao,

  imagemDestaque: imagens.depilacao,

  preco: precos.depilacaoMeiaPerna,

  whatsapp: config.whatsapp(
    "Olá! Gostaria de agendar uma depilação de meia perna."
  ),

  introducao: [
    "A depilação de meia perna é indicada para quem deseja uma pele mais lisa, uniforme e com sensação prolongada de cuidado.",
    "No Ana's Beauty Shop, o procedimento é realizado com atenção ao conforto da cliente e cuidado com a pele.",
    "É uma ótima opção para complementar outros procedimentos de depilação corporal e manter a pele sempre bem cuidada."
  ],

  beneficios: [
    "Pele lisa",
    "Mais conforto",
    "Acabamento uniforme",
    "Sensação de leveza",
    "Resultado duradouro"
  ],

  faq: [
    {
      pergunta: "Qual o valor da depilação de meia perna?",
      resposta:
        `A depilação de meia perna custa ${precos.depilacaoMeiaPerna}.`
    },
    {
      pergunta: "Preciso agendar horário?",
      resposta:
        "Sim. Recomendamos agendar pelo WhatsApp para garantir disponibilidade."
    },
    {
      pergunta: "Quanto tempo dura o resultado?",
      resposta:
        "O resultado varia conforme o crescimento dos pelos, mas normalmente dura algumas semanas."
    },
    {
      pergunta: "Posso combinar com perna inteira?",
      resposta:
        "Sim. Também oferecemos depilação de perna inteira e outros procedimentos corporais."
    },
    perguntaSinal,
    {
      pergunta: "Onde fica o salão?",
      resposta:
        "Estamos na Rua 1536, nº 719, Centro, Balneário Camboriú - SC."
    }
  ]
};