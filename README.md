# 🎮 NerdGeral — Insert Coin to Continue!

<p align="center">
  <strong>🕹️ GAMES • NOSTALGIA • DIVERSÃO 🕹️</strong>
</p>

<p align="center">
  <em>Do tempo dos fliperamas à próxima fase da história dos videogames.</em>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/STATUS-EM%20DESENVOLVIMENTO-ff3cac?style=for-the-badge&labelColor=101020" alt="Status: Em desenvolvimento">
  <img src="https://img.shields.io/badge/FEITO%20COM-PIXELS%20E%20PAIXÃO-00f5ff?style=for-the-badge&labelColor=101020" alt="Feito com pixels e paixão">
  <img src="https://img.shields.io/badge/ERA%20DOURADA-2000--2002-ffe66d?style=for-the-badge&labelColor=101020" alt="Inspirado na era de 2000 a 2002">
</p>

---

## 💾 Bem-vindo ao NerdGeral!

Lembra daquela época em que entrar na internet era uma aventura, os sites tinham cores vibrantes, GIFs animados, contadores de visitas e botões que pareciam saídos de um fliperama? Quando descobrir um jogo novo era quase como encontrar um tesouro e passar horas lendo uma análise podia ser tão divertido quanto jogar?

**O NerdGeral nasceu para resgatar essa sensação.**

Este projeto é um portal digital dedicado à cultura dos videogames, inspirado na estética dos sites de games do início dos anos 2000, mas construído com tecnologias atuais. A ideia é reunir análises, notícias, listas especiais, jogos para navegador, galerias e vídeos em um espaço feito por quem gosta de videogames e quer compartilhar essa paixão.

Aqui, a nostalgia encontra a web moderna. O visual é retrô, mas a experiência é pensada para funcionar tanto no computador quanto no celular.

> **INSERT COIN. START GAME. KEEP PLAYING.**

## 🕹️ O que vem por aí?

| Área                  | O que você vai encontrar                                               |
| --------------------- | ---------------------------------------------------------------------- |
| 🎮 Reviews            | Análises, opiniões e vereditos sobre jogos clássicos e modernos.       |
| 📰 Notícias           | Novidades do universo gamer, lançamentos e acontecimentos importantes. |
| 📼 Especiais          | Listas, curiosidades, retrospectivas e histórias dos videogames.       |
| 👾 Jogos de navegador | Pequenas experiências jogáveis diretamente no site.                    |
| 🖼️ Galerias          | Imagens, wallpapers e lembranças da história dos games.                |
| 📺 Vídeos             | Conteúdos do canal NerdGeral no YouTube.                               |
| 🏆 Recordes           | Pontuações e desafios para quem quiser provar suas habilidades.        |

*O portal está em desenvolvimento, então algumas áreas ainda serão implementadas ao longo das próximas fases.*

## 💿 Uma estética de outra época. Uma estrutura de hoje.

A identidade visual do NerdGeral bebe da fonte dos antigos portais de videogame: neon, pixels, painéis, referências a fliperamas e aquele espírito de uma internet que parecia um grande playground.

Por trás dessa aparência, o projeto utiliza uma estrutura simples, organizada e preparada para crescer.

- **HTML, CSS e JavaScript** para a experiência no navegador.
- **JSON** para organizar o catálogo e os dados dos conteúdos.
- **GitHub** para versionamento e manutenção do código.
- **Cloudflare Pages** para publicação e hospedagem.
- **Design responsivo** para diferentes tamanhos de tela.
- **SEO** como parte da evolução planejada, com páginas próprias para os conteúdos.

A proposta é manter o projeto leve, acessível e fácil de atualizar, sem abandonar a personalidade visual que o torna especial.

## 🧩 Como o projeto está organizado?

```text
nerdgeral/
├── index.html
├── catalogo.json
├── css/
│   └── style.css
├── js/
│   └── main.js
├── conteudos/
│   └── reviews/
│       └── doom-2.json
└── assets/
    └── imagens/
        └── doom-2.jpg
```

**Uma explicação rápida para quem chegou agora:**

- `index.html` — estrutura principal do site.
- `catalogo.json` — catálogo que registra os conteúdos disponíveis.
- `css/style.css` — identidade visual, cores, efeitos e layout.
- `js/main.js` — funcionalidades interativas e carregamento dos conteúdos.
- `conteudos/reviews/` — dados individuais das análises.
- `assets/imagens/` — espaço reservado para capas, ilustrações e outros recursos visuais.

