// Faixa de promoção no topo do site (usada pelo template "profissional").
// - Para trocar o texto: mude `texto` abaixo.
// - Para desligar quando não houver promoção: mude `ativa` para false.
// - `link` é opcional: se tiver, a faixa inteira vira um link (por exemplo, para o WhatsApp).
import { config } from "./config";
import { mensagensWhatsApp } from "./textos";

export interface Promocao {
  ativa: boolean;
  texto: string;
  link?: string;
}

export const promocao: Promocao = {
  ativa: false,
  // TROCAR: texto provisório (não é uma promoção real). Coloque aqui a promoção do mês.
  texto: `Agende seu horário pelo WhatsApp • Centro de ${config.cidade}`,
  link: config.whatsapp(mensagensWhatsApp.site),
};
