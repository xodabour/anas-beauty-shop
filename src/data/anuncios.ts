// Google Ads: conversão "Agendamento pelo WhatsApp" (clique em qualquer botão ou link do WhatsApp).
// Os dois códigos vêm da ação de conversão criada no Google Ads (Instalar a tag > Instalar você mesmo).
// Enquanto `id` estiver vazio, nada do Google Ads é carregado no site.
export const googleAds = {
  // Código da conta, ex.: "AW-123456789"
  id: "",

  // Rótulo da conversão, ex.: "AbCdEfGhIjKlMnOp" (a parte depois da barra em send_to)
  rotuloAgendamentoWhatsapp: "",

  // Conversões só contam no site oficial; nas prévias o clique só aparece no console do navegador
  dominioOficial: "www.anasbeautyshop.com.br",
} as const;
