// Textos usados em várias páginas (compartilhados por todos os templates)
import { config } from "../config";

// Mensagens que já vão escritas quando a pessoa abre o WhatsApp
export const mensagensWhatsApp = {
  padrao: "Olá! Gostaria de agendar um horário.",
  salao: `Olá! Gostaria de agendar um horário no ${config.nome}.`,
  site: `Olá! Encontrei o site da ${config.nome} e gostaria de agendar um horário.`,
  siteRodape: `Olá! 😊 Encontrei o site da ${config.nome} e gostaria de agendar um horário.`,
} as const;

// Textos dos botões e links de ação
export const acoes = {
  agendar: "Agendar pelo WhatsApp",
  agendeExperiencia: "Agende sua experiência",
  agendeExperienciaExclusiva: "Agende sua experiência exclusiva",
  conhecaServicos: "Conheça nossos serviços",
  saibaMais: "Saiba mais",
  verLocalizacao: "Ver localização",
  voltarInicio: "Voltar ao início",
  verTodosServicos: "Ver todos os serviços",
} as const;

export const rodape = {
  sobre:
    "Um espaço criado para valorizar sua beleza, autoestima e bem-estar, oferecendo uma experiência acolhedora, sofisticada e pensada em cada detalhe.",
  tituloNavegacao: "Navegação",
  tituloContato: "Contato",
  tituloHorario: "Horário de Atendimento",
  domingo: "Domingo: Fechado",
  direitos: `© 2026 ${config.nome} • Todos os direitos reservados`,
} as const;

export const paginaNaoEncontrada = {
  rotulo: "Página não encontrada",
  titulo: "Ops! Essa página não existe.",
  texto:
    "O link pode estar incompleto ou a página mudou de lugar. Volte ao início ou fale com a gente pelo WhatsApp para agendar.",
  tituloCategorias: "Ou veja direto um dos nossos serviços:",
} as const;
