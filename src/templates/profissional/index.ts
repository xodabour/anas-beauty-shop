// Template "profissional": fundo claro, marrom e dourado em degradê, títulos com serifa e rodapé escuro.
import type { Template } from "../../types/template";

import Cabecalho from "./componentes/Cabecalho.astro";
import Layout from "./Layout.astro";
import Inicio from "./paginas/Inicio.astro";
import Servicos from "./paginas/Servicos.astro";
import Categoria from "./paginas/Categoria.astro";
import Procedimento from "./paginas/Procedimento.astro";
import NaoEncontrada from "./paginas/NaoEncontrada.astro";
import Texto from "./paginas/Texto.astro";
import Blog from "./paginas/Blog.astro";
import Post from "./paginas/Post.astro";

const profissional: Template = {
  classeCorpo: "tema-profissional",
  // "A" cursivo da logo nova, dourado sobre fundo escuro (public/profissional):
  // traço reforçado na aba (16/32/48), traço original no iPhone e Android
  icones: {
    ico: "/profissional/favicon.ico",
    svg: "/profissional/favicon.svg",
    apple: "/profissional/apple-touch-icon.png",
    android192: "/profissional/icon-192.png",
    android512: "/profissional/icon-512.png",
  },
  corTema: "#1E1E1E",
  Cabecalho,
  Layout,
  paginas: { Inicio, Servicos, Categoria, Procedimento, NaoEncontrada, Texto, Blog, Post },
};

export default profissional;
