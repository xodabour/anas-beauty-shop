export const precos = {
  avaliacao: "Sob avaliação",

  manicure: "R$ 40,00",
  pedicure: "R$ 45,00",
  esmaltacaoEmGel: "R$ 90,00",
  fibraDeVidro: "R$ 190,00",
  manutencaoFibraDeVidro: "R$ 160,00",
  blindagem: "R$ 120,00",
  terapiaPodal: "R$ 95,00",

  depilacaoVirilha: "R$ 70,00",
  depilacaoVirilhaCompleta: "R$ 85,00",
  depilacaoBuco: "R$ 35,00",
  depilacaoAxila: "R$ 30,00",
  depilacaoRosto: "R$ 50,00",
  depilacaoMeiaPerna: "R$ 85,00",
  depilacaoPernaInteira: "R$ 120,00",
  depilacaoGluteos: "R$ 50,00",

  comboDepilacao: "R$ 230,00",

  maquiagem: "R$ 150,00",
  designSobrancelhas: "R$ 50,00",
  designSobrancelhasHenna: "R$ 65,00",
};
// "R$ 85,00" → 85
export function valorEmReais(preco: string): number {
  return Number(preco.replace(/[^\d,]/g, "").replace(",", "."));
}

// 85 → "R$ 85,00"
export function formatarReais(valor: number): string {
  return `R$ ${valor.toFixed(2).replace(".", ",")}`;
}
