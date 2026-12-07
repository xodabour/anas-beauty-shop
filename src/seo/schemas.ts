// Dados para o Google (schema.org / JSON-LD). Ficam fora do template:
// trocar de template nunca muda estes dados.
import { config } from "../data/config";
import type { FAQItem } from "../types/procedimento";
import type { ServiceSchemaData } from "../types/servico";
import type { BreadcrumbItem } from "../types/componentes";
import type { PostBlog } from "../types/blog";

export type Schema = Record<string, unknown>;

// O salão (aparece em todas as páginas; os serviços apontam para ele pelo @id)
export function schemaSalao(): Schema {
  return {
    "@context": "https://schema.org",
    "@type": "BeautySalon",
    "@id": config.schemaId,
    name: config.nome,
    url: config.url(),
    // PENDENTE: trocar pela foto real do salão (public/images/salao.jpg) quando chegar
    image: `${config.site}/images/logo-dourada.png`,
    logo: `${config.site}/images/logo-dourada.png`,
    description: config.descricao,
    hasMap: config.googleMaps,
    telephone: config.telefone,
    priceRange: "$$",
    address: {
      "@type": "PostalAddress",
      streetAddress: config.enderecoCurto,
      addressLocality: config.cidade,
      addressRegion: config.estado,
      postalCode: config.cep,
      addressCountry: "BR",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: -26.9931239,
      longitude: -48.6359855,
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "09:00",
        closes: "19:00",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: "Saturday",
        opens: "09:00",
        closes: "17:00",
      },
    ],
    sameAs: [config.instagram, config.perfilGoogle],
    areaServed: {
      "@type": "City",
      name: config.cidade,
    },
  };
}

// Um serviço ou procedimento
export function schemaServico(servico: ServiceSchemaData, canonical: string): Schema {
  const imagemHero =
    typeof servico.imagemHero === "string" ? servico.imagemHero : servico.imagemHero.src;

  const precoValido = servico.preco?.match(/^R\$\s*\d+(?:\.\d{3})*(?:,\d{2})$/)
    ? servico.preco.replace(/^R\$\s*/, "").replace(/\./g, "").replace(",", ".")
    : undefined;

  const offers = {
    "@type": "Offer",
    ...(precoValido ? { price: precoValido, priceCurrency: "BRL" } : {}),
    availability: "https://schema.org/InStock",
    url: canonical,
  };

  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: servico.nome,
    description: servico.descricaoSeo,
    image: imagemHero.startsWith("http") ? imagemHero : `${config.site}${imagemHero}`,
    url: canonical,
    provider: { "@id": config.schemaId },
    areaServed: { "@type": "City", name: config.cidade },
    offers,
  };
}

// Perguntas frequentes
export function schemaFaq(faq: FAQItem[]): Schema {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map((item) => ({
      "@type": "Question",
      name: item.pergunta,
      acceptedAnswer: { "@type": "Answer", text: item.resposta },
    })),
  };
}

// Trilha de navegação (Início › Serviços › …)
export function schemaTrilha(itens: BreadcrumbItem[]): Schema {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: itens.map((item, indice) => ({
      "@type": "ListItem",
      position: indice + 1,
      name: item.nome,
      item: config.url(item.caminho),
    })),
  };
}

// Um post do blog. `imagem` é o endereço da foto já publicada (ex.: /_astro/cabelo.jpg)
export function schemaPost(post: PostBlog, canonical: string, imagem: string): Schema {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.data.titulo,
    description: post.data.descricao,
    image: imagem.startsWith("http") ? imagem : `${config.site}${imagem}`,
    datePublished: post.data.data.toISOString().slice(0, 10),
    dateModified: (post.data.atualizado ?? post.data.data).toISOString().slice(0, 10),
    inLanguage: "pt-BR",
    url: canonical,
    mainEntityOfPage: canonical,
    author: { "@id": config.schemaId, name: config.nome, url: config.url() },
    publisher: { "@id": config.schemaId },
    isPartOf: { "@id": `${config.url("/blog/")}#blog` },
  };
}

// A página /blog/ com a lista de posts
export function schemaBlog(posts: { titulo: string; caminho: string }[], descricao: string): Schema {
  return {
    "@context": "https://schema.org",
    "@type": "Blog",
    "@id": `${config.url("/blog/")}#blog`,
    name: `Blog do ${config.nome}`,
    description: descricao,
    url: config.url("/blog/"),
    inLanguage: "pt-BR",
    publisher: { "@id": config.schemaId },
    blogPost: posts.map((post) => ({
      "@type": "BlogPosting",
      headline: post.titulo,
      url: config.url(post.caminho),
    })),
  };
}
