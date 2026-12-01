import type { APIRoute } from "astro";

import { config } from "../data/config";
import { template } from "../templates";

// Manifesto para o Android: nome e ícone quando o site é adicionado à tela inicial
export const GET: APIRoute = () => {
  const manifesto = {
    name: config.nome,
    short_name: config.nome,
    description: config.descricao,
    start_url: "/",
    display: "browser",
    background_color: template.corTema,
    theme_color: template.corTema,
    icons: [
      { src: template.icones.android192, sizes: "192x192", type: "image/png" },
      { src: template.icones.android512, sizes: "512x512", type: "image/png" },
    ],
  };

  return new Response(JSON.stringify(manifesto, null, 2), {
    headers: { "Content-Type": "application/manifest+json; charset=utf-8" },
  });
};
