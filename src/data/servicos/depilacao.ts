import { config } from "../config";
import { imagens } from "../imagens";
import type { ServicoCategoria } from "../../types/servico";
import { perguntaSinal } from "../agendamento";

export const depilacao = {
  slug: "depilacao",

  nome: "Depilação",

  tituloSeo: "Depilação em Balneário Camboriú | Ana's Beauty Shop",

  descricaoSeo:
    "Depilação feminina em Balneário Camboriú. Depilação facial, corporal, buço, axilas, pernas e virilha com atendimento profissional e ambiente acolhedor.",

  titulo: "Depilação Feminina em Balneário Camboriú",

  subtitulo:
    "Pele lisa, macia e bem cuidada com técnicas realizadas por profissionais qualificadas em um ambiente confortável e sofisticado.",

  imagemHero: imagens.depilacao,

  imagemDestaque: imagens.depilacao,

  imagemHome: imagens.depilacao,

  keywords: "depilação Balneário Camboriú, depilação feminina, depilação facial, depilação corporal, depilação virilha, depilação pernas, depilação axilas",

  resumoHome: "Técnicas de depilação que proporcionam conforto, suavidade e uma pele bem cuidada, valorizando sua beleza e bem-estar.",

  estatisticasServicosLabel: "Serviços de depilação",

  galeria: [
    imagens.depilacao,
    imagens.depilacao,
    imagens.depilacao,
    imagens.depilacao,
  ],

  whatsapp: config.whatsapp(
    "Olá! Gostaria de agendar uma depilação."
  ),

  introducao: [
    "Na Ana's Beauty Shop, a depilação é realizada com atenção ao conforto, higiene e bem-estar da cliente.",
    "Oferecemos procedimentos para diferentes regiões do corpo, utilizando técnicas adequadas para proporcionar uma experiência mais confortável e um excelente resultado.",
    "Nosso objetivo é oferecer uma pele lisa, bonita e bem cuidada em um ambiente sofisticado no Centro de Balneário Camboriú."
  ],

  servicosOferecidos: [
    {
      titulo: "Depilação Facial",
      texto:
        "Remoção dos pelos faciais com cuidado e precisão para um acabamento delicado.",
      procedimentoSlug: "depilacao-rosto"
    },
    {
      titulo: "Buço",
      texto:
        "Procedimento rápido para remover os pelos da região do buço, deixando a pele uniforme.",
      procedimentoSlug: "depilacao-buco"
    },
    {
      titulo: "Axilas",
      texto:
        "Depilação das axilas com conforto e acabamento limpo.",
      procedimentoSlug: "depilacao-axila"
    },
    {
      titulo: "Braços",
      texto:
        "Pele lisa e macia com técnicas adequadas para cada tipo de pele."
    },
    {
      titulo: "Pernas",
      texto:
        "Depilação completa ou meia perna para um resultado duradouro.",
      procedimentoSlug: "depilacao-perna-inteira"
    },
    {
      titulo: "Virilha",
      texto:
        "Procedimento realizado com discrição, higiene e cuidado para maior conforto.",
      procedimentoSlug: "depilacao-virilha"
    },
    {
      titulo: "Depilação Corporal",
      texto:
        "Atendimento personalizado para diferentes regiões do corpo.",
      procedimentoSlug: "combo-depilacao"
    }
  ],

  diferenciais: [
    {
      titulo: "Ambiente Higienizado",
      texto:
        "Seguimos rigorosos cuidados de higiene em todos os procedimentos."
    },
    {
      titulo: "Atendimento Humanizado",
      texto:
        "Cada cliente recebe atenção individual para uma experiência mais confortável."
    },
    {
      titulo: "Profissionais Qualificadas",
      texto:
        "Equipe preparada para realizar os procedimentos com segurança."
    },
    {
      titulo: "Conforto",
      texto:
        "Ambiente climatizado e acolhedor para proporcionar tranquilidade durante o atendimento."
    },
    {
      titulo: "Excelente Localização",
      texto:
        "Estamos no Centro de Balneário Camboriú, com fácil acesso."
    }
  ],

  etapas: [
    {
      numero: "01",
      titulo: "Agendamento",
      texto:
        "Escolha o melhor horário através do WhatsApp."
    },
    {
      numero: "02",
      titulo: "Avaliação",
      texto:
        "Conversamos sobre o procedimento e esclarecemos todas as dúvidas."
    },
    {
      numero: "03",
      titulo: "Depilação",
      texto:
        "O procedimento é realizado com cuidado, higiene e conforto."
    },
    {
      numero: "04",
      titulo: "Cuidados",
      texto:
        "Orientamos sobre os cuidados após a depilação para preservar o resultado."
    }
  ],

  faq: [
    {
      pergunta: "Preciso agendar horário?",
      resposta:
        "Sim. Recomendamos realizar o agendamento para garantir disponibilidade."
    },
    {
      pergunta: "A depilação dói?",
      resposta:
        "A sensibilidade varia de pessoa para pessoa, mas buscamos proporcionar o máximo de conforto durante o procedimento."
    },
    {
      pergunta: "Posso depilar qualquer região?",
      resposta:
        "Sim. Trabalhamos com depilação facial e corporal feminina."
    },
    {
      pergunta: "Quanto tempo dura o resultado?",
      resposta:
        "O tempo pode variar conforme o crescimento dos pelos, mas normalmente a pele permanece lisa por várias semanas."
    },
    perguntaSinal,
    {
      pergunta: "Onde fica o salão?",
      resposta:
        "Rua 1536, nº 719, Centro, Balneário Camboriú - SC."
    }
  ]
} satisfies ServicoCategoria;
