// Contrato que todo template precisa cumprir. O `npm run check` acusa se faltar alguma peça
// ou se uma peça esperar dados diferentes dos que as páginas entregam.
import type { PostBlog } from "./blog";
import type { BreadcrumbItem } from "./componentes";
import type { Procedimento } from "./procedimento";
import type { ServicoCategoria } from "./servico";
import type { PaginaTexto } from "./texto";

// Componente Astro que recebe as propriedades P
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type Componente<P> = (props: P) => any;

// Qual página está sendo montada (o template usa, por exemplo, para pré-carregar a imagem da home)
export type NomePagina = "inicio" | "servicos" | "categoria" | "procedimento" | "nao-encontrada" | "texto" | "blog" | "post";

// Ícones do site (aba do navegador, iPhone e Android), arquivos em public/
export interface Icones {
  ico: string;
  svg: string;
  apple: string;
  android192: string;
  android512: string;
}

export interface Template {
  // Classes do <body>
  classeCorpo: string;

  // Favicon e ícones de tela inicial
  icones: Icones;

  // Cor da barra do navegador no celular e do manifesto do Android
  corTema: string;

  // Parte do <head> que é do visual: fontes e pré-carregamento de imagens
  Cabecalho: Componente<{ pagina: NomePagina }>;

  // Moldura de todas as páginas: topo, rodapé, barra de agendamento (o conteúdo entra no slot)
  Layout: Componente<{ children?: unknown }>;

  // Corpo de cada tipo de página. Textos e dados vêm de src/data; SEO vem de src/seo.
  paginas: {
    Inicio: Componente<Record<string, never>>;
    Servicos: Componente<Record<string, never>>;
    Categoria: Componente<{ servico: ServicoCategoria; trilha: BreadcrumbItem[] }>;
    Procedimento: Componente<{ procedimento: Procedimento; trilha: BreadcrumbItem[] }>;
    NaoEncontrada: Componente<Record<string, never>>;
    // Página de texto corrido (política de privacidade)
    Texto: Componente<{ pagina: PaginaTexto }>;
    // Lista de posts do blog (/blog/)
    Blog: Componente<{ posts: PostBlog[]; trilha: BreadcrumbItem[] }>;
    // Um post do blog. O texto do post (Markdown já convertido) entra no slot.
    Post: Componente<{
      post: PostBlog;
      trilha: BreadcrumbItem[];
      // Serviço ligado ao post (link "Conheça o serviço"); sem ele, o post fala de vários serviços
      servico?: ServicoCategoria;
      // Link do WhatsApp com a mensagem que cita o post
      whatsapp: string;
      // Outros posts para "Leia também"
      relacionados: PostBlog[];
      children?: unknown;
    }>;
  };
}
