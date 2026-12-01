// Lista de templates disponíveis. Para criar um novo: crie a pasta (ex.: src/templates/moderno),
// exporte um objeto que cumpra o contrato (src/types/template.ts) e acrescente aqui.
import type { Template } from "../types/template";
import { templateAtivo } from "./ativo";

import classico from "./classico";

export const templates = {
  classico,
} satisfies Record<string, Template>;

export type NomeTemplate = keyof typeof templates;

// O template que o site usa agora (definido em src/templates/ativo.ts)
export const template: Template = templates[templateAtivo];
