import { config } from "../config";
import { imagens } from "../imagens";
import type { ServicoCategoria } from "../../types/servico";
import { perguntaSinal } from "../agendamento";

export const sobrancelhas = {
  slug: "sobrancelhas",

  nome: "Sobrancelhas",

  tituloSeo: "Sobrancelhas em Balneário Camboriú | Ana's Beauty Shop",

  descricaoSeo:
    "Design de sobrancelhas em Balneário Camboriú. Modelagem, limpeza, henna e cuidados para realçar sua expressão no Ana's Beauty Shop.",

  titulo: "Design de Sobrancelhas em Balneário Camboriú",

  subtitulo:
    "Sobrancelhas bem desenhadas, naturais e harmonizadas para valorizar sua expressão e realçar sua beleza.",

  imagemHero: imagens.sobrancelhas,

  imagemDestaque: imagens.sobrancelhas,

  imagemHome: imagens.sobrancelhas,

  keywords: "design de sobrancelhas Balneário Camboriú, sobrancelhas com henna, limpeza de sobrancelhas, modelagem de sobrancelhas",

  resumoHome: "Design e modelagem para realçar sua expressão natural.",

  estatisticasServicosLabel: "Serviços de sobrancelhas",

  galeria: [
    imagens.sobrancelhas,
    imagens.sobrancelhas,
    imagens.sobrancelhas,
    imagens.sobrancelhas,
  ],

  whatsapp: config.whatsapp(
    "Olá! Gostaria de agendar um horario para sobrancelhas."
  ),

  introducao: [
    "No Ana's Beauty Shop, o design de sobrancelhas é feito com cuidado, precisão e atenção ao formato natural do rosto.",
    "Trabalhamos com modelagem, limpeza, henna e cuidados personalizados para deixar as sobrancelhas mais definidas, equilibradas e elegantes.",
    "Cada atendimento é pensado para valorizar sua expressão de forma natural, respeitando seu estilo e suas características individuais."
  ],

  servicosOferecidos: [
    {
      titulo: "Design de Sobrancelhas",
      texto:
        "Modelagem personalizada para valorizar o olhar e harmonizar o formato do rosto.",
      procedimentoSlug: "design-de-sobrancelhas"
    },
    {
      titulo: "Limpeza de Sobrancelhas",
      texto:
        "Remoção dos pelos em excesso mantendo o desenho natural e elegante."
    },
    {
      titulo: "Henna",
      texto:
        "Aplicação de henna para preencher falhas e dar mais definição às sobrancelhas.",
      procedimentoSlug: "design-de-sobrancelhas-com-henna"
    },
    {
      titulo: "Correção de Formato",
      texto:
        "Ajuste cuidadoso para melhorar simetria, proporção e harmonia do olhar."
    },
    {
      titulo: "Manutenção",
      texto:
        "Cuidado periódico para manter as sobrancelhas sempre bonitas e bem alinhadas."
    }
  ],

  diferenciais: [
    {
      titulo: "Design personalizado",
      texto:
        "Cada sobrancelha é desenhada conforme o formato do rosto e a expressão da cliente."
    },
    {
      titulo: "Resultado natural",
      texto:
        "Buscamos realçar sua beleza sem exageros, mantendo elegância e harmonia."
    },
    {
      titulo: "Atendimento cuidadoso",
      texto:
        "O procedimento é realizado com calma, precisão e atenção aos detalhes."
    },
    {
      titulo: "Higiene e segurança",
      texto:
        "Seguimos cuidados de higiene para proporcionar uma experiência tranquila."
    },
    {
      titulo: "Valorização do olhar",
      texto:
        "Sobrancelhas bem cuidadas ajudam a destacar a expressão e a beleza do rosto."
    }
  ],

  etapas: [
    {
      numero: "01",
      titulo: "Agendamento",
      texto:
        "Você agenda pelo WhatsApp o melhor horário para o atendimento."
    },
    {
      numero: "02",
      titulo: "Avaliação",
      texto:
        "Analisamos o formato natural das sobrancelhas e as características do rosto."
    },
    {
      numero: "03",
      titulo: "Design",
      texto:
        "Realizamos a modelagem com técnica, cuidado e precisão."
    },
    {
      numero: "04",
      titulo: "Finalização",
      texto:
        "Finalizamos com orientações para manter o resultado por mais tempo."
    }
  ],

  faq: [
    {
      pergunta: "Preciso agendar horário?",
      resposta:
        "Sim. O ideal é agendar pelo WhatsApp para garantir disponibilidade."
    },
    {
      pergunta: "Vocês fazem design de sobrancelhas?",
      resposta:
        "Sim. Realizamos design personalizado respeitando o formato do rosto e o estilo da cliente."
    },
    {
      pergunta: "Vocês trabalham com henna?",
      resposta:
        "Sim. A henna pode ser usada para preencher falhas e deixar as sobrancelhas mais definidas."
    },
    {
      pergunta: "O resultado fica natural?",
      resposta:
        "Sim. Nosso objetivo é realçar o olhar mantendo harmonia e naturalidade."
    },
    {
      pergunta: "De quanto em quanto tempo devo fazer manutenção?",
      resposta:
        "O tempo varia conforme o crescimento dos pelos, mas muitas clientes fazem manutenção a cada 15 a 30 dias."
    },
    perguntaSinal,
    {
      pergunta: "Onde fica o salão?",
      resposta:
        "Estamos na Rua 1536, nº 719, Centro, Balneário Camboriú - SC."
    }
  ]
} satisfies ServicoCategoria;