A estrutura será ampliada conforme novas seções e funcionalidades forem implementadas.

## 👾 Primeiro desafio: Pixel Smash

Todo bom fliperama precisa de um desafio!

O **Pixel Smash** é o minijogo inicial do NerdGeral, criado como uma primeira experiência interativa do portal. A missão é simples: acerte o alvo o máximo de vezes possível antes que o tempo acabe.

**15 segundos. Reflexos rápidos. Recorde pessoal.**

É só o começo. Novos jogos, desafios e possibilidades poderão aparecer conforme o projeto evoluir.

## 🚀 Como executar o projeto?

Você pode clonar o repositório e executar o site localmente com um servidor HTTP.

```bash
git clone [URL_DO_SEU_REPOSITORIO](https://github.com/danfxs/site-nostalgico-games.git)
cd nerdgeral
```

Depois, inicie um servidor local. Se tiver Python instalado, por exemplo:

```bash
python -m http.server 8000
```

Abra no navegador:

```text
http://localhost:8000
```

> **Dica:** não abra o `index.html` diretamente com um duplo clique. Como o site utiliza `fetch()` para carregar arquivos JSON, um servidor HTTP local evita problemas de acesso aos arquivos.

Para publicar o projeto, a proposta é conectar o repositório ao Cloudflare Pages e configurar a publicação a partir do GitHub.

## 🛠️ Próximas fases

O desenvolvimento será dividido em etapas, como um bom jogo com várias fases:

- [x] Criar a identidade visual retrô.
- [x] Montar a estrutura inicial da página.
- [x] Implementar o minijogo Pixel Smash.
- [x] Criar o catálogo central de conteúdos.
- [x] Preparar o primeiro modelo de review em JSON.
- [ ] Exibir capas e imagens dos jogos.
- [ ] Criar páginas individuais para as análises.
- [ ] Implementar notícias, especiais e galerias.
- [ ] Integrar os vídeos do canal NerdGeral.
- [ ] Preparar sitemap, robots.txt e melhorias de SEO.
- [ ] Expandir os jogos de navegador e os recordes.
- [ ] Adicionar novas referências à velha internet gamer.

*O checklist acompanha a evolução do projeto e será atualizado à medida que as funcionalidades forem concluídas.*

## ❤️ Por que NerdGeral?

Porque videogame é mais do que apertar botões. São histórias, personagens, trilhas sonoras, tardes inteiras diante da tela, descobertas inesperadas e memórias que continuam vivas muito depois de desligarmos o console.

O NerdGeral quer celebrar tudo isso: os clássicos que abriram caminho, os jogos atuais que continuam surpreendendo e as experiências que ainda estão por vir.

Não importa se você começou nos fliperamas, no PC, no Mega Drive, no Super Nintendo, no PlayStation ou em qualquer outra plataforma. Se videogame faz parte da sua história, este espaço também é seu.

---

<p align="center">
  <strong>🎮 NERDGERAL 🎮</strong><br>
  <em>Press Start to Remember.</em><br><br>
  <code>© NerdGeral — Games, nostalgia e diversão.</code>
</p>


## Publicação de conteúdo (Astro Content Collections)

Cada publicação fica em `src/content/<colecao>/<slug>/index.md` com `draft: false` para ser publicada no build:

- **Reviews** (`src/content/reviews/`): exige `title`, `description`, `publishedAt`, `author`, `cover`, `coverAlt`, `platforms`, `genres`, `rating` (0 a 10), `positives`, `negatives`, `tags`.
- **Análises** (`src/content/analises/`): não exige nota, positivos ou negativos; usa os campos editoriais básicos.
- **Detonados** (`src/content/detonados/`): exige `game`, `platform`, `difficulty`, `spoilers` (opcional `chapters`).
- **Vídeos** (`src/content/videos/`): exige `videoPlatform`, `videoId`, `thumbnail`, `duration` e texto editorial próprio.

Modelos em `draft: true` estão disponíveis em cada pasta de coleção.

## Deploy (Cloudflare Pages)

- **Branch de produção:** `main`
- **Comando de build:** `npm run build`
- **Diretório de saída:** `dist`
