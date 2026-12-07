// Página de texto corrido (ex.: política de privacidade)
export type SecaoTexto = {
  titulo: string;
  paragrafos: string[];
  itens?: string[];
};

export type PaginaTexto = {
  titulo: string;
  atualizado: string;
  introducao: string;
  secoes: SecaoTexto[];
};
