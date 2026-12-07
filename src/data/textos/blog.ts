// Textos fixos do blog (o template só lê daqui). O texto de cada post fica no arquivo .md dele.
import { config } from "../config";

export const textosBlog = {
  nome: "Blog",
  rotulo: "Dicas e cuidados",
  titulo: "Blog",
  texto: `Dicas de cuidados com cabelo, unhas, sobrancelhas, maquiagem e depilação, escritas pela equipe do ${config.nome}.`,
  tituloSeo: `Blog | Dicas de beleza e cuidados | ${config.nome}`,
  descricaoSeo: `Dicas de cuidados com cabelo, unhas, sobrancelhas, maquiagem e depilação, do ${config.nome}, salão de beleza em ${config.cidade}.`,
  semPosts: "Em breve, novos posts por aqui.",
  publicadoEm: "Publicado em",
  atualizadoEm: "Atualizado em",
  lerPost: "Ler o post",
  servicoLigado: "Conheça o serviço",
  // Posts sem serviço ligado (sobre vários serviços)
  rotuloGeral: "Dicas do salão",
  todosServicos: "Conheça todos os nossos serviços",
  leiaTambem: "Leia também",
  voltarBlog: "Voltar para o blog",
  chamada: {
    rotulo: "Agendamento",
    titulo: "Gostou das dicas?",
    texto: "Agende seu horário pelo WhatsApp e cuide da sua beleza com a nossa equipe.",
  },
} as const;

// Mensagem que já vai escrita no WhatsApp a partir de um post
export const mensagemWhatsAppPost = (titulo: string) =>
  `Olá! Li o post "${titulo}" no blog do ${config.nome} e gostaria de agendar um horário.`;
