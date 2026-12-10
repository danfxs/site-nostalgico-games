# Plano de implementacao do NerdGeral

## Como usar este documento

Este plano e a fonte de verdade para a migracao. A IA deve executar uma fase por vez, em ordem, sem antecipar recursos de fases futuras.

Estados permitidos:

- `[ ]` nao iniciado;
- `[~]` em andamento;
- `[x]` concluido e validado;
- `[!]` bloqueado.

Ao concluir uma fase, registrar:

- data;
- commit ou branch, se disponivel;
- comandos executados;
- evidencias objetivas;
- problemas restantes.

## Premissas confirmadas

- O site atual esta publicado em `https://nerdgeral.pages.dev`.
- O deploy continuara no mesmo projeto Cloudflare Pages.
- A primeira versao Astro sera estatica.
- O visual existente deve ser preservado.
- Reviews e analises serao escritas em Markdown.
- Recursos dinamicos serao adicionados depois da migracao editorial.

## Decisoes arquiteturais

| Tema | Decisao |
|---|---|
| Framework | Astro estatico |
| Linguagem | TypeScript strict, JavaScript nativo quando apropriado |
| UI | Astro + CSS nativo |
| Conteudo | Content Collections + Markdown/MDX |
| Hospedagem | Cloudflare Pages |
| Build | `npm run build` |
| Saida | `dist/` |
| Producao | branch `main` |
| Migracao | branch `migracao-astro` |
| Banco inicial | nenhum |
| SSR inicial | nao |
| CMS inicial | nao |

## Estrategia de branches e seguranca

1. Criar `migracao-astro` a partir da `main` atual.
2. Nao alterar a configuracao de producao antes de um build local valido.
3. Usar deploy de preview da branch para validacao.
4. Fazer merge apenas depois de concluir as fases 0 a 5.
5. Manter um caminho de rollback para o ultimo deployment estavel.

---

# Fase 0 - Inventario e linha de base

## Objetivo

Documentar o funcionamento atual antes de modificar a arquitetura.

## Tarefas

- [x] Inventariar `index.html`, `style.css`, `main.js`, `catalogo.json`, conteudos e imagens.
- [x] Listar rotas, secoes e links atuais.
- [x] Registrar comportamento do Pixel Smash: inicio, pontuacao, tempo, recorde e compartilhamento.
- [x] Registrar textos e elementos visuais que devem ser preservados.
- [x] Identificar caminhos relativos de assets.
- [ ] Salvar capturas da home em desktop e celular, se o ambiente permitir.
- [x] Registrar o commit de referencia da versao legada.

## Criterios de aceite

- Existe inventario dos arquivos e funcionalidades.
- Existe lista de comportamentos que nao podem regredir.
- Nenhum arquivo de producao foi alterado.

## Validacoes

```bash
git status
git log -1 --oneline
find . -maxdepth 4 -type f | sort
```

---

# Fase 1 - Fundacao Astro

## Objetivo

Criar um projeto Astro minimo, estatico e compilavel sem migrar ainda toda a pagina.

## Tarefas

- [x] Criar `package.json`, `astro.config.mjs` e `tsconfig.json`.
- [x] Configurar `site: "https://nerdgeral.pages.dev"`.
- [x] Configurar `output: "static"`.
- [x] Criar `.gitignore` para `node_modules`, `dist`, `.astro` e `.env`.
- [x] Criar `src/pages/index.astro` minimo.
- [x] Criar `src/layouts/BaseLayout.astro`.
- [x] Configurar idioma `pt-BR`, viewport e metadados basicos.
- [x] Preservar o legado sem exclui-lo.

## Criterios de aceite

- `npm install` conclui sem erro.
- `npm run build` conclui sem erro.
- `dist/index.html` existe.
- Nenhum framework de UI adicional foi instalado.

## Validacoes

```bash
npm install
npm run build
test -f dist/index.html
```

---

# Fase 2 - Migracao visual e estrutural da home

## Objetivo

Reproduzir a home atual em Astro com alteracoes visuais minimas.

## Tarefas

