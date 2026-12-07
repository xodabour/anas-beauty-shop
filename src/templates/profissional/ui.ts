// Pequeno Design System do template "profissional". As cores vêm das variáveis de estilos.css.
export const ui = {
  // Celular primeiro: menos espaço entre seções no celular
  section: "px-6 py-16 md:py-24",
  sectionAlt: "px-6 py-14 md:py-20",

  container: "mx-auto max-w-6xl",
  containerSmall: "mx-auto max-w-3xl",
  containerMedium: "mx-auto max-w-5xl",

  // Fundos das seções (alternar branco e creme)
  fundo: "bg-(--fundo)",
  fundoAlt: "bg-(--creme)",

  title: "text-[2rem] leading-tight md:text-5xl",
  titleHero: "text-[2.35rem] leading-[1.12] md:text-6xl",

  paragraph: "text-[1.0625rem] leading-relaxed text-(--texto) md:text-lg",

  // Cartão branco com sombra suave (serviços, motivos, depoimentos)
  card: "rounded-2xl bg-white shadow-[0_8px_30px_rgba(30,30,30,0.08)]",

  // Botão principal: degradê marrom/dourado, letras maiúsculas, sombra
  buttonPrimary:
    "degrade-ouro inline-flex min-h-13 w-full items-center justify-center gap-2 rounded-full px-8 py-3.5 text-center text-[0.95rem] font-bold tracking-wide text-white uppercase shadow-[0_6px_18px_rgba(111,67,24,0.35)] transition hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-(--marrom) sm:w-auto",
  buttonSecondary:
    "inline-flex min-h-12 w-full items-center justify-center rounded-full border-2 border-(--marrom) px-8 py-3 text-center text-[0.95rem] font-bold tracking-wide text-(--marrom) uppercase transition hover:bg-(--marrom) hover:text-white focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-(--marrom) sm:w-auto",

  link: "font-semibold text-(--marrom) underline decoration-(--dourado)/60 underline-offset-4 transition hover:decoration-(--marrom)",

  foco: "focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-(--marrom)",

  // Cartões de serviço: 1, 2 ou 3 por linha; a última linha incompleta fica centralizada
  gradeServicos: "flex flex-wrap justify-center gap-10 lg:gap-8",
  itemServico: "w-full sm:w-[calc(50%-1.25rem)] lg:w-[calc((100%-4rem)/3)]",
  gradeRelacionados: "sm:flex-wrap sm:justify-center sm:gap-8",
  itemRelacionado: "w-[62%] shrink-0 snap-start sm:w-[calc(50%-1rem)] lg:w-[calc((100%-4rem)/3)]",

  // Texto corrido dos posts do blog (Markdown): subtítulos, listas, links e destaques
  prosa:
    "text-[1.0625rem] leading-relaxed text-(--texto) md:text-lg [&>:first-child]:mt-0 [&_p]:mt-5 [&_h2]:mt-12 [&_h2]:text-[1.6rem] [&_h2]:leading-snug md:[&_h2]:text-3xl [&_h3]:mt-8 [&_h3]:text-[1.3rem] [&_ul]:mt-5 [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-6 [&_ol]:mt-5 [&_ol]:list-decimal [&_ol]:space-y-2 [&_ol]:pl-6 [&_li]:marker:text-(--marrom-medio) [&_strong]:font-semibold [&_strong]:text-(--tinta) [&_a]:font-semibold [&_a]:text-(--marrom) [&_a]:underline [&_a]:decoration-(--dourado)/60 [&_a]:underline-offset-4 [&_blockquote]:mt-6 [&_blockquote]:border-l-2 [&_blockquote]:border-(--dourado) [&_blockquote]:pl-5 [&_blockquote]:italic",
} as const;
