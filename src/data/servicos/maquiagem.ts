import { config } from "../config";
import { imagens } from "../imagens";
import type { ServicoCategoria } from "../../types/servico";
import { perguntaSinal } from "../agendamento";

export const maquiagem = {
  slug: "maquiagem",

  nome: "Maquiagem",

  tituloSeo: "Maquiagem em Balneário Camboriú | Ana's Beauty Shop",

  descricaoSeo:
    "Maquiagem em Balneário Camboriú para festas, eventos, formaturas, casamentos e noivas. Atendimento profissional no Ana's Beauty Shop.",

  titulo: "Maquiagem em Balneário Camboriú",

  subtitulo:
    "Produções elegantes para realçar sua beleza em eventos, festas, casamentos e ocasiões especiais.",

  imagemHero: imagens.maquiagem,

  imagemDestaque: imagens.maquiagem,

  imagemHome: imagens.maquiagem,

  keywords: "maquiagem Balneário Camboriú, maquiagem social, maquiagem para festa, maquiagem para noiva, maquiagem para formatura",

  resumoHome: "Produções sofisticadas para eventos, festas e ocasiões especiais, realçando sua beleza com elegância.",

  estatisticasServicosLabel: "Serviços de maquiagem",

  galeria: [
    imagens.maquiagem,
    imagens.maquiagem,
    imagens.maquiagem,
    imagens.maquiagem,
  ],

  whatsapp: config.whatsapp(
    "Olá! Gostaria de agendar um horário para maquiagem."
  ),

  introducao: [
    "No Ana's Beauty Shop, a maquiagem é pensada para valorizar sua beleza natural com sofisticação, técnica e acabamento elegante.",
    "Realizamos maquiagens para festas, eventos, formaturas, casamentos, ensaios fotográficos e noivas, sempre respeitando o estilo e a personalidade de cada cliente.",
    "Cada produção é feita com atenção aos detalhes, produtos de qualidade e um atendimento acolhedor no Centro de Balneário Camboriú."
  ],

  servicosOferecidos: [
    {
      titulo: "Maquiagem Social",
      texto:
        "Produção elegante para jantares, encontros, eventos sociais e ocasiões especiais.",
      procedimentoSlug: "maquiagem"
    },
    {
      titulo: "Maquiagem para Festa",
      texto:
        "Make com acabamento sofisticado para aniversários, formaturas e eventos noturnos."
    },
    {
      titulo: "Maquiagem para Noiva",
      texto:
        "Produção especial para o grande dia, com atenção à durabilidade, beleza e emoção do momento."
    },
    {
      titulo: "Maquiagem para Madrinha",
      texto:
        "Visual elegante e harmônico para madrinhas e convidadas de casamento."
    },
    {
      titulo: "Maquiagem para Fotos",
      texto:
        "Produção pensada para ensaios fotográficos, vídeos e conteúdos profissionais."
    },
    {
      titulo: "Preparação de Pele",
      texto:
        "Pele bem preparada para garantir acabamento bonito, uniforme e duradouro."
    }
  ],

  diferenciais: [
    {
      titulo: "Acabamento sofisticado",
      texto:
        "Maquiagens com acabamento elegante, valorizando seus traços naturais."
    },
    {
      titulo: "Produtos de qualidade",
      texto:
        "Utilizamos produtos adequados para proporcionar beleza, conforto e durabilidade."
    },
    {
      titulo: "Atendimento personalizado",
      texto:
        "Cada maquiagem é pensada de acordo com seu estilo, ocasião e preferência."
    },
    {
      titulo: "Ambiente acolhedor",
      texto:
        "Um espaço tranquilo e elegante para você se preparar com calma."
    },
    {
      titulo: "Produção para ocasiões especiais",
      texto:
        "Atendemos festas, casamentos, formaturas, eventos e ensaios."
    }
  ],

  etapas: [
    {
      numero: "01",
      titulo: "Agendamento",
      texto:
        "Você agenda pelo WhatsApp e informa a ocasião da maquiagem."
    },
    {
      numero: "02",
      titulo: "Alinhamento",
      texto:
        "Conversamos sobre estilo, referências, roupa, horário e resultado desejado."
    },
    {
      numero: "03",
      titulo: "Produção",
      texto:
        "A maquiagem é realizada com técnica, cuidado e atenção aos detalhes."
    },
    {
      numero: "04",
      titulo: "Finalização",
      texto:
        "Você sai pronta para viver seu momento com segurança e beleza."
    }
  ],

  faq: [
    {
      pergunta: "Preciso agendar maquiagem com antecedência?",
      resposta:
        "Sim. Recomendamos agendar com antecedência, principalmente para finais de semana, festas e casamentos."
    },
    {
      pergunta: "Vocês fazem maquiagem para noiva?",
      resposta:
        "Sim. Realizamos maquiagem para noivas, madrinhas, convidadas e eventos especiais."
    },
    {
      pergunta: "A maquiagem dura bastante?",
      resposta:
        "A durabilidade depende da pele, clima e ocasião, mas utilizamos técnicas e produtos adequados para melhor fixação."
    },
    {
      pergunta: "Posso levar referências de maquiagem?",
      resposta:
        "Sim. É recomendado levar referências para alinharmos o estilo desejado."
    },
    {
      pergunta: "Vocês fazem preparação de pele?",
      resposta:
        "Sim. A preparação de pele faz parte do processo para um acabamento bonito e uniforme."
    },
    perguntaSinal,
    {
      pergunta: "Onde fica o salão?",
      resposta:
        "Estamos na Rua 1536, nº 719, Centro, Balneário Camboriú - SC."
    }
  ]
} satisfies ServicoCategoria;
