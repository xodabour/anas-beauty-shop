// Template "clássico": o visual preto e dourado do site.
import type { Template } from "../../types/template";

import Cabecalho from "./componentes/Cabecalho.astro";
import Layout from "./Layout.astro";
import Inicio from "./paginas/Inicio.astro";
import Servicos from "./paginas/Servicos.astro";
import Categoria from "./paginas/Categoria.astro";
import Procedimento from "./paginas/Procedimento.astro";
import NaoEncontrada from "./paginas/NaoEncontrada.astro";

const classico: Template = {
  classeCorpo: "bg-black text-white",
  Cabecalho,
  Layout,
  paginas: { Inicio, Servicos, Categoria, Procedimento, NaoEncontrada },
};

export default classico;
