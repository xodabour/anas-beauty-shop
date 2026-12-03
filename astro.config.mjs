// @ts-check
import { appendFile } from "node:fs/promises";

import { defineConfig } from "astro/config";

import sitemap from "@astrojs/sitemap";

import tailwindcss from "@tailwindcss/vite";

// Endereço sem barra no fim → com barra, com 301 (permanente), em todas as páginas.
// Sem isso a Cloudflare redireciona com 307 (temporário) e o Google pode escolher o endereço sem barra.
// As regras entram no fim de dist/_redirects (o começo vem de public/_redirects).
/** @returns {import("astro").AstroIntegration} */
function barraNoFim() {
  return {
    name: "barra-no-fim",
    hooks: {
      "astro:build:done": async ({ dir, pages }) => {
        const regras = pages
          .map(({ pathname }) => pathname.replace(/^\/|\/$/g, ""))
          .filter((caminho) => caminho !== "" && caminho !== "404")
          .sort()
          .map((caminho) => `/${caminho} /${caminho}/ 301`);

        await appendFile(
          new URL("_redirects", dir),
          ["", "# Sem barra no fim → com barra (gerado no build)", ...regras, ""].join("\n")
        );
      },
    },
  };
}

// https://astro.build/config
export default defineConfig({
  site: "https://www.anasbeautyshop.com.br",

  compressHTML: true,

  // Todas as páginas com barra no fim, igual ao sitemap e ao canonical
  trailingSlash: "always",

  vite: {
    plugins: [tailwindcss()],
  },

  integrations: [
    sitemap(),
    barraNoFim(),
  ],
});
