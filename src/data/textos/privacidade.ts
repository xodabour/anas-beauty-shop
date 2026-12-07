// Textos do aviso de cookies e da página de política de privacidade (compartilhados por todos os templates)
import { analytics } from "../analytics";
import { config } from "../config";
import type { PaginaTexto } from "../../types/texto";

export const avisoCookies = {
  titulo: "Cookies",
  texto:
    "Usamos cookies do Google Analytics para entender como o site é usado e melhorá-lo. Eles só são ativados se você aceitar.",
  aceitar: "Aceitar",
  recusar: "Recusar",
  saibaMais: "Política de privacidade",
} as const;

// Links do rodapé (todos os templates)
export const linksPrivacidade = {
  politica: "Política de privacidade",
  preferencias: "Preferências de cookies",
} as const;

export const politicaPrivacidade: PaginaTexto = {
  titulo: "Política de privacidade",
  atualizado: "Última atualização: 7 de dezembro de 2026",
  introducao: `Esta política explica como o ${config.nome} trata os dados pessoais de quem visita este site, de acordo com a Lei Geral de Proteção de Dados (Lei nº 13.709/2018, LGPD).`,
  secoes: [
    {
      titulo: "Quem somos",
      paragrafos: [
        `O ${config.nome} (CNPJ ${config.cnpj}) é o controlador dos dados tratados neste site. Endereço: ${config.endereco}, CEP ${config.cep}. Contato: ${config.emailContato} ou ${config.telefone} (telefone e WhatsApp).`,
      ],
    },
    {
      titulo: "Quais dados coletamos",
      paragrafos: ["Este site não tem cadastro nem formulários. Os dados tratados são:"],
      itens: [
        "Dados de navegação, pelo Google Analytics, somente se você aceitar os cookies: páginas visitadas, tempo no site, tipo de aparelho e navegador, cidade aproximada, de onde você veio (por exemplo, uma busca no Google) e cliques nos botões do WhatsApp. Esses dados não identificam você pelo nome.",
        "Dados de contato, quando você escolhe falar com o salão: ao clicar em um botão do WhatsApp, você é levado ao aplicativo WhatsApp, e o salão recebe seu nome, número de telefone e as mensagens que você enviar, para responder e agendar o atendimento. Se você preferir escrever por e-mail, o salão recebe seu endereço de e-mail e a mensagem, com a mesma finalidade.",
        "Sua escolha sobre os cookies, guardada no seu próprio navegador para não perguntar de novo a cada página.",
      ],
    },
    {
      titulo: "Para que usamos e com qual base legal",
      paragrafos: [],
      itens: [
        "Google Analytics: medir o uso do site para melhorá-lo, com base no seu consentimento (art. 7º, I, da LGPD). Sem o seu aceite, o Google Analytics não é carregado.",
        "Contato pelo WhatsApp ou e-mail: responder dúvidas e agendar atendimentos, como procedimento preliminar ao serviço que você pediu (art. 7º, V, da LGPD).",
      ],
    },
    {
      titulo: "Cookies",
      paragrafos: [
        "Cookies são pequenos arquivos guardados no seu navegador. Se você aceitar, o Google Analytics grava os cookies _ga e " +
          `_ga_${analytics.id.replace(/^G-/, "")}, que duram até 2 anos e servem para distinguir visitas. Não usamos cookies de anúncios.`,
        "Você pode mudar sua escolha a qualquer momento pelo link “Preferências de cookies”, no rodapé de todas as páginas. Ao recusar depois de ter aceitado, os cookies do Google Analytics são apagados.",
      ],
    },
    {
      titulo: "Serviços de terceiros",
      paragrafos: [
        "Algumas partes do site são carregadas de outras empresas, que podem receber seu endereço IP e informações do navegador ao exibir o conteúdo:",
      ],
      itens: [
        "Google (Google Analytics, mapa do Google Maps e fontes do Google Fonts)",
        "Elfsight (quadro com as avaliações do Google)",
        "Meta (WhatsApp), quando você clica para conversar",
        "Cloudflare (hospedagem do site)",
      ],
    },
    {
      titulo: "Compartilhamento e transferência internacional",
      paragrafos: [
        "Não vendemos nem compartilhamos seus dados com outras empresas além dos serviços citados acima. Alguns deles guardam dados em servidores fora do Brasil, conforme as regras da LGPD para transferência internacional.",
      ],
    },
    {
      titulo: "Por quanto tempo guardamos",
      paragrafos: [
        "Os dados do Google Analytics ficam guardados pelo período configurado na ferramenta, de no máximo 14 meses. As conversas pelo WhatsApp e por e-mail ficam guardadas enquanto forem necessárias para o atendimento.",
      ],
    },
    {
      titulo: "Seus direitos",
      paragrafos: [
        `Você pode pedir, a qualquer momento: confirmação de que tratamos seus dados, acesso, correção, eliminação, informação sobre com quem compartilhamos e revogação do consentimento (art. 18 da LGPD). Para isso, escreva para ${config.emailContato} ou fale com o salão pelo telefone ou WhatsApp ${config.telefone}. Você também pode reclamar à Autoridade Nacional de Proteção de Dados (ANPD).`,
      ],
    },
    {
      titulo: "Mudanças nesta política",
      paragrafos: [
        "Esta política pode ser atualizada. A data da última atualização fica no topo da página.",
      ],
    },
  ],
};
