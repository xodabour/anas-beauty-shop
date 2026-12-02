// Pequeno Design System do template "delicado". As cores vêm das variáveis de estilos.css.
export const ui = {
  // Celular primeiro: menos espaço entre seções no celular
  section: "px-6 py-16 md:py-24",
  sectionAlt: "px-6 py-14 md:py-20",
  sectionHeader: "mb-10 text-center md:mb-14",

  container: "mx-auto max-w-6xl",
  containerSmall: "mx-auto max-w-3xl",
  containerMedium: "mx-auto max-w-5xl",

  // Fundos das seções (alternar porcelana e nude)
  fundo: "bg-(--porcelana)",
  fundoAlt: "bg-(--nude)",

  // Rótulo acima do título: frase curta em rosé, sem caixa-alta espaçada
  rotulo: "inline-flex items-center gap-2 text-[0.95rem] font-medium text-(--rose)",

  title: "text-[2.1rem] leading-[1.12] text-(--cacau) md:text-5xl",
  titleHero: "text-[2.5rem] leading-[1.08] text-(--cacau) md:text-6xl",
  subtitle: "text-2xl leading-snug text-(--cacau) md:text-[1.75rem]",

  paragraph: "text-[1.0625rem] leading-relaxed text-(--taupe) md:text-lg",

  card: "rounded-2xl border border-(--blush) bg-white/60",

  // Botão principal: rosé sólido; secundário: contorno fino
  buttonPrimary:
    "inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-(--rose) px-8 py-3.5 text-center font-medium tracking-wide text-white transition-colors duration-300 hover:bg-(--rose-escuro) focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-(--ouro) sm:w-auto",
  buttonSecondary:
    "inline-flex min-h-12 w-full items-center justify-center rounded-full border border-(--rose)/40 px-8 py-3.5 text-center font-medium text-(--rose) transition-colors duration-300 hover:border-(--rose) hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-(--ouro) sm:w-auto",

  link: "font-medium text-(--rose) underline decoration-(--ouro)/50 underline-offset-4 transition hover:decoration-(--rose)",

  foco: "focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-(--ouro)",

  // Cartões de serviço: 1, 2 ou 3 por linha; a última linha incompleta fica centralizada
  gradeServicos: "flex flex-wrap justify-center gap-x-4 gap-y-9 md:gap-x-8 md:gap-y-14",
  itemServico: "w-[calc(50%-0.5rem)] md:w-[calc((100%-4rem)/3)]",
  gradeRelacionados: "sm:flex-wrap sm:justify-center sm:gap-8",
  itemRelacionado: "w-[62%] shrink-0 snap-start sm:w-[calc(50%-1rem)] lg:w-[calc((100%-4rem)/3)]",
} as const;