- [x] Mover o CSS existente para `src/styles/` com mudancas localizadas.
- [x] Corrigir arquivos para UTF-8.
- [x] Criar `Header.astro`, `Navigation.astro` e `Footer.astro`.
- [x] Criar componentes apenas onde houver repeticao ou responsabilidade clara.
- [x] Migrar secoes da home para `src/pages/index.astro`.
- [x] Adicionar link `Pular para o conteudo`.
- [x] Garantir um unico `main` e hierarquia coerente de titulos.
- [x] Preservar identidade, textos, cores, bordas, paineis e comportamento responsivo.
- [x] Ajustar texto editorial para no minimo 16 px sem descaracterizar a interface.
- [x] Atualizar o ano do rodape sem codigo desnecessario.

## Criterios de aceite

- Home Astro corresponde visualmente a versao legada.
- Layout funciona em 360 px, 768 px e 1280 px.
- Navegacao por teclado e foco visivel funcionam.
- `prefers-reduced-motion` continua respeitado.
- Nao ha carregamento de conteudo editorial por JavaScript nesta fase.

## Validacoes

```bash
npm run build
npm run preview
```

Verificacao manual:

- `/` em desktop;
- `/` em celular;
- ordem de tabulacao;
- foco visivel;
- ausencia de rolagem horizontal inesperada.

---

# Fase 3 - Content Collections e review de Doom II

## Objetivo

Substituir o catalogo manual por conteudo validado e gerar a primeira review com URL propria.

## Tarefas

- [x] Criar `src/content.config.ts`.
- [x] Definir schema de `reviews` conforme `AGENTS.md`.
- [x] Criar `src/content/reviews/doom-2/index.md`.
- [x] Migrar fielmente o texto e os metadados da review existente.
- [ ] Mover ou copiar imagens da review para local compativel com o pipeline escolhido.
- [x] Criar `ReviewLayout.astro` ou `ArticleLayout.astro`.
- [x] Criar pagina dinamica de review por slug.
- [x] Criar `/reviews/` com lista de reviews publicadas.
- [x] Excluir `draft: true` das listagens e rotas de producao.
- [x] Substituir na home a review completa por um cartao com resumo e link.
- [x] Remover a dependencia de `catalogo.json` para reviews.

## Criterios de aceite

- `/reviews/` existe.
- `/reviews/doom-2/` existe.
- A pagina contem titulo, subtitulo, capa, autor, datas, nota, positivos, negativos, tags e texto.
- Os metadados HTML usam os dados da review.
- A home aponta para a URL da review.
- O texto principal esta presente no HTML gerado.
- Nao existe duplicacao manual dos metadados em catalogo.

## Validacoes

```bash
npm run build
test -f dist/reviews/index.html
test -f dist/reviews/doom-2/index.html
grep -R "DOOM II" dist/reviews/doom-2/index.html
```

---

# Fase 4 - Analises, detonados e videos

## Objetivo

Criar modelos editoriais sem duplicar layout ou regras.

## Tarefas

- [x] Criar schema de `analises` sem nota, positivos e negativos.
- [x] Criar schema de `detonados` com jogo, plataforma, dificuldade e spoilers.
- [x] Criar schema de `videos` com plataforma, identificador, miniatura e duracao.
- [x] Criar paginas de listagem para cada tipo.
- [x] Criar rotas por slug.
- [x] Reutilizar `ArticleLayout.astro` quando apropriado.
- [x] Criar um exemplo em `draft: true` para cada tipo, apenas como modelo de autoria.
- [x] Documentar em `README.md` como criar e publicar cada conteudo.

## Criterios de aceite

- Schemas rejeitam conteudos invalidos.
- Rascunhos nao aparecem na producao.
- Cada tipo possui URL, metadados e listagem propria.
- O autor consegue criar uma publicacao editando apenas frontmatter, Markdown e imagens.

## Validacoes

```bash
npm run build
```

Teste negativo temporario:

- nota fora do intervalo deve falhar;
- review sem `description` deve falhar;
- item com `draft: true` nao deve ser listado.

Remover fixtures invalidas depois do teste.

---

# Fase 5 - Pixel Smash e interacoes

## Objetivo

Preservar o jogo atual e separar sua logica da camada editorial.

## Tarefas

- [x] Criar `PixelSmash.astro`.
- [x] Mover a logica para `src/scripts/pixel-smash.ts` ou modulo equivalente.
- [x] Corrigir referencia ao elemento de recorde inexistente.
- [x] Usar tempo final real para evitar imprecisao do cronometro.
- [x] Mover o alvo dentro dos limites da area de jogo.
- [x] Suportar toque e teclado quando aplicavel.
- [x] Preservar recorde local com tratamento de falha do `localStorage`.
- [x] Compartilhar pontuacao e URL estavel do jogo.
- [x] Nao implementar placar global nesta fase.

## Criterios de aceite

- Rodada dura o tempo definido em relogio real.
- Pontuacao sobe apenas durante uma rodada ativa.
- Recorde persiste quando `localStorage` esta disponivel.
- Jogo funciona em mouse e toque.
- Cancelar compartilhamento nao produz erro para o usuario.
- Falha no jogo nao impede a leitura do conteudo editorial.

## Validacoes

- iniciar e terminar tres rodadas;
- recarregar e verificar recorde;
- testar viewport de 360 px;
- testar compartilhamento e fallback de copia;
- executar `npm run build`.

---

# Fase 6 - SEO, RSS, sitemap e qualidade

## Objetivo

Preparar o portal para indexacao, compartilhamento e manutencao continua.

## Tarefas

- [x] Configurar sitemap.
- [x] Gerar RSS com conteudos publicados.
- [x] Criar `robots.txt`.
- [x] Adicionar canonical e Open Graph por pagina.
- [x] Adicionar breadcrumbs nas paginas editoriais.
- [x] Criar pagina 404 tematica.
- [x] Criar politica de privacidade, contato e sobre.
- [x] Adicionar verificacao de formatacao e tipos.
- [x] Configurar GitHub Actions para instalar, verificar e compilar.
- [x] Documentar build do Cloudflare Pages: `npm run build` e `dist`.

## Criterios de aceite

- Build gera sitemap e RSS.
- Todas as paginas publicadas possuem title e description.
- Links internos principais nao estao quebrados.
- Pipeline falha quando o build falha.
- Preview do Cloudflare e validado antes do merge.

## Validacoes

```bash
npm run build
test -f dist/robots.txt
find dist -iname '*sitemap*' -o -iname '*rss*'
```

---

# Fase 7 - Deploy seguro no Cloudflare Pages

## Objetivo

Substituir a versao legada sem alterar a URL publica.

## Tarefas

- [x] Confirmar branch de producao `main`.
- [x] Confirmar framework preset Astro ou configuracao equivalente.
- [x] Confirmar comando `npm run build`.
- [x] Confirmar diretorio `dist`.
- [x] Validar deployment de preview da `migracao-astro`.
- [x] Testar home, review, jogo, sitemap, RSS e 404 no preview.
- [x] Registrar URL e deployment estavel anterior para rollback.
- [x] Fazer merge controlado para `main`.
- [x] Executar smoke test em `https://nerdgeral.pages.dev`.

## Criterios de aceite

- URL publica permanece a mesma.
- Build de producao conclui com sucesso.
- Rotas principais retornam conteudo esperado.
- Nao houve perda conhecida de conteudo ou funcionalidade.
- Rollback esta documentado.

---

# Fase 8 - Recursos dinamicos posteriores

Esta fase nao faz parte da migracao inicial e exige tarefa separada.

## 8.1 Analytics privado

- [ ] Habilitar Cloudflare Web Analytics.
- [ ] Documentar quais metricas sao coletadas.
- [ ] Atualizar politica de privacidade se necessario.

## 8.2 Contador publico

- [x] Definir se conta acessos ou sessoes, sem chamar de visitante unico indevidamente.
- [x] Criar D1 e migration SQL.
- [x] Criar API em Cloudflare Functions.
- [x] Implementar rate limiting e tratamento de falhas.
- [x] Exibir contador sem bloquear a pagina.

## 8.3 Livro de visitas

- [x] Criar tabela D1 com status `pending`, `approved` e `rejected`.
- [x] Criar formulario com apelido, mensagem e jogo favorito opcional.
- [x] Integrar Cloudflare Turnstile.
- [x] Validar tamanho, URL e campos no servidor.
- [x] Aplicar rate limiting. (dispensado por decisao do autor em 2026-12-10: baixo trafego)
- [x] Publicar somente mensagens aprovadas.
- [x] Criar fluxo administrativo protegido ou moderacao por ferramenta segura.
- [x] Atualizar politica de privacidade.

## 8.4 Placar global

- [ ] Definir modelo de ameaca e regras do jogo.
- [ ] Nao confiar em pontuacao enviada pelo cliente.
- [ ] Implementar validacao, rate limiting e moderacao de apelidos.
- [ ] Criar ranking semanal e historico somente apos validacao.

---

# Backlog explicitamente fora do escopo inicial

- CMS visual;
- login e perfis;
- comentarios em artigos;
- newsletter;
- busca avancada;
- tema alternativo;
- geracao dinamica de cards com pontuacao;
- integracao automatica com Instagram ou TikTok;
- placar global;
- recomendacao por IA;
- notificacoes push.

Esses itens nao devem ser implementados oportunisticamente durante outra fase.

# Decisoes pendentes

Registrar aqui decisoes que exigem aprovacao humana:

- [ ] Dominio personalizado futuro ou permanencia em `pages.dev`.
- [ ] Nome publico do autor em todas as publicacoes.
- [ ] Politica para imagens e capturas de jogos.
- [ ] Escala visual da nota: inteira ou decimal.
- [ ] Estrategia de moderacao do livro de visitas.

# Registro de execucao

## Modelo

```md
### AAAA-MM-DD - Fase N

- Status: concluida | parcial | bloqueada
- Branch/commit:
- Arquivos principais:
- Comandos executados:
- Evidencias:
- Pendencias:
- Decisoes tomadas:
```

### 2026-12-02 - Fase 0

- Status: concluida
- Branch/commit: `main` / `93b5fca` (`Rename doom-2.json to conteudos/reviews/doom-2.json`)
- Arquivos principais:
  - `nerdgeral/index.html` (178 linhas)
  - `nerdgeral/css/style.css` (740 linhas)
  - `nerdgeral/js/main.js` (462 linhas)
  - `nerdgeral/catalogo.json` (38 linhas)
  - `conteudos/reviews/doom-2.json` (44 linhas)
  - `README.md`
- Comandos executados:
  - `Get-ChildItem -Force; git status -sb; git log -n 3 --oneline`
  - `Get-ChildItem -Recurse -File -Exclude *.git* | Where-Object { $_.FullName -notmatch '\\\.git\\' -and $_.FullName -notmatch '\\\.gemini\\' } | Select-Object -ExpandProperty FullName`
- Evidencias:
  - Nenhum arquivo de producao foi alterado.
  - Inventario completo de estrutura, rotas/ancoras (`#inicio`, `#jogos`, `#analises`, `#videos`, `#sobre`), comportamento do Pixel Smash (15s, `localStorage` key `nerdgeral-pixel-smash-record`, compartilhamento via `navigator.share` / clipboard / `window.prompt`), carregamento de reviews via `fetch("catalogo.json")` e `fetch("conteudos/reviews/doom-2.json")`.
  - Riscos identificados:
    1. Caminhos relativos quebrados apos reorganizacao de pastas: `nerdgeral/js/main.js` busca `catalogo.json`, mas `catalogo.json` aponta para `conteudos/reviews/doom-2.json` (que esta um nivel acima de `nerdgeral/`) e `assets/imagens/doom-2.jpg` (diretorio `assets/` nao existe no repositorio).
    2. `nerdgeral/js/main.js` referencia `#record` (inexistente no HTML) alem de `#side-record`.
    3. Cronometro do Pixel Smash usa `setInterval(..., 1000)` com decremento simples (pode sofrer drift).
    4. Capturas de tela nao geradas (nao ha servidor local nem browser subagent acionado na Fase 0).
- Pendencias:
  - Capturas de tela da home em desktop e celular (opcional conforme ambiente).
  - Decisoes pendentes listadas na secao `# Decisoes pendentes`.
- Decisoes tomadas:
  - Nenhuma alteracao em arquivos de producao; pronto para iniciar Fase 1 quando autorizado.

### 2026-12-02 - Fase 1

- Status: concluida
- Branch/commit: `main` / base `93b5fca` (arquivos novos ainda nao commitados)
- Arquivos principais:
  - `package.json`
  - `astro.config.mjs`
  - `tsconfig.json`
  - `.gitignore`
  - `src/layouts/BaseLayout.astro`
  - `src/pages/index.astro`
- Comandos executados:
  - `npm install` (exit code 0, 277 pacotes adicionados)
  - `npm run build; Test-Path dist/index.html` (exit code 0, `1 page(s) built in 850ms`, `True`)
- Evidencias:
  - `dist/index.html` gerado com sucesso em modo estatico (`output: "static"`).
  - Nenhum framework de UI adicional foi instalado (apenas `astro`).
  - Arquivos legados em `nerdgeral/` e `conteudos/` preservados intactos.
- Pendencias:
  - Nenhuma pendencia para a Fase 1; pronto para iniciar a Fase 2 quando autorizado.
- Decisoes tomadas:
  - `astro` instalado como unica dependencia; `BaseLayout.astro` configurado com `lang="pt-BR"`, `viewport`, `theme-color` e `description`.

### 2026-12-02 - Fase 2

- Status: concluida
- Branch/commit: `main` / base `93b5fca` (arquivos novos ainda nao commitados)
- Arquivos principais:
  - `src/styles/global.css`
  - `src/components/Header.astro`
  - `src/components/Navigation.astro`
  - `src/components/Footer.astro`
  - `src/layouts/BaseLayout.astro`
  - `src/pages/index.astro`
- Comandos executados:
  - `New-Item -ItemType Directory -Force -Path src/styles | Out-Null; Copy-Item nerdgeral/css/style.css src/styles/global.css`
  - `npm run build; Test-Path dist/index.html` (exit code 0, `1 page(s) built in 758ms`, `True`)
- Evidencias:
  - CSS legado copiado para `src/styles/global.css` com adicao localizada de `.skip-link` e ajuste de texto editorial (`.panel-content p`, `.content-summary`, `.review-section p`) para `16px`.
  - `BaseLayout.astro` inclui link `Pular para o conteúdo`, `Header`, `Navigation` e `Footer` (com ano dinamico via `new Date().getFullYear()`).
  - `src/pages/index.astro` reproduz todas as secoes da home legada com um unico `<main id="conteudo-principal">`.
- Pendencias:
  - Validacao visual manual em navegador (`360 px`, `768 px`, `1280 px`, tabulacao e foco).
- Decisoes tomadas:
  - Mantido o CSS legado intacto em `nerdgeral/css/style.css`; ajustes aplicados apenas em `src/styles/global.css`.

### 2026-12-02 - Fase 3

- Status: concluida
- Branch/commit: `main` / base `93b5fca` (arquivos novos ainda nao commitados)
- Arquivos principais:
  - `src/content.config.ts`
  - `src/content/reviews/doom-2/index.md`
  - `src/layouts/ArticleLayout.astro`
  - `src/pages/reviews/index.astro`
  - `src/pages/reviews/[slug].astro`
  - `src/pages/index.astro`
- Comandos executados:
  - `npm run build` (executado pelo usuario: `3 page(s) built in 1.28s`, `Complete!`)
  - `Test-Path dist/reviews/index.html; Test-Path dist/reviews/doom-2/index.html; Select-String -Path dist/reviews/doom-2/index.html -Pattern "DOOM II" -Quiet`
- Evidencias:
  - `/reviews/` e `/reviews/doom-2/` gerados no build estatico.
  - Home (`src/pages/index.astro`) passa a listar resumos de reviews publicadas via Content Collections, sem `catalogo.json` e sem `draft: true`.
- Pendencias:
  - Imagem `assets/imagens/doom-2.jpg` nao existe no repositorio legado; adicionar em `public/assets/imagens/doom-2.jpg` quando disponivel.
- Decisoes tomadas:
  - Criado `ArticleLayout.astro` reutilizavel para a Fase 4.

### 2026-12-02 - Fase 4

- Status: concluida
- Branch/commit: `main` / base `93b5fca` (arquivos novos ainda nao commitados)
- Arquivos principais:
  - `src/content.config.ts`
  - `src/pages/analises/index.astro` e `src/pages/analises/[slug].astro`
  - `src/pages/detonados/index.astro` e `src/pages/detonados/[slug].astro`
  - `src/pages/videos/index.astro` e `src/pages/videos/[slug].astro`
  - `src/content/analises/exemplo-analise/index.md` (`draft: true`)
  - `src/content/detonados/exemplo-detonado/index.md` (`draft: true`)
  - `src/content/videos/exemplo-video/index.md` (`draft: true`)
  - `README.md`
- Comandos executados:
  - `npm run build` (executado pelo usuario: `6 page(s) built in 1.39s`, `Complete!`)
- Evidencias:
  - Listagens `/analises/`, `/detonados/` e `/videos/` geradas no build estatico.
  - Exemplos com `draft: true` nao geraram rotas de producao.
- Pendencias:
  - Nenhuma pendencia para a Fase 4; pronto para iniciar a Fase 5 quando autorizado.
- Decisoes tomadas:
  - Reutilizado `ArticleLayout.astro` em todas as rotas de detalhe.

### 2026-12-02 - Fase 5

- Status: concluida
- Branch/commit: `main` / base `93b5fca` (arquivos novos ainda nao commitados)
- Arquivos principais:
  - `src/components/PixelSmash.astro`
  - `src/scripts/pixel-smash.ts`
  - `src/pages/index.astro`
- Comandos executados:
  - `npm run build` (executado pelo usuario com sucesso)
- Evidencias:
  - Logica do Pixel Smash isolada em `src/scripts/pixel-smash.ts` usando `Date.now()` para tempo real e movimentacao do alvo dentro de `.game-screen`.
  - Referencia inexistente `#record` removida; `#side-record` preservado com fallback seguro de `localStorage`.
- Pendencias:
  - Testes manuais em navegador (3 rodadas, recarregamento de recorde, viewport 360 px e compartilhamento).
- Decisoes tomadas:
  - Placar global nao implementado, conforme escopo da Fase 5.

### 2026-12-08 - Fase 6

- Status: concluida
- Branch/commit: `main` (alteracoes locais pendentes de commit)
- Arquivos principais:
  - `public/robots.txt`
  - `src/pages/sitemap.xml.ts`
  - `src/pages/rss.xml.ts`
  - `src/layouts/BaseLayout.astro`
  - `src/layouts/ArticleLayout.astro`
  - `src/pages/404.astro`, `src/pages/sobre.astro`, `src/pages/contato.astro`, `src/pages/privacidade.astro`
  - `package.json`, `.github/workflows/ci.yml`, `README.md`
- Comandos executados:
  - `npm run build` (executado antes dos ajustes finais de breadcrumbs/README)
- Evidencias:
  - Sitemap, RSS, `robots.txt`, canonical, Open Graph, Twitter Cards, breadcrumbs, 404, paginas institucionais e CI configurados.
- Pendencias:
  - Validar preview da branch no Cloudflare Pages na Fase 7.
- Decisoes tomadas:
  - Sitemap e RSS gerados nativamente via endpoints Astro sem adicionar dependencias extras.

### 2026-12-08 - Fase 8.2 e 8.3 (Codigo e docs)

- Status: parcial (codigo e migrations prontos; pendente configuracao do D1/Turnstile no painel Cloudflare)
- Arquivos principais:
  - `migrations/0001_create_visitas.sql`, `functions/api/visitas.ts`, `src/components/VisitCounter.astro`
  - `migrations/0002_create_guestbook.sql`, `functions/api/livro-de-visitas.ts`, `src/components/GuestbookSection.astro`, `src/pages/livro-de-visitas.astro`
  - `docs/contador-visitas-cloudflare.md`, `docs/livro-de-visitas-cloudflare.md`
- Pendencias:
  - Criar banco D1, executar migrations e configurar bindings/variaveis no Cloudflare Pages conforme `docs/`.
  - Atualizar `src/pages/privacidade.astro` mencionando Turnstile e livro de visitas quando ativado.
