// Template do site: "profissional" (marrom e dourado em degradê, títulos com serifa e rodapé escuro).
// O visual fica em src/templates/profissional; conteúdo, textos e SEO ficam fora dele (src/data, src/seo).
// Um template novo precisaria cumprir o contrato de src/types/template.ts e entrar em ativo.ts.
import type { Template } from "../types/template";
import { templateAtivo } from "./ativo";

// O template que o site usa
export const template: Template = templateAtivo;
