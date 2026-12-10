# Instruções do projeto NerdGeral

Portal editorial brasileiro sobre videogames, com visual nostálgico inspirado em sites de 1999 a 2005. A nostalgia é só visual: não pode prejudicar leitura, acessibilidade, SEO ou desempenho.

Produção: `https://nerdgeral.pages.dev` (Cloudflare Pages).

## Stack

- Astro 7 em modo estático (`output: "static"`), TypeScript `strict`.
- Conteúdo em Markdown/MDX com Content Collections (`src/content.config.ts`).
- CSS nativo em `src/styles/`. Interações em JS/TS nativo em `src/scripts/`.
- Cloudflare Functions em `functions/api/` (contador de visitas e livro de visitas), com D1 e Turnstile. Migrations em `migrations/`.
- Importe o `z` de `astro/zod`, não de `astro:content`.

## Comandos

```bash
npm install
npm run dev
npm run check   # tipos e hints do Astro; deve terminar com 0 erros, 0 warnings e 0 hints
npm run build   # saída em dist/
```

Não use `npm audit fix --force`: ele faz downgrade do Astro. Não edite `dist/`.

## Estrutura

- `src/pages/`: rotas. `src/layouts/`: `BaseLayout` e `ArticleLayout`. `src/components/`: componentes pequenos.
- `src/content/{reviews,analises,detonados,videos}/<slug>/index.md`: uma pasta por publicação, com a capa ao lado.
- `functions/api/`: APIs do servidor. `docs/`: configuração do Cloudflare (D1, Turnstile).
- `.gemini/`: documentos de planejamento (`IMPLEMENTATION_PLAN.md`, `AGENTS.md`). Consulte o plano antes de mudanças grandes.

## Como adicionar um vídeo

Crie `src/content/videos/<slug>/` com `index.md` e a capa (`capa.jpg`). Use como modelo `src/content/videos/gunslinger-lendas-iniciais/index.md`.

Frontmatter obrigatório: `title`, `description`, `publishedAt` (data real de publicação no YouTube), `author: "NerdGeral"`, `cover`, `coverAlt`, `type: "video"`, `youtubeUrl` (`https://www.youtube.com/watch?v=<id>`), `coverVideo`, `tags` e `draft: false`. O corpo deve ter um texto editorial próprio e, se o vídeo tiver, os capítulos com timestamps.

A miniatura pode vir de `https://i.ytimg.com/vi/<id>/hqdefault.jpg`.

## Regras

- Não adicione React, Vue, Svelte, Tailwind, Bootstrap ou jQuery.
- Não ative SSR. Não redesenhe o site nem troque a paleta e a tipografia.
- Não use `innerHTML` com dados externos ou editoriais; use `textContent`.
- Não publique conteúdo com `draft: true` e não duplique metadados em catálogos manuais.
- Não exponha segredos no código cliente nem no repositório. Preserve UTF-8.
- Faça alterações pequenas e localizadas. Não instale dependências sem justificar.

## HTML, acessibilidade e SEO

- HTML semântico, um único `h1` por página, link "Pular para o conteúdo" e foco visível.
- Imagens informativas com texto alternativo. Corpo de artigos com no mínimo 16 px.
- Respeite `prefers-reduced-motion`. Nunca inicie som automaticamente.
- Cada página publicada tem `title` único, description, canonical e Open Graph. Não invente datas, autores ou notas.

## Servidor (Functions)

- Valide tudo que chega de formulários e APIs no servidor e use consultas parametrizadas (`bind`).
- O livro de visitas grava como `pending`; só mensagens `approved` aparecem.
- Decisão do autor: não aplicar rate limiting, por causa do baixo tráfego. Analytics e placar global do Pixel Smash estão adiados.

## Definição de pronto

- `npm run check` e `npm run build` terminam sem erros.
- URLs afetadas verificadas, rascunhos não publicados.
- O resumo final informa limitações, sem afirmar sucesso que não foi verificado.
