// Regras de agendamento do salão. A pergunta sobre o sinal entra nas perguntas frequentes
// de todas as páginas de serviço e procedimento (e nos dados para o Google dessas perguntas).
import type { FAQItem } from "../types/procedimento";

export const regraSinal = {
  // Parte do valor do serviço paga para confirmar o horário
  percentual: 50,
  // Até quantas horas antes dá para cancelar e ficar com o sinal como crédito
  horasParaCancelar: 48,
  // Forma de pagamento do sinal
  pagamento: "Pix",
} as const;

export const perguntaSinal: FAQItem = {
  pergunta: "Preciso pagar um sinal para agendar?",
  resposta: `Sim. Para confirmar o horário, pedimos um sinal de ${regraSinal.percentual}% do valor do serviço, pago por ${regraSinal.pagamento}. Se precisar cancelar, avise com até ${regraSinal.horasParaCancelar} horas de antecedência: o sinal vira crédito para você remarcar. Em cancelamentos com menos de ${regraSinal.horasParaCancelar} horas ou faltas sem aviso, o sinal não é devolvido.`,
};
