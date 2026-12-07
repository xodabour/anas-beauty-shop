// Template "delicado": fundo claro, nude e rosa suave, com detalhe dourado.
import type { Template } from "../../types/template";

import Cabecalho from "./componentes/Cabecalho.astro";
import Layout from "./Layout.astro";
import Inicio from "./paginas/Inicio.astro";
import Servicos from "./paginas/Servicos.astro";
import Categoria from "./paginas/Categoria.astro";
import Procedimento from "./paginas/Procedimento.astro";
import NaoEncontrada from "./paginas/NaoEncontrada.astro";
import Texto from "./paginas/Texto.astro";

const delicado: Template = {
  classeCorpo: "tema-delicado",
  // Mesmo desenho dos ícones do clássico, em rosé gold no fundo nude
  icones: {
    ico: "/delicado/favicon.ico",
    svg: "/delicado/favicon.svg",
    apple: "/delicado/apple-touch-icon.png",
    android192: "/delicado/icon-192.png",
    android512: "/delicado/icon-512.png",
  },
  corTema: "#F4E9E3",
  Cabecalho,
  Layout,
  paginas: { Inicio, Servicos, Categoria, Procedimento, NaoEncontrada, Texto },
};

export default delicado;
