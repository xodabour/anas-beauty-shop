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
} as const;
