import type { APIRoute } from "astro";

import { config } from "../data/config";
import { listaServicos } from "../data/servicos";
import { procedimentos } from "../data/procedimentos";
import { caminhoPost, postsPublicados } from "../data/blog";
import { perguntaSinal } from "../data/agendamento";

// Resumo do site para ferramentas de IA (padrão llms.txt), montado a partir dos dados do site
export const GET: APIRoute = async () => {
  const servicos = listaServicos
    .map(
      (servico) =>
        `- [${servico.nome}](${config.url(`/servicos/${servico.slug}`)}): ${servico.descricaoSeo}`
    )
    .join("\n");

  const listaProcedimentos = Object.values(procedimentos)
    .map(
      (procedimento) =>
        `- [${procedimento.nome}](${config.url(`/procedimentos/${procedimento.slug}`)}): ${procedimento.categoria}`
    )
    .join("\n");

  const posts = (await postsPublicados())
    .map((post) => `- [${post.data.titulo}](${config.url(caminhoPost(post))}): ${post.data.descricao}`)
    .join("\n");

  const texto = `# ${config.nome}

> ${config.descricao}

## Informações

- Endereço: ${config.endereco}, CEP ${config.cep}
- Telefone e WhatsApp: ${config.telefone}
- Horário: ${config.horario.semana}. ${config.horario.sabado}.
- Sinal para agendar: ${perguntaSinal.resposta}
- Agendamento pelo WhatsApp: ${config.whatsapp("Olá! Gostaria de agendar um horário.")}
- Mapa: ${config.googleMaps}
- Perfil no Google: ${config.perfilGoogle}
- Instagram: ${config.instagram}

## Serviços

${servicos}

## Procedimentos

${listaProcedimentos}

## Páginas

- [Início](${config.url()}): apresentação do salão, equipe e localização
- [Todos os serviços](${config.url("/servicos")}): lista das categorias de serviço
- [Blog](${config.url("/blog")}): dicas de beleza e cuidados

## Blog

${posts}
`;

  return new Response(texto, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
};
