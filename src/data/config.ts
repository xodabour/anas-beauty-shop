export const config = {
  nome: "Ana's Beauty Shop",

  descricao:
    "Ana's Beauty Shop em Balneário Camboriú. Especialistas em cabelos, depilação, maquiagem, sobrancelhas e unhas.",

  cidade: "Balneário Camboriú",
  estado: "SC",

  endereco: "Rua 1536, nº 719, Centro, Balneário Camboriú - SC",
  enderecoCurto: "Rua 1536, nº 719",
  cep: "88330-524",

  telefone: "+55 47 99162-0575",
  telefoneNumerico: "5547991620575",

  get telefoneLink() {
    return `tel:+${this.telefoneNumerico}`;
  },

  whatsapp(mensagem: string) {
    return `https://wa.me/${this.telefoneNumerico}?text=${encodeURIComponent(
      mensagem
    )}`;
  },

  // E-mails: agendamento aparece no site como opção ao WhatsApp; contato é o da política de privacidade
  emailAgendamento: "agendamento@anasbeautyshop.com.br",
  emailContato: "contato@anasbeautyshop.com.br",

  cnpj: "27.086.474/0001-86",

  instagram: "https://www.instagram.com/anas_beautyshop/",

  // Perfil do salão no Google (ID fixo do Knowledge Graph: /g/11bx9nbsbx)
  perfilGoogle: "https://www.google.com/search?kgmid=/g/11bx9nbsbx",

  site: "https://www.anasbeautyshop.com.br",

  // Identificador do salão nos dados para o Google (os serviços apontam para ele)
  get schemaId() {
    return `${this.site}/#anasbeautyshop`;
  },

  // Endereço completo de uma página, sempre com barra no fim (igual ao sitemap)
  url(caminho = "/") {
    const comBarra = caminho.endsWith("/") ? caminho : `${caminho}/`;
    return `${this.site}${comBarra}`;
  },

  googleMapsEmbed:
    "https://www.google.com/maps?q=Rua+1536,+719,+Centro,+Balneário+Camboriú,+SC&output=embed",

  googleMaps:
    "https://maps.google.com/?q=Rua+1536,+719,+Centro,+Balneário+Camboriú,+SC",

  horario: {
    semana: "Terça a sexta, das 9h às 19h",
    sabado: "Sábado, das 9h às 17h",
  },
} as const;