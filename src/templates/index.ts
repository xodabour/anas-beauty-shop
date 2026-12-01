// Templates disponíveis (cada um em sua pasta):
//   classico  — preto e dourado
//   delicado  — fundo claro, nude e rosa suave, com detalhe dourado
//   profissional — marrom e dourado em degradê, títulos com serifa e rodapé escuro
// Para criar um novo: crie a pasta (ex.: src/templates/moderno) com um index.ts que cumpra
// o contrato (src/types/template.ts) e acrescente o nome na lista acima.
// O template em uso é escolhido em src/templates/ativo.ts.
import type { Template } from "../types/template";
import { templateAtivo } from "./ativo";

// O template que o site usa agora
export const template: Template = templateAtivo;
