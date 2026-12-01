import type { Schema } from "../seo/schemas";

// Dados de SEO de uma página. Montados pelas páginas (src/pages), nunca pelos templates.
export type DadosSeo = {
  title?: string;
  description?: string;
  keywords?: string;
  // Imagem de compartilhamento (WhatsApp, Facebook…)
  image?: string;
  canonical?: string;
  // true = página que o Google não deve indexar (ex.: 404); também omite o canonical
  noindex?: boolean;
  // Dados para o Google além do salão (serviço, FAQ, trilha…)
  schemas?: Schema[];
};
