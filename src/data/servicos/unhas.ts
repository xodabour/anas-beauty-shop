import { config } from "../config";
import { imagens } from "../imagens";
import type { ServicoCategoria } from "../../types/servico";
import { perguntaSinal } from "../agendamento";

export const unhas = {
  slug: "unhas",

  nome: "Unhas",

  tituloSeo: "Manicure e Pedicure em Balneário Camboriú",

  descricaoSeo:
    "Manicure e pedicure em Balneário Camboriú. Unhas decoradas, esmaltação, gel, alongamento, manutenção, spa dos pés e cuidados completos no Ana's Beauty Shop.",

  titulo: "Manicure e Pedicure em Balneário Camboriú",

  subtitulo:
    "Unhas bem cuidadas, elegantes e com acabamento impecável para valorizar sua beleza em cada detalhe.",

  imagemHero: imagens.unhas,

  imagemDestaque: imagens.unhas,

  imagemHome: imagens.unhasAtendimento,

  keywords: "manicure Balneário Camboriú, pedicure Balneário Camboriú, unhas em gel, alongamento de unhas, esmaltação em gel, nail art",

  resumoHome: "Unhas impecáveis com acabamento elegante e cuidado em cada detalhe.",

  estatisticasServicosLabel: "Serviços de unhas",

  galeria: [
    imagens.unhas,
    imagens.unhas,
    imagens.unhas,
    imagens.unhas,
  ],

  whatsapp: config.whatsapp(
    "Olá! Gostaria de agendar um horário para unhas."
  ),

  introducao: [
    "No Ana's Beauty Shop, o cuidado com as unhas é realizado com atenção aos detalhes, higiene e acabamento elegante.",
    "Oferecemos manicure, pedicure, esmaltação, unhas em gel, alongamento, manutenção, spa dos pés e cuidados personalizados para deixar suas unhas bonitas e bem cuidadas.",
    "Cada atendimento é pensado para proporcionar conforto, beleza e uma experiência sofisticada no Centro de Balneário Camboriú."
  ],

  servicosOferecidos: [
    {
      titulo: "Manicure",
      texto:
        "Cuidado completo com as unhas das mãos, acabamento delicado e esmaltação elegante.",
      procedimentoSlug: "manicure"
    },
    {
      titulo: "Pedicure",
      texto:
        "Cuidados para os pés com higiene, conforto e acabamento impecável.",
      procedimentoSlug: "pedicure"
    },
    {
      titulo: "Esmaltação",
      texto:
        "Aplicação de esmalte com acabamento bonito, uniforme e duradouro."
    },
    {
      titulo: "Esmaltação em Gel",
      texto:
        "Ideal para quem busca brilho intenso, resistência e maior durabilidade.",
      procedimentoSlug: "esmaltacao-em-gel"
    },
    {
      titulo: "Alongamento de Unhas",
      texto:
        "Técnica para quem deseja unhas mais longas, elegantes e bem estruturadas.",
      procedimentoSlug: "fibra-de-vidro"
    },
    {
      titulo: "Manutenção",
      texto:
        "Manutenção das unhas em gel ou alongamento para preservar beleza, formato e resistência.",
      procedimentoSlug: "manutencao-fibra-de-vidro"
    },
    {
      titulo: "Spa dos Pés",
      texto:
        "Momento de cuidado e relaxamento para deixar os pés mais macios e bem cuidados.",
      procedimentoSlug: "terapia-podal"
    },
    {
      titulo: "Cuticulagem",
      texto:
        "Cuidado delicado com as cutículas para um acabamento limpo e sofisticado."
    },
    {
      titulo: "Nail Art",
      texto:
        "Decorações personalizadas para deixar suas unhas ainda mais estilosas."
    }
  ],

  diferenciais: [
    {
      titulo: "Higiene e cuidado",
      texto:
        "Cada atendimento é realizado com atenção à limpeza, segurança e conforto."
    },
    {
      titulo: "Acabamento elegante",
      texto:
        "Trabalhamos com atenção aos detalhes para entregar unhas bonitas e bem finalizadas."
    },
    {
      titulo: "Atendimento personalizado",
      texto:
        "Você escolhe o estilo, formato e acabamento que mais combinam com você."
    },
    {
      titulo: "Ambiente sofisticado",
      texto:
        "Um espaço acolhedor e elegante para transformar seu momento de beleza."
    },
    {
      titulo: "Durabilidade",
      texto:
        "Técnicas pensadas para manter suas unhas bonitas por mais tempo."
    }
  ],

  etapas: [
    {
      numero: "01",
      titulo: "Agendamento",
      texto:
        "Você escolhe o melhor horário pelo WhatsApp."
    },
    {
      numero: "02",
      titulo: "Escolha do estilo",
      texto:
        "Definimos formato, cor, acabamento e detalhes conforme sua preferência."
    },
    {
      numero: "03",
      titulo: "Procedimento",
      texto:
        "O cuidado é realizado com atenção, técnica e higiene."
    },
    {
      numero: "04",
      titulo: "Finalização",
      texto:
        "Você sai com unhas bonitas, elegantes e prontas para qualquer ocasião."
    }
  ],

  faq: [
    {
      pergunta: "Preciso agendar horário?",
      resposta:
        "Sim. Recomendamos agendar pelo WhatsApp para garantir o melhor horário."
    },
    {
      pergunta: "Vocês fazem manicure e pedicure?",
      resposta:
        "Sim. Realizamos manicure, pedicure e cuidados completos para mãos e pés."
    },
    {
      pergunta: "Vocês fazem unhas em gel?",
      resposta:
        "Sim. Trabalhamos com unhas em gel, alongamento e manutenção."
    },
    {
      pergunta: "A esmaltação em gel dura mais?",
      resposta:
        "Sim. A esmaltação em gel costuma ter maior durabilidade e brilho intenso."
    },
    {
      pergunta: "Vocês fazem decoração nas unhas?",
      resposta:
        "Sim. Também realizamos nail art e decorações personalizadas."
    },
    perguntaSinal,
    {
      pergunta: "Onde fica o salão?",
      resposta:
        "Estamos na Rua 1536, nº 719, Centro, Balneário Camboriú - SC."
    }
  ]
} satisfies ServicoCategoria;
