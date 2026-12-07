# AGENTS.md

# Ana's Beauty Shop

Este projeto é o site institucional do **Ana's Beauty Shop**, desenvolvido utilizando **Astro**, **TypeScript** e **Tailwind CSS**.

O objetivo é manter um projeto profissional, escalável, performático, organizado e extremamente fácil de manter.

---

# Objetivos

Todo código criado deve priorizar:

- arquitetura limpa
- reutilização
- tipagem forte
- alta performance
- SEO
- acessibilidade
- facilidade de manutenção
- consistência visual

Sempre prefira soluções reutilizáveis em vez de soluções rápidas.

---

# Stack

- Astro
- TypeScript
- Tailwind CSS
- astro:assets
- Astro Sitemap
- Cloudflare Pages

---

# Development

When starting the dev server, use background mode:

```bash
astro dev --background
```

Manage the background server with:

```bash
astro dev stop
astro dev status
astro dev logs
```

---

# Documentation

Official Astro documentation:

https://docs.astro.build

Consult these guides before implementing related features:

- Routing
- Astro Components
- Framework Components
- Content Collections
- Styling
- Internationalization

---

# Arquitetura do Projeto

O site usa um sistema de templates: o **conteúdo** (dados, textos, SEO) é compartilhado e o **visual** fica em um template.

```
src/
├── assets/            imagens originais (conteúdo)
├── data/              conteúdo compartilhado: config, preços, serviços, procedimentos, imagens, textos/
├── seo/               tudo o que o Google lê: Documento.astro (<head>), schemas.ts, trilhas.ts
├── pages/             endereços do site; montam os dados de SEO e chamam o template ativo
├── layouts/           Site.astro (junta SEO + template ativo) e PaginaCategoria.astro
├── templates/
│   ├── ativo.ts       qual template está em uso (só ele entra no site)
│   ├── index.ts       lista de templates disponíveis
│   ├── delicado/      fundo claro, nude e rosa suave, com detalhe dourado (mesma organização)
│   ├── profissional/  marrom e dourado em degradê, títulos com serifa, rodapé escuro (mesma organização)
│   └── classico/      preto e dourado
│       ├── index.ts         entrega as peças do contrato
│       ├── Layout.astro     topo, rodapé, barra de agendamento
│       ├── paginas/         Inicio, Servicos, Categoria, Procedimento, NaoEncontrada
│       ├── componentes/     componentes visuais
│       ├── ui.ts            classes de estilo do template
│       ├── hero-image.ts    imagem do topo da home
│       └── estilos.css      CSS global e fontes do template
└── types/             tipos do conteúdo, de SEO e o contrato dos templates (template.ts)
```

---

# Templates

- **Trocar o template:** mudar o nome da pasta no import de `src/templates/ativo.ts`. Só o template ativo entra no site (CSS, fontes e imagens dos outros não são carregados).
- **Criar um template:** criar `src/templates/<nome>/` com um `index.ts` (tipado como `Template`) que cumpra o contrato de `src/types/template.ts` (Cabecalho, Layout, as 5 páginas, ícones e cor do navegador) e acrescentar o nome na lista de `src/templates/index.ts`. O `npm run check` acusa peças faltando ou com dados errados.
- **Ícones:** cada template diz quais arquivos de favicon usa (o clássico usa os de `public/`, o delicado os de `public/delicado/`, o profissional os de `public/profissional/`).
- **CSS do template:** o do delicado fica preso à classe `.tema-delicado` do `<body>` (o do profissional, à `.tema-profissional`); as cores são variáveis (`bg-(--porcelana)`, `text-(--cacau)`).
- **Tailwind por template:** cada `estilos.css` começa com `@import "tailwindcss" source(none);` e `@source "./";`, para o Tailwind ler só a pasta do próprio template. Sem isso, as classes dos outros templates entram no CSS do site.
- **Faixa de promoção** (só no profissional): texto e liga/desliga em `src/data/promocao.ts`.
- **O template só desenha.** Ele nunca define endereço, título, descrição, canonical, Open Graph ou dados para o Google; isso vem de `src/pages` + `src/seo`. Trocar de template não pode mudar nada disso.
- **Nenhum texto dentro do template.** Títulos, parágrafos, botões e mensagens do WhatsApp ficam em `src/data/textos`. No template ficam só itens de interface (nomes do menu, textos de acessibilidade) e ícones.
- Páginas em `src/pages` nunca importam um template diretamente: usam `template` de `src/templates` e `layouts/Site.astro`.

---

# Estrutura de dados

Todos os dados compartilhados ficam em:

```
src/data
```

Principais arquivos:

```
config.ts
imagens.ts
precos.ts
procedimentos/
servicos/
textos/        textos de todas as páginas (inicio.ts, servicos.ts, geral.ts)
```

Nunca repetir informações existentes nesses arquivos.

---

# Configuração Global

Informações do salão devem ser obtidas exclusivamente através de:

```
src/data/config.ts
```

Exemplos:

- nome
- telefone
- endereço
- Instagram
- cidade
- estado
- domínio
- WhatsApp

Nunca escrever essas informações diretamente nos componentes.

Correto:

```ts
config.whatsapp(...)
```

Errado:

```ts
"https://wa.me/5547..."
```

---

# UI

Cada template possui um pequeno Design System próprio (`src/templates/<nome>/ui.ts`). No template clássico:

