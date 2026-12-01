// Template "profissional": fundo claro, marrom e dourado em degradê, títulos com serifa e rodapé escuro.
import type { Template } from "../../types/template";

import Cabecalho from "./componentes/Cabecalho.astro";
import Layout from "./Layout.astro";
import Inicio from "./paginas/Inicio.astro";
import Servicos from "./paginas/Servicos.astro";
import Categoria from "./paginas/Categoria.astro";
import Procedimento from "./paginas/Procedimento.astro";
import NaoEncontrada from "./paginas/NaoEncontrada.astro";

const profissional: Template = {
  classeCorpo: "tema-profissional",
  // Por enquanto os mesmos ícones do clássico
  icones: {
    ico: "/favicon.ico",
    svg: "/favicon.svg",
    apple: "/apple-touch-icon.png",
    android192: "/icon-192.png",
    android512: "/icon-512.png",
  },
  corTema: "#1E1E1E",
  Cabecalho,
  Layout,
  paginas: { Inicio, Servicos, Categoria, Procedimento, NaoEncontrada },
};

export default profissional;
