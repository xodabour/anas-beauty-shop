import { config } from "../config";
import { imagens } from "../imagens";
import type { ServicoCategoria } from "../../types/servico";

export const saudeCapilar = {
  slug: "saude-capilar",

  nome: "Saúde Capilar",

  tituloSeo: "Tratamentos Capilares em Balneário Camboriú | Ana's Beauty Shop",

  descricaoSeo:
    "Tratamentos capilares em Balneário Camboriú. Hidratação, reconstrução, cauterização, cronograma capilar e tratamentos para queda.",

  titulo: "Saúde Capilar em Balneário Camboriú",

  subtitulo:
    "Cuidados especializados para devolver força, brilho, hidratação e saúde aos seus cabelos.",

  imagemHero: imagens.cabelo,

  imagemDestaque: imagens.cabelo,

  imagemHome: imagens.saudeCapilar,

  keywords: "tratamento capilar Balneário Camboriú, hidratação capilar, reconstrução capilar, cauterização, cronograma capilar, tratamento para queda de cabelo",

  resumoHome: "Protocolos capilares para fortalecer, tratar e devolver vida aos fios.",

  estatisticasServicosLabel: "Tratamentos capilares",

  galeria: [
    imagens.cabelo,
    imagens.cabelo,
    imagens.cabelo,
    imagens.cabelo,
  ],

  whatsapp: config.whatsapp(
    "Olá! Gostaria de agendar um horário para tratamento capilar."
  ),

  introducao: [
    "A saúde dos fios começa com um diagnóstico correto. No Ana's Beauty Shop avaliamos cada cabelo para indicar o tratamento mais adequado.",
    "Oferecemos protocolos personalizados para hidratação, reconstrução, nutrição, cauterização e fortalecimento capilar.",
    "Nosso objetivo é recuperar a saúde dos fios e proporcionar cabelos bonitos, resistentes e com brilho natural."
  ],

  servicosOferecidos: [
    {
      titulo: "Hidratação",
      texto:
        "Reposição de água para devolver maciez, brilho e movimento aos cabelos.",
      procedimentoSlug: "hidratacao"
    },
    {
      titulo: "Nutrição",
      texto:
        "Tratamento para devolver lipídios, controlar o frizz e melhorar a elasticidade."
    },
    {
      titulo: "Reconstrução",
      texto:
        "Reposição de massa capilar para fios danificados por química ou calor."
    },
    {
      titulo: "Cronograma Capilar",
      texto:
        "Plano personalizado combinando hidratação, nutrição e reconstrução."
    },
    {
      titulo: "Cauterização",
      texto:
        "Tratamento para fortalecer e selar a fibra capilar."
    },
    {
      titulo: "Tratamento para Queda",
      texto:
        "Cuidados específicos para fortalecimento dos fios e couro cabeludo."
    }
  ],

  diferenciais: [
    {
      titulo: "Avaliação personalizada",
      texto:
        "Cada tratamento é indicado conforme a necessidade do cabelo."
    },
    {
      titulo: "Produtos profissionais",
      texto:
        "Utilizamos linhas profissionais reconhecidas pela qualidade."
    },
    {
      titulo: "Resultados progressivos",
      texto:
        "Os tratamentos ajudam a recuperar a saúde dos fios ao longo do tempo."
    },
    {
      titulo: "Equipe qualificada",
      texto:
        "Profissionais preparadas para indicar o melhor protocolo."
    },
    {
      titulo: "Atendimento acolhedor",
      texto:
        "Cuidamos da beleza e da saúde dos fios em um ambiente sofisticado."
    }
  ],

  etapas: [
    {
      numero: "01",
      titulo: "Avaliação",
      texto:
        "Analisamos a estrutura e as necessidades dos fios."
    },
    {
      numero: "02",
      titulo: "Diagnóstico",
      texto:
        "Indicamos o tratamento mais adequado para o seu cabelo."
    },
    {
      numero: "03",
      titulo: "Tratamento",
      texto:
        "Aplicamos o protocolo escolhido com produtos profissionais."
    },
    {
      numero: "04",
      titulo: "Orientações",
      texto:
        "Você recebe dicas para manter o resultado em casa."
    }
  ],

  faq: [
    {
      pergunta: "Como saber qual tratamento meu cabelo precisa?",
      resposta:
        "Antes do procedimento realizamos uma avaliação para indicar o protocolo mais adequado."
    },
    {
      pergunta: "Cronograma capilar realmente funciona?",
      resposta:
        "Sim. Quando realizado corretamente, ajuda a recuperar cabelos ressecados e danificados."
    },
    {
      pergunta: "Vocês tratam queda de cabelo?",
      resposta:
        "Sim. Temos protocolos voltados ao fortalecimento dos fios e do couro cabeludo."
    },
    {
      pergunta: "Os tratamentos podem ser feitos em cabelos com química?",
      resposta:
        "Sim. O protocolo é adaptado conforme o histórico do cabelo."
    },
    {
      pergunta: "Onde fica o salão?",
      resposta:
        "Rua 1536, nº 719, Centro, Balneário Camboriú - SC."
    }
  ]
} satisfies ServicoCategoria;
