# Ana's Beauty Shop

## Visão Geral

Site institucional do Ana's Beauty Shop, desenvolvido com Astro, TypeScript e Tailwind CSS, com foco em performance, SEO, acessibilidade e manutenção simples.

O projeto centraliza dados de negócio, serviços, procedimentos, preços, imagens e padrões visuais para evitar duplicação e facilitar a evolução do site.

## Tecnologias

- Astro
- TypeScript
- Tailwind CSS
- astro:assets
- Astro Sitemap
- Cloudflare Workers com Static Assets via Wrangler

## Estrutura de Pastas

```text
src/
├── assets/
│   └── images/
├── components/
│   └── services/
├── data/
│   ├── config.ts
│   ├── imagens.ts
│   ├── precos.ts
│   ├── ui.ts
│   ├── procedimentos/
│   └── servicos/
├── layouts/
├── pages/
│   ├── procedimentos/
│   └── servicos/
├── styles/
└── types/
```

Arquivos principais:

- `src/data/config.ts`: dados globais do salão.
- `src/data/ui.ts`: design system com classes reutilizáveis.
- `src/data/imagens.ts`: imagens centralizadas via `astro:assets`.
- `src/data/precos.ts`: preços dos procedimentos.
- `src/data/procedimentos/`: dados das páginas de procedimentos.
- `src/data/servicos/`: dados das categorias de serviços.
- `src/types/`: tipos compartilhados do projeto.

## Como Rodar Localmente

Instale as dependências:

```bash
npm install
```

Inicie o servidor local:

```bash
npm run dev
```

Para trabalhar com servidor em background, use:

```bash
npm run astro -- dev --background
```

Comandos úteis para o servidor em background:

```bash
npm run astro -- dev status
npm run astro -- dev logs
npm run astro -- dev stop
```

## Validação

Antes de considerar alterações concluídas, valide o projeto com:

```bash
npm run check
```

O resultado esperado é sem erros, warnings ou hints.

## Build de Produção

Gere o build com:

```bash
npm run build
```

O Astro gera a saída em:

```text
dist/
```

Durante o build, o sitemap também é gerado pela integração `@astrojs/sitemap`.

## Deploy na Cloudflare Workers

O deploy utiliza Wrangler e a configuração em `wrangler.jsonc`.

Configuração atual:

- Nome do projeto: `anas-beauty-shop`
- Assets publicados a partir de `./dist`
- Rotas configuradas:
  - `anasbeautyshop.com.br/*`
  - `www.anasbeautyshop.com.br/*`

Fluxo recomendado:

```bash
npm run check
npm run build
npm exec wrangler deploy
```

Antes do deploy, confirme que o domínio e a zona DNS estão configurados corretamente na Cloudflare.

## Como Adicionar Novos Procedimentos

1. Crie um arquivo em `src/data/procedimentos/`.
2. Use o tipo `Procedimento` de `src/types/procedimento.ts`.
3. Reutilize dados centralizados:
   - imagens de `src/data/imagens.ts`;
   - preços de `src/data/precos.ts`;
   - WhatsApp de `src/data/config.ts`.
4. Exporte o novo procedimento em `src/data/procedimentos/index.ts`.
5. A rota será gerada por `src/pages/procedimentos/[slug].astro`.
6. Se o procedimento fizer parte de uma categoria, adicione `procedimentoSlug` ao item correspondente em `src/data/servicos/*.ts` para criar link interno.

Evite escrever URLs de WhatsApp, imagens ou dados do salão diretamente no arquivo do procedimento.

## Como Adicionar Novas Categorias ou Serviços

1. Crie um arquivo em `src/data/servicos/`.
2. Use `satisfies ServicoCategoria`, definido em `src/types/servico.ts`.
3. Reutilize imagens de `src/data/imagens.ts`.
4. Reutilize WhatsApp e dados globais de `src/data/config.ts`.
5. Exporte a nova categoria em `src/data/servicos/index.ts`.
6. Inclua na lista apropriada:
   - `servicos`;
   - `listaServicos`;
   - `listaServicosDestaque`, se deve aparecer na Home e no menu mobile.
7. Crie uma página em `src/pages/servicos/<slug>.astro` usando `CategoriaServicoPage`.
8. Monte o canonical com `config.site`.

Preserve slugs, URLs e estratégia de SEO ao editar categorias existentes.

## Onde Alterar Dados Globais

Altere dados do salão exclusivamente em:

```text
src/data/config.ts
```

Esse arquivo concentra:

- nome;
- cidade;
- estado;
- endereço;
- telefone;
- WhatsApp;
- Instagram;
- domínio;
- Google Maps;
- horário de atendimento.

Para imagens, use:

```text
src/data/imagens.ts
```

Para preços, use:

```text
src/data/precos.ts
```

Para padrões visuais reutilizáveis, use:

```text
src/data/ui.ts
```

## SEO e Performance

O projeto já possui:

- meta title e description;
- keywords;
- canonical;
- Open Graph;
- Twitter Cards;
- BeautySalon Schema;
- Service Schema;
- FAQ Schema;
- sitemap;
- robots.txt;
- imagens otimizadas com `astro:assets`;
- lazy loading em imagens não críticas;
- carregamento sob demanda para Google Maps e Google Reviews.

Não remova nem duplique dados de SEO sem revisar a estratégia existente.

## Checklist de Produção v1.0

- [ ] Domínio principal configurado: `https://www.anasbeautyshop.com.br`
- [ ] Redirecionamento entre domínio raiz e `www` validado
- [ ] HTTPS ativo
- [ ] Build gerado com sucesso
- [ ] Deploy realizado na Cloudflare
- [ ] `sitemap-index.xml` acessível em produção
- [ ] `robots.txt` acessível em produção
- [ ] Canonicals validados nas páginas principais
- [ ] Open Graph validado para compartilhamento social
- [ ] Schema.org validado
- [ ] PageSpeed/Lighthouse executado na Home
- [ ] PageSpeed/Lighthouse executado em uma página de categoria
- [ ] PageSpeed/Lighthouse executado em um procedimento
- [ ] Google Search Console configurado
- [ ] Sitemap enviado ao Google Search Console
- [ ] Bing Webmaster Tools configurado
- [ ] Sitemap enviado ao Bing Webmaster Tools
- [ ] Formas de contato testadas
- [ ] Botões de WhatsApp testados
- [ ] Google Maps testado
- [ ] Google Reviews/Elfsight testado

## Boas Práticas do Projeto

- Priorize dados centralizados.
- Reutilize componentes existentes.
- Preserve tipagem forte.
- Evite duplicação de classes grandes de Tailwind.
- Use `astro:assets` sempre que possível.
- Não escreva dados globais diretamente em componentes.
- Não altere URLs, slugs, canonicals ou schema sem necessidade explícita.
- Rode `npm run check` e `npm run build` antes de concluir alterações de código.
