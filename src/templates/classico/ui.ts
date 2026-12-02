export const ui = {
  // Celular primeiro: menos espaço entre seções no celular, o mesmo de antes no computador
  section: "py-14 px-6 md:py-24",

  sectionAlt: "py-12 px-6 md:py-20",

  sectionHeader: "mb-10 text-center md:mb-16",

  container: "max-w-7xl mx-auto",

  containerSmall: "max-w-5xl mx-auto",

  containerMedium: "max-w-6xl mx-auto",

  eyebrow:
    "text-yellow-500 uppercase tracking-[0.35em] text-sm",

  eyebrowSmall:
    "text-yellow-500 uppercase tracking-[0.3em] text-sm",

  title:
    "font-luxury text-4xl md:text-5xl font-semibold",

  titleHero:
    "font-luxury text-4xl md:text-7xl font-semibold leading-tight",

  paragraph:
    "text-gray-300 text-lg leading-relaxed",

  card:
    "bg-[#111111] border border-yellow-500/20 rounded-3xl",

  imageCard:
    "rounded-3xl overflow-hidden border border-yellow-500/20 shadow-2xl shadow-black/50",

  buttonPrimary:
    "inline-block w-full sm:w-auto bg-yellow-500 text-black px-8 md:px-10 py-4 rounded-full font-semibold text-center hover:bg-yellow-400 hover:scale-105 transition-all duration-300",

  // Cartões de serviço: 1, 2 ou 3 por linha; a última linha incompleta fica centralizada
  gradeServicos: "flex flex-wrap justify-center gap-10",
  itemServico: "w-full sm:w-[calc(50%-1.25rem)] lg:w-[calc((100%-5rem)/3)]",
  gradeRelacionados: "sm:flex-wrap sm:justify-center sm:gap-8",
  itemRelacionado: "w-[78%] shrink-0 snap-start sm:w-[calc(50%-1rem)] lg:w-[calc((100%-4rem)/3)]",
} as const;