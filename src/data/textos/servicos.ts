// Textos das páginas de serviços, categorias e procedimentos (compartilhados por todos os templates)
import { config } from "../config";

// Página /servicos/
export const textosPaginaServicos = {
  rotulo: config.nome,
  titulo: "Nossos Serviços",
  texto: `Conheça nossos principais serviços de beleza em ${config.cidade}, realizados com cuidado, sofisticação e atendimento personalizado.`,
  rotuloCartao: "Serviço",
};

// Seções das páginas de categoria e de procedimento
export const textosSecoesServico = {
  estatisticas: {
    avaliacao: "4.9",
    textoAvaliacao: "Avaliação no Google",
    clientes: "300+",
    textoClientes: "Clientes atendidas",
    local: "BC",
    textoLocal: `Centro de ${config.cidade}`,
  },

  introducao: {
    rotulo: "Sobre o procedimento",
    titulo: (nome: string) => `${nome} no ${config.nome}`,
  },

  oferecemos: {
    rotulo: "Serviços",
    titulo: "Tudo o que oferecemos",
    texto:
      "Trabalhamos com técnicas modernas, produtos profissionais e atendimento personalizado para proporcionar resultados que valorizam sua beleza.",
  },

  galeria: {
    rotulo: "Galeria",
    titulo: "Inspire-se",
    texto:
      "Alguns dos trabalhos realizados pela nossa equipe. Em breve esta galeria será atualizada constantemente com novos resultados.",
    textoAlternativo: (nome: string) => `Resultado de ${nome} no ${config.nome}`,
  },

  diferenciais: {
    rotulo: "Nossos diferenciais",
    titulo: `Por que escolher a ${config.nome}?`,
    texto:
      "Muito mais do que um salão de beleza. Oferecemos uma experiência completa, unindo atendimento personalizado, ambiente sofisticado e profissionais apaixonadas pelo que fazem.",
  },

  comoFunciona: {
    rotulo: "Como funciona",
    titulo: "Uma experiência pensada em cada detalhe",
    texto: "Do primeiro contato até a finalização, cada etapa é conduzida com cuidado, atenção e profissionalismo.",
  },

  avaliacoes: {
    rotulo: "Avaliações",
    titulo: "O que nossas clientes dizem",
    texto: "Avaliações reais de clientes no Google.",
  },

  perguntas: {
    rotulo: "Perguntas Frequentes",
    titulo: "Tire suas dúvidas",
    texto: "Separamos algumas respostas para as dúvidas mais comuns sobre nossos serviços.",
  },

  relacionados: {
    rotulo: "Continue navegando",
    titulo: "Conheça também",
    texto: `Outros serviços do ${config.nome} para completar sua experiência de beleza.`,
  },

  chamada: {
    rotulo: "Agendamento",
    titulo: "Pronta para transformar sua beleza?",
    texto: `Nossa equipe está pronta para receber você em um ambiente sofisticado, acolhedor e pensado para proporcionar uma experiência única. Agende seu horário e descubra por que tantas clientes escolhem o ${config.nome}.`,
  },

  mapa: {
    rotulo: "Localização",
    titulo: `Estamos em ${config.cidade}`,
    texto: `Atendemos na ${config.endereco}.`,
  },

  beneficios: {
    rotulo: "Benefícios",
    titulo: "Por que escolher este procedimento?",
  },

  rotuloValor: "Valor",
};