```
src/templates/classico/ui.ts
```

Sempre reutilizar.

Exemplos:

```
ui.container
ui.containerMedium
ui.containerSmall

ui.section
ui.sectionAlt

ui.title
ui.paragraph

ui.card
ui.imageCard

ui.buttonPrimary

ui.eyebrow
ui.eyebrowSmall
```

Evite repetir grandes blocos de classes Tailwind.

Caso um padrão seja reutilizado em vários componentes, centralize em `ui.ts`.

---

# Componentes

Componentes visuais ficam dentro do template (`src/templates/<nome>/componentes`).

Componentes devem ser reutilizáveis.

Nunca criar componentes específicos para apenas um procedimento.

Correto:

```astro
<HeroServico servico={procedimento} />
```

Evitar:

```
HeroProgressiva
HeroMaquiagem
HeroUnhas
```

Sempre receber dados via props.

---

# Tipagem

Todo componente deve possuir tipagem.

Tipos ficam em:

```
src/types
```

Principais:

```
Procedimento

FAQItem

HeroServicoData

IntroducaoServicoData

BeneficiosServicoData

FAQServicoData

CTAAgendamentoData
```

Evite utilizar `any`.

---

# Procedimentos

Cada procedimento possui um arquivo próprio.

Exemplo:

```
progressiva.ts
mechas.ts
hidratação.ts
escova.ts
```

Todos implementam:

```ts
Procedimento
```

---

# Categorias

As páginas de categoria utilizam:

```
src/data/servicos
```

Exemplos:

```
cabelo.ts

depilacao.ts

maquiagem.ts

sobrancelhas.ts

unhas.ts
```

---

# Imagens

O projeto utiliza:

```
astro:assets
```

Sempre que possível utilize:

```astro
import { Image } from "astro:assets";
```

As imagens dos serviços ficam centralizadas em:

```
src/data/imagens.ts
```

Evite caminhos hardcoded.

Correto:

```ts
imagemHero: imagens.cabelo
```

Errado:

```ts
"/images/services/cabelo.jpg"
```

---

# SEO

O projeto já possui:

- Meta Description
- Keywords
- Canonical
- Open Graph
- Twitter Cards
- BeautySalon Schema
- Service Schema
- FAQ Schema
- Sitemap

Tudo isso fica em `src/seo` e é montado pelas páginas (`src/pages`), nunca pelos templates:

- `src/seo/Documento.astro`: `<head>` completo (título, descrição, canonical, Open Graph, Twitter, favicon) e os dados para o Google
- `src/seo/schemas.ts`: BeautySalon, Service, FAQ e trilha (BreadcrumbList)
- `src/seo/trilhas.ts`: trilha de cada tipo de página

Não remover nem duplicar informações de SEO.

**Google Analytics e cookies (LGPD):** `src/privacidade/AvisoCookies.astro` entra no fim do `<body>` pelo `Documento.astro`, igual em todos os templates (estilo próprio, sem classes do template). O Analytics (`src/data/analytics.ts`) só carrega depois do "Aceitar" e só no domínio oficial; cada clique em link `wa.me` vira o evento `clique_whatsapp`. Textos do aviso e da política em `src/data/textos/privacidade.ts`; a página `/politica-de-privacidade/` usa `paginas.Texto` de cada template; o rodapé de cada template tem os links "Política de privacidade" e "Preferências de cookies" (`data-preferencias-cookies`).

Sempre preservar a estratégia existente.

---

# Performance

Prioridades:

- utilizar astro:assets
- lazy loading
- imagens otimizadas
- evitar JavaScript desnecessário
- evitar hidratação quando não necessária

Sempre pensar em Core Web Vitals.

---

# Estilo de Código

Preferências do projeto:

- código simples
- legível
- reutilizável
- bem tipado
- sem duplicação

Prefira extrair lógica para arquivos compartilhados em vez de copiar código.

---

# Antes de finalizar qualquer alteração

Sempre executar:

```bash
npm run check
```

Resultado esperado:

```
0 errors

0 warnings

0 hints
```

Depois:

```bash
npm run build
```

Resultado esperado:

- Build concluído
- Sitemap gerado
- Nenhum erro

Nunca considerar uma alteração concluída sem esses dois comandos.

---

# Roadmap

## Sprint 1

- Estrutura inicial

Status:

✅ Concluído

---

## Sprint 2

- Centralização de dados
- Types
- Config
- Procedimentos

Status:

✅ Concluído

---

## Sprint 3

- Componentização
- Componentes reutilizáveis
- Design System

Status:

✅ Concluído

---

## Sprint 4

- SEO
- Schema.org
- astro:assets
- Performance inicial
- Tipagem refinada

Status:

✅ Concluído

---

## Sprint 5

Objetivos atuais:

- Melhorar Core Web Vitals
- Lazy Loading inteligente
- Revisão de acessibilidade
- Revisão completa de SEO técnico
- Otimizações finais de performance
- Auditoria Lighthouse
- Polimento para produção

---

# Filosofia do Projeto

Este projeto prioriza qualidade acima de velocidade.

Sempre prefira:

- reutilização
- organização
- escalabilidade
- consistência

em vez de soluções rápidas ou específicas.

Qualquer nova funcionalidade deve seguir os padrões já estabelecidos e integrar-se naturalmente à arquitetura existente.