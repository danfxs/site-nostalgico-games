# Steering & Diretrizes de Desenvolvimento — Portal NerdGeral

## 1. Visão do Projeto
O **NerdGeral** é um portal independente de videogames (reviews, artigos, detonados e curiosidades sobre jogos clássicos e modernos) inspirado na estética autêntica dos sites e portais brasileiros e internacionais de games do início dos anos 2000 (2000–2004).
- **Idioma:** Português do Brasil (`pt-BR`) em toda a interface, rotas e textos.
- **Filosofia:** Web artesanal, rápida, 100% livre de anúncios, banners comerciais, pop-ups, cookies de rastreamento ou frameworks pesados no cliente.

## 2. Stack Técnica (Inviolável)
- **Framework:** Astro (modo `static`, otimizado para Cloudflare Pages).
- **JavaScript no Cliente:** Evite ao máximo. Priorize HTML e CSS estáticos gerados no build. Use `<script>` vanilla mínimo apenas se houver interatividade estritamente necessária (ex: filtro simples de plataforma). Nunca instale React, Vue, Tailwind CSS ou bibliotecas de UI modernas.
- **Conteúdo:** Todo conteúdo editorial (reviews, artigos, detonados) deve viver em **Astro Content Collections** (`src/content/`) usando arquivos Markdown (`.md`) com frontmatter tipado via Zod em `src/content/config.ts`.

## 3. Regras de Design e Estética (Anos 2000)
Toda nova página ou componente deve seguir rigorosamente estas regras visuais:
1. **Geometria Rígida:** `border-radius: 0` em absolutamente todos os elementos. Proibido usar cantos arredondados, pílulas ou avatares circulares.
2. **Contêiner Fixo Centralizado:** Todo o layout reside dentro de um contêiner principal centralizado de largura fixa (`880px` a `920px`), emoldurado por um fundo escuro com textura sutil repetida (`background-repeat: repeat`).
3. **Densidade de Informação:** Evite espaçamentos excessivos ("respiro" moderno de landing pages SaaS). Use paddings compactos (`6px` a `12px`), bordas sólidas de `1px` e divisórias claras entre blocos.
4. **Barras de Título Clássicas:** Caixas laterais e seções devem ter cabeçalhos compactos com fundo em degradê linear sutil ou cor sólida contrastante e texto em caixa alta.
5. **Botões e Controles:** Use estilo clássico de interface de época (`border: 1px solid` com efeito `outset`/`inset` no `:active`) e links de menu densos em listas simples.
6. **Tipografia:**
   - **Corpo de texto, tabelas, menus e metadados:** `Verdana, Tahoma, "Trebuchet MS", sans-serif` em tamanhos compactos (`12px` ou `13px`).
   - **Acentos retrô (Logotipo, títulos principais, ticker, notas):** Fonte pixelada (`Press Start 2P` ou `Silkscreen`). Nunca use fonte pixelada em blocos de leitura longa.
7. **Imagens e Screenshots:**
   - Screenshots dentro de reviews devem simular proporção clássica (`4:3`) com borda sólida de `1px` e legenda colada na borda inferior dentro de uma faixa escura.
8. **Rodapé:** Deve manter o visual clássico de portal independente, incluindo selos pixelados no formato padrão `88x31`.

## 4. Anti-Padrões (Estritamente Proibido)
- **NÃO** transformar o layout em uma single-page application moderna.
- **NÃO** usar glassmorphism, sombras difusas (`box-shadow` grande e borrado), animações de escala no hover ou skeletons de carregamento.
- **NÃO** criar sub-cards com padding enorme para listas simples de links na barra lateral; prefira listas densas estilo diretório de portal.
- **NÃO** adicionar espaços reservados para anúncios (`adsense`, banners afiliados, etc.).
- **NÃO** exigir edição manual de HTML para publicar uma nova review — tudo deve funcionar criando um novo arquivo `.md` na pasta da coleção correspondente.