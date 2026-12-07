// Textos da página inicial (compartilhados por todos os templates)
import { config } from "../config";
import { imagens } from "../imagens";

export const textosInicio = {
  topo: {
    subtitulo: `Salão de beleza em ${config.cidade}`,
    // O celular e o computador usam frases diferentes
    tituloCelular: "Sua beleza merece a melhor das experiências",
    textoCelular: "Cada detalhe é pensado para realçar sua essência com sofisticação, cuidado e elegância.",
    tituloComputador: "Sua beleza merece uma experiência inesquecível.",
    textoComputador: `Sofisticação, elegância e bem-estar em um ambiente pensado para você em ${config.cidade}.`,
  },

  sobre: {
    rotulo: "Sobre o salão",
    titulo: "Beleza com elegância e cuidado",
    texto: `O ${config.nome} é um espaço criado para valorizar sua beleza, autoestima e bem-estar, oferecendo um atendimento acolhedor em ${config.cidade} - ${config.estado}.`,
  },

  servicos: {
    rotulo: "Nossos Serviços",
    titulo: "Nossos Serviços",
    texto:
      "Do cabelo à depilação, cada detalhe é cuidado com sofisticação, produtos de alta performance e profissionais que entendem o seu estilo.",
  },

  porQueEscolher: {
    rotulo: "Por que escolher",
    titulo: config.nome,
    texto: "Entenda por que somos a escolha de quem busca sofisticação, cuidado e beleza com propósito.",
    motivos: [
      {
        titulo: "Beleza com Propósito",
        texto: "Sua autoestima é valorizada em cada detalhe, com cuidado, elegância e atenção especial.",
      },
      {
        titulo: "Experiência Sensorial",
        texto: "Um ambiente pensado para proporcionar conforto, bem-estar e momentos únicos.",
      },
      {
        titulo: "Profissionais de Excelência",
        texto: "Atendimento cuidadoso para realçar sua beleza com sofisticação e qualidade.",
      },
      {
        titulo: "Ambiente Sofisticado",
        texto: "Um espaço elegante, acolhedor e preparado para tornar sua experiência especial.",
      },
      {
        titulo: "Sempre Com Você",
        texto: "Atendimento próximo, humano e pensado para cada cliente se sentir única.",
      },
    ],
  },

  equipe: {
    rotulo: "Nossa Equipe",
    titulo: "Conheça nossas especialistas",
    texto: "Profissionais que unem técnica, cuidado e paixão por realçar a beleza de cada cliente.",
    pessoas: [
      {
        nome: "Jeise Schroeder",
        cargo: "Especialista em Cabelos",
        foto: imagens.jeise,
        texto:
          "Especialista em cabelos, cortes, escovas, colorações e tratamentos capilares. Seu compromisso é valorizar a beleza de cada cliente com técnica, cuidado e um atendimento personalizado.",
      },
      {
        nome: "Adriana Borille",
        cargo: "Especialista em Maquiagem",
        foto: imagens.adriana,
        texto:
          "Especialista em maquiagem social e produções para ocasiões especiais, Adriana transforma cada detalhe em uma experiência de beleza e autoestima. Seu olhar atento, técnica refinada e paixão pelo que faz garantem resultados que valorizam a personalidade e a elegância de cada cliente.",
      },
      {
        nome: "Gleice Pessoa",
        cargo: "Especialista em Unhas",
        foto: imagens.gleice,
        texto:
          "Especialista em manicure e cuidados das unhas, Gleice une técnica, delicadeza e atenção aos detalhes para proporcionar unhas impecáveis e elegantes. Seu compromisso é oferecer uma experiência de cuidado e bem-estar, valorizando a beleza e a autoestima de cada cliente.",
      },
    ],
  },

  localizacao: {
    rotulo: "Nossa Localização",
    titulo: `Atendemos em ${config.cidade}`,
    texto:
      "Um espaço pensado para proporcionar conforto, sofisticação e momentos de cuidado em uma das cidades mais encantadoras de Santa Catarina.",
    tituloEspaco: "Visite Nosso Espaço",
    textoEspaco: "Um ambiente pensado para proporcionar conforto, bem-estar e uma experiência de beleza exclusiva.",
    tituloHorario: "Horário de Atendimento",
    tituloAgendamento: "Agendamentos",
    textoAgendamento: "Entre em contato pelo WhatsApp e reserve seu horário com nossa equipe.",
    textoEmail: "Prefere e-mail? Escreva para",
    tituloMapa: `Mapa de localizacao do ${config.nome}`,
  },

  galeria: {
    rotulo: "Nossa Galeria",
    titulo: "Inspire-se com nossos trabalhos",
    fotos: [
      { foto: imagens.gallery01, tipo: "unhas" },
      { foto: imagens.gallery02, tipo: "unhas" },
      { foto: imagens.gallery03, tipo: "unhas" },
      { foto: imagens.gallery04, tipo: "cabelo" },
      { foto: imagens.gallery05, tipo: "cabelo" },
      { foto: imagens.gallery06, tipo: "cabelo" },
    ],
  },

  depoimentos: {
    rotulo: "Depoimentos",
    titulo: "O que nossas clientes dizem",
    texto: "Avaliações reais de clientes no Google",
  },

  chamada: {
    rotulo: "Agende seu horário",
    titulo: "Pronta para realçar sua beleza?",
    texto: "Fale conosco pelo WhatsApp e escolha o melhor horário para cuidar de você.",
  },
};
