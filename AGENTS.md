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

```
src/
│
├── assets/
│
├── components/
│
├── data/
│
├── layouts/
│
├── pages/
│
├── styles/
│
└── types/
```

---

# Estrutura de dados

Todos os dados compartilhados ficam em:

```
src/data
```

Principais arquivos:

```
config.ts
ui.ts
imagens.ts
precos.ts
procedimentos/
servicos/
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

O projeto possui um pequeno Design System em:

```
src/data/ui.ts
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

saude-capilar.ts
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

Não remover nem duplicar informações de SEO.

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