# Instrucoes permanentes do projeto NerdGeral

## 1. Objetivo do produto

NerdGeral e um portal editorial brasileiro sobre videogames com identidade visual inspirada em sites, revistas digitais e portais de games de 1999 a 2005.

O projeto deve combinar:

- aparencia nostalgica e personalidade autoral;
- HTML estatico rapido e indexavel;
- boa experiencia em celulares e desktops;
- acessibilidade e navegacao por teclado;
- publicacao simples de reviews, analises, detonados, videos e minijogos;
- integracao gradual com Cloudflare Pages, Functions, D1 e Turnstile.

A nostalgia e uma camada visual. Nao e permissao para usar tecnologia obsoleta, prejudicar leitura, acessibilidade, SEO ou desempenho.

## 2. Estado e arquivos de origem

A migracao parte destes arquivos legados:

- `index.html`;
- `style.css`;
- `main.js`;
- `catalogo.json`;
- conteudos JSON existentes, incluindo a review de Doom II;
- imagens existentes em `assets/`.

Antes de alterar uma funcionalidade existente, examine o arquivo legado correspondente. Preserve textos, identidade visual e comportamento, salvo quando o plano autorizar explicitamente uma mudanca.

## 3. Stack obrigatoria

- Astro em modo estatico (`output: "static"`).
- TypeScript com configuracao `strict`.
- Markdown ou MDX para conteudo editorial.
- Astro Content Collections para validacao dos conteudos.
- CSS nativo, preservando a base visual existente.
- JavaScript ou TypeScript nativo para interacoes e minijogos.
- Cloudflare Pages para build e hospedagem.
- URL de producao: `https://nerdgeral.pages.dev`.
- Comando de build: `npm run build`.
- Diretorio de saida: `dist/`.

## 4. Restricoes obrigatorias

Nao fazer sem uma tarefa explicitamente aprovada:

- nao adicionar React, Vue, Svelte, Tailwind, Bootstrap ou jQuery;
- nao ativar SSR;
- nao adicionar banco de dados, autenticacao ou CMS;
- nao implementar Cloudflare D1, Functions ou Turnstile durante a migracao editorial inicial;
- nao redesenhar o site;
- nao substituir a paleta, tipografia ou identidade visual por um tema generico;
- nao reescrever todo o CSS quando uma alteracao localizada resolver;
- nao duplicar metadados em um catalogo manual;
- nao carregar o texto principal de artigos por `fetch` no navegador;
- nao usar `innerHTML` com dados externos ou conteudo editorial;
- nao publicar conteudo com `draft: true`;
- nao apagar o legado antes de validar o build e comparar as funcionalidades;
- nao fazer alteracoes fora da fase ativa do plano;
- nao instalar dependencias sem justificar a necessidade no resumo da tarefa.

Se houver conflito entre conveniencia e estas regras, pare e registre a decisao necessaria. Nao improvise uma nova arquitetura.

## 5. Arquitetura alvo

```text
public/
  assets/
  games/
src/
  components/
  content/
    reviews/
    analises/
    detonados/
    videos/
    jogos/
  layouts/
  pages/
  scripts/
  styles/
  content.config.ts
astro.config.mjs
package.json
tsconfig.json
```

Responsabilidades:

- `src/pages/`: rotas e composicao de paginas;
- `src/layouts/`: estrutura comum, metadados e layout editorial;
- `src/components/`: componentes pequenos e reutilizaveis;
- `src/content/`: conteudo autoral em Markdown/MDX;
- `src/scripts/`: interacoes isoladas, sem responsabilidade editorial;
- `src/styles/`: tokens, estilos globais e estilos compartilhados;
- `public/`: arquivos copiados sem processamento e jogos isolados quando aplicavel.

## 6. Modelo editorial

Cada publicacao deve ter URL propria e HTML gerado no build.

Rotas esperadas:

- `/reviews/<slug>/`;
- `/analises/<slug>/`;
- `/detonados/<slug>/`;
- `/videos/<slug>/`;
- `/jogos/<slug>/`.

A pagina inicial deve mostrar resumos e links, nunca o texto completo de todas as publicacoes.

### Review

Campos minimos:

- `title`;
- `subtitle` opcional;
- `description`;
- `publishedAt`;
- `updatedAt` opcional;
- `author`;
- `cover`;
- `coverAlt`;
- `platforms` com pelo menos um item;
- `genres`;
- `developer` opcional;
- `publisher` opcional;
- `releaseYear` opcional;
- `rating` de 0 a 10;
- `positives` com pelo menos um item;
- `negatives` com pelo menos um item;
- `tags`;
- `featured`, padrao `false`;
- `draft`, padrao `true`.

### Analise

Nao exige nota, positivos ou negativos. Deve aceitar titulo, subtitulo, descricao, datas, autor, capa, texto, tags, destaque e rascunho.

### Detonado

Deve aceitar jogo, plataforma, dificuldade, aviso de spoilers e capitulos. Detonados extensos podem possuir uma pagina indice e uma pagina por etapa ou fase.

### Video

Deve possuir texto editorial proprio. Um iframe isolado nao e uma publicacao suficiente. Deve aceitar plataforma, identificador do video, miniatura, duracao e texto complementar.

## 7. Regras de HTML, CSS e acessibilidade

- Usar HTML semantico: `header`, `nav`, `main`, `article`, `section`, `aside` e `footer` de acordo com o significado.
- Uma pagina editorial deve ter um unico `h1`.
- Manter hierarquia de titulos sem saltos arbitrarios.
- Incluir link `Pular para o conteudo`.
- Manter foco visivel e navegacao por teclado.
- Usar botoes reais para acoes e links reais para navegacao.
- Toda imagem informativa deve ter texto alternativo.
- Corpo de artigos: minimo de 16 px, `line-height` entre 1.6 e 1.8 e largura proxima de 72 caracteres.
- Preservar `prefers-reduced-motion`.
- Nao iniciar som ou musica automaticamente.
- Componentes interativos devem ter estados de foco, hover, ativo e desabilitado.
- A aparencia retro nao pode depender de texto piscando, pop-ups, Flash ou layout fixo de 800 x 600.

## 8. SEO e compartilhamento

Cada pagina publicada deve gerar:

- `title` unico;
- meta description;
- URL canonica;
- Open Graph basico;
- imagem social quando disponivel;
- datas de publicacao e atualizacao;
- autoria;
- breadcrumbs quando aplicavel.

O site deve gerar sitemap e RSS. Nao inventar dados estruturados, datas, autores, avaliacoes de usuarios ou notas agregadas.

## 9. Pixel Smash e outros jogos

Durante a primeira migracao, preservar o funcionamento atual. Melhorias devem ocorrer em tarefa separada.

Regras permanentes:

- logica de jogo separada da logica editorial;
- controles compativeis com mouse, teclado e toque quando aplicavel;
- sons opcionais e nunca automaticos;
- recorde local pode usar `localStorage`;
- pontuacao global exige validacao no servidor e nao deve confiar no cliente;
- compartilhamento deve usar URL estavel do jogo;
- jogos maiores devem ser isolados para que falhas nao quebrem o portal.

## 10. Qualidade e seguranca

- Validar todo dado recebido de formulario ou API no servidor quando recursos dinamicos forem adicionados.
- Escapar conteudo exibido e evitar `innerHTML`.
- Nao expor tokens, segredos ou chaves no codigo cliente.
- Nao armazenar segredos no repositorio.
- Manter dependencias no minimo necessario.
- Preservar UTF-8 em todos os arquivos.
- Nao editar arquivos gerados em `dist/`.
- Nao versionar `node_modules/`, `dist/`, `.astro/` ou arquivos `.env`.

## 11. Metodo de trabalho obrigatorio da IA

Para cada tarefa:

1. Ler este arquivo e `IMPLEMENTATION_PLAN.md`.
2. Identificar a fase ativa e trabalhar somente nela.
3. Inspecionar apenas os arquivos necessarios.
4. Registrar uma checklist curta antes de editar.
5. Fazer alteracoes pequenas e coesas.
6. Executar as validacoes definidas para a fase.
7. Corrigir erros causados pela propria alteracao.
8. Nao mascarar falhas removendo validacoes.
9. Atualizar o status e as evidencias em `IMPLEMENTATION_PLAN.md`.
10. Encerrar com arquivos alterados, decisoes, comandos, resultado das validacoes e pendencias.

Se a tarefa exigir uma decisao nao coberta pelo plano, registrar a questao em `Decisoes pendentes` e parar antes da mudanca irreversivel.

## 12. Definicao global de pronto

Uma alteracao so esta pronta quando:

- atende aos criterios da fase ativa;
- `npm run build` termina com codigo zero;
- nao introduz erro conhecido no console nas paginas alteradas;
- URLs afetadas foram verificadas;
- acessibilidade basica por teclado foi preservada;
- nao publica rascunhos;
- nao duplica a fonte de verdade de conteudo;
- o resumo final informa limitacoes restantes sem afirmar sucesso nao verificado.
