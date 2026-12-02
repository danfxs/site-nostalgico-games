Atue como um desenvolvedor front-end especialista em Astro e em web design clássico de portais de videogames do início dos anos 2000 (2000–2004, estilo UOL Jogos, Outer Space, IGN/GameSpot antigos e fansites independentes).

Quero migrar meu site atual (**NerdGeral**, feito em HTML, CSS e JS puros e hospedado no Cloudflare Pages) para **Astro**, mantendo o site 100% estático, ultraleve, sem propaganda e sem rastreadores, enquanto refino a interface para ficar ainda mais fiel à estética dos portais de games dos anos 2000.

### 1. O que preservar da identidade atual
- A marca **NerdGeral**, o logotipo pixelado colorido, a barra superior estilo janela/executável (`NERDGERAL.EXE` / `PRESS START TO CONTINUE`) e a faixa amarela de destaque logo abaixo do menu.
- A paleta escura de fundo com textura sutil nas bordas externas e os destaques em ciano, amarelo e rosa/magenta.
- A filosofia de web independente: zero anúncios, zero pop-ups, zero scripts pesados.

### 2. Arquitetura em Astro (Obrigatório)
- Configure o projeto em **Astro** com saída estática (`output: 'static'`) pronto para deploy no Cloudflare Pages.
- Crie um layout base único (`src/layouts/BaseLayout.astro`) contendo o cabeçalho, barra de navegação, ticker de aviso, estrutura de colunas e rodapé.
- Crie componentes reutilizáveis em `.astro` para:
  - `SidebarBox.astro` (caixas laterais com barra de título clássica).
  - `ScoreTable.astro` (tabela de notas no final das reviews).
  - `ScreenshotFrame.astro` (moldura para imagens 4:3 com legenda colada na base).
  - `RetroBadges.astro` (faixa de selos `88x31` no rodapé).
- Configure **Astro Content Collections** (`src/content/config.ts`) para:
  - `reviews`: com frontmatter contendo `title`, `platform` (ex: SNES, Mega Drive, PC, Xbox, Switch), `year`, `developer`, `genre`, `releaseDate`, `author`, `coverImage`, `summary` e objeto `scores` (`graphics`, `sound`, `gameplay`, `fun`, `total`).
  - `artigos`: para matérias especiais, listas, curiosidades e detonados em Markdown.
- Gere automaticamente:
  - Página inicial (`index.astro`) listando as últimas análises e artigos publicados.
  - Página de listagem geral de Análises (`analises/index.astro`) com filtro simples por plataforma/console.
  - Páginas individuais dinâmicas (`analises/[slug].astro` e `artigos/[slug].astro`).

### 3. Refinamento Estético para Portais dos Anos 2000
Ajuste o CSS global para transformar o visual "synthwave moderno espaçoso" em um portal denso e autêntico de 2002:
- **Layout Fixo de Portal:** Contêiner principal centralizado com largura máxima fixa entre `860px` e `920px`, cercado por fundo escuro com padrão repetido (`background-repeat: repeat`, estilo scanlines ou grade fina).
- **Grid Clássico de 2 ou 3 Colunas:** Remova o excesso de espaçamento moderno. Use colunas separadas por bordas secas de `1px solid`, com menu lateral esquerdo compacto (`175px`–`190px`) estilo diretório de links (bullet quadrado + hover simples) em vez de cards grandes empilhados, e área principal de conteúdo ao lado (opcionalmente uma coluna direita estreita para "Top Jogos" e "Últimas Atualizações").
- **Bordas e Relevo de Época:** `border-radius: 0px` em 100% dos elementos. Use bordas rígidas de `1px`, barras de título das caixas com degradê linear horizontal sutil e botões com efeito clássico de relevo (`border-style: outset` e `:active` com `inset`).
- **Tipografia Densa:**
  - Textos corridos, menus e tabelas: `Verdana, Tahoma, "Trebuchet MS", sans-serif` em `12px` ou `13px`, com `line-height: 1.5` (padrão de legibilidade da web nos anos 2000).
  - Títulos principais, logotipo, ticker e números de nota: mantenha a fonte pixelada (`Press Start 2P` ou `Silkscreen`) apenas como acento visual, nunca em parágrafos longos.
- **Elementos Autênticos de Review:**
  - **Screenshots 4:3 (`640x480` ou `320x240`):** Exibidas no meio do texto com borda sólida de `1px` e uma faixa escura de legenda (`11px`, Tahoma) colada diretamente abaixo da imagem.
  - **Caixa de Veredito / Tabela de Notas:** No fim de cada review, exiba uma tabela estilo planilha clássica com notas de `0.0` a `10.0` para *Gráficos*, *Som*, *Jogabilidade*, *Diversão/Fator Replay* e uma caixa destacada com a *Nota Final* e *Prós / Contras*.
  - **Rodapé Clássico:** Inclua contador de páginas/atualização e uma fileira de botões pixelados `88x31` em SVG/CSS puro (ex: `"100% SEM PROPAGANDA"`, `"FEITO EM ASTRO"`, `"1024x768"`, `"NERDGERAL"`).

### 4. Entrega esperada
1. Estrutura completa de pastas e arquivos do projeto Astro.
2. Código completo dos layouts, componentes, estilos globais e configurações de Content Collections.
3. Duas reviews de exemplo completas em Markdown (uma de um jogo clássico de 16-bits e outra de um FPS clássico de PC) para validar a tabela de notas, screenshots e listagem automática.