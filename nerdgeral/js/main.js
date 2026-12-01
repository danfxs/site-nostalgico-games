
"use strict";

document.addEventListener("DOMContentLoaded", () => {
  const GAME_DURATION = 15;
  const RECORD_KEY = "nerdgeral-pixel-smash-record";
  const CATALOG_PATH = "catalogo.json";

  const startButton = document.getElementById("start");
  const targetButton = document.getElementById("target");
  const shareButton = document.getElementById("share");
  const scoreElement = document.getElementById("score");
  const timeElement = document.getElementById("time");
  const recordElement = document.getElementById("record");
  const sideRecordElement = document.getElementById("side-record");
  const gameMessage = document.getElementById("game-message");

  let score = 0;
  let timeLeft = GAME_DURATION;
  let timerId = null;
  let gameRunning = false;

  // Recorde local
  function getRecord() {
    try {
      const value = Number(localStorage.getItem(RECORD_KEY));
      return Number.isFinite(value) && value >= 0 ? value : 0;
    } catch {
      return 0;
    }
  }

  function updateRecordDisplay() {
    const record = getRecord();

    if (recordElement) recordElement.textContent = record;
    if (sideRecordElement) sideRecordElement.textContent = record;
  }

  // Minijogo
  function updateGameDisplay() {
    if (scoreElement) scoreElement.textContent = score;
    if (timeElement) timeElement.textContent = timeLeft;
  }

  function endGame() {
    gameRunning = false;
    clearInterval(timerId);
    timerId = null;

    if (targetButton) targetButton.disabled = true;

    if (startButton) {
      startButton.disabled = false;
      startButton.textContent = "Jogar novamente";
    }

    const previousRecord = getRecord();

    if (score > previousRecord) {
      let saved = false;

      try {
        localStorage.setItem(RECORD_KEY, String(score));
        saved = true;
      } catch {
        // O jogo continua funcionando sem armazenamento.
      }

      if (gameMessage) {
        gameMessage.textContent = saved
          ? `NOVO RECORDE! Você marcou ${score} pontos!`
          : `Fim de jogo! Você marcou ${score} pontos, mas o recorde não pôde ser salvo.`;
      }

      updateRecordDisplay();
    } else if (gameMessage) {
      gameMessage.textContent =
        `Fim de jogo! Você marcou ${score} pontos. Tente superar seu recorde!`;
    }
  }

  function startGame() {
    if (gameRunning) return;

    clearInterval(timerId);

    score = 0;
    timeLeft = GAME_DURATION;
    gameRunning = true;

    updateGameDisplay();

    if (startButton) {
      startButton.disabled = true;
      startButton.textContent = "Partida em andamento...";
    }

    if (targetButton) {
      targetButton.disabled = false;
      targetButton.textContent = "!";
    }

    if (gameMessage) {
      gameMessage.textContent =
        "Clique no alvo o mais rápido que puder!";
    }

    timerId = setInterval(() => {
      timeLeft -= 1;

      if (timeLeft <= 0) {
        timeLeft = 0;
        updateGameDisplay();
        endGame();
        return;
      }

      updateGameDisplay();
    }, 1000);
  }

  function hitTarget() {
    if (!gameRunning) return;

    score += 1;
    updateGameDisplay();

    if (targetButton) {
      targetButton.textContent = score % 2 === 0 ? "!" : "★";
    }
  }

  if (startButton) {
    startButton.addEventListener("click", startGame);
  }

  if (targetButton) {
    targetButton.addEventListener("click", hitTarget);
  }

  updateGameDisplay();
  updateRecordDisplay();

  // Compartilhamento
  async function shareSite() {
    const shareData = {
      title: "NerdGeral — Games, nostalgia e diversão",
      text: "Conheça o NerdGeral, um cantinho retrô para quem curte videogames!",
      url: window.location.href
    };

    try {
      if (navigator.share) {
        await navigator.share(shareData);
        return;
      }

      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(
          `${shareData.text} ${shareData.url}`
        );

        if (gameMessage) {
          gameMessage.textContent =
            "Link copiado! Compartilhe com seus amigos.";
        }

        return;
      }

      window.prompt("Copie o link do NerdGeral:", shareData.url);
    } catch (error) {
      if (error && error.name === "AbortError") return;

      if (gameMessage) {
        gameMessage.textContent =
          "Não foi possível compartilhar automaticamente. Copie o endereço do site.";
      }
    }
  }

  if (shareButton) {
    shareButton.addEventListener("click", shareSite);
  }

  // Utilitários para montar o conteúdo com segurança
  function createElement(tag, className, text) {
    const element = document.createElement(tag);

    if (className) element.className = className;

    if (text !== undefined && text !== null) {
      element.textContent = String(text);
    }

    return element;
  }

  function addText(parent, tag, className, text) {
    const element = createElement(tag, className, text);
    parent.appendChild(element);
    return element;
  }

  function formatDate(value) {
    if (!value) return "";

    const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);

    if (!match) return value;

    return `${match[3]}/${match[2]}/${match[1]}`;
  }

  function addList(parent, title, items) {
    if (!Array.isArray(items) || items.length === 0) return;

    const section = createElement("section", "review-section");
    addText(section, "h4", "", title);

    const list = createElement("ul", "review-list");

    items.forEach((item) => {
      list.appendChild(createElement("li", "", item));
    });

    section.appendChild(list);
    parent.appendChild(section);
  }

  // Reviews
  function findReviewsContainer() {
    const reviewPanel = document.getElementById("analises");

    if (!reviewPanel) return null;

    return reviewPanel.querySelector(".panel-content");
  }

  function renderReview(review, catalogEntry) {
    const article = createElement("article", "content-card");

    const title =
      review.titulo || catalogEntry.titulo || "Review sem título";

    const summary =
      review.resumo ||
      catalogEntry.descricao ||
      "Leia a análise deste jogo.";

    addText(article, "h3", "content-card-title", title);

    const metadata = [];

    if (review.jogo) metadata.push(review.jogo);
    if (review.anoLancamento) metadata.push(String(review.anoLancamento));
    if (review.autor) metadata.push(`Por ${review.autor}`);

    const date = formatDate(
      review.dataPublicacao || catalogEntry.dataPublicacao
    );

    if (date) metadata.push(date);

    if (metadata.length) {
      addText(article, "p", "content-meta", metadata.join(" • "));
    }

    if (typeof review.nota === "number") {
      const maxScore =
        typeof review.notaMaxima === "number" && review.notaMaxima > 0
          ? review.notaMaxima
          : 10;

      addText(
        article,
        "p",
        "review-rating",
        `NOTA: ${review.nota.toLocaleString("pt-BR")} / ${maxScore.toLocaleString("pt-BR")}`
      );
    }

    addText(article, "p", "content-summary", summary);

    const details = createElement("details", "review-details");

    details.appendChild(
      createElement("summary", "", "Ler análise completa")
    );

    if (Array.isArray(review.plataformas) && review.plataformas.length) {
      addText(
        details,
        "p",
        "review-platforms",
        `Plataformas: ${review.plataformas.join(", ")}`
      );
    }

    if (Array.isArray(review.secoes)) {
      review.secoes.forEach((sectionData) => {
        if (!sectionData || !sectionData.texto) return;

        const section = createElement("section", "review-section");

        if (sectionData.titulo) {
          addText(section, "h4", "", sectionData.titulo);
        }

        addText(section, "p", "", sectionData.texto);
        details.appendChild(section);
      });
    }

    addList(details, "Pontos positivos", review.pontosPositivos);
    addList(details, "Pontos negativos", review.pontosNegativos);

    if (review.veredito) {
      const verdict = createElement("section", "review-section");
      addText(verdict, "h4", "", "Veredito");
      addText(verdict, "p", "", review.veredito);
      details.appendChild(verdict);
    }

    const tags = review.tags || catalogEntry.tags;

    if (Array.isArray(tags) && tags.length) {
      addText(article, "p", "content-tags", tags.join(" · "));
    }

    article.appendChild(details);

    return article;
  }

  async function loadReviews(catalog) {
    const container = findReviewsContainer();

    if (!container) {
      console.warn("NerdGeral: área de análises não encontrada.");
      return;
    }

    const limit = Number(catalog.configuracoes?.reviewsNaHome) || 5;
    const entries = catalog.conteudos?.reviews;

    if (!Array.isArray(entries)) {
      container.replaceChildren(
        createElement("p", "muted", "A lista de reviews não está configurada.")
      );
      return;
    }

    const publishedEntries = entries
      .filter((entry) => entry && entry.publicado === true && entry.arquivo)
      .sort((a, b) =>
        String(b.dataPublicacao || "").localeCompare(
          String(a.dataPublicacao || "")
        )
      )
      .slice(0, limit);

    container.replaceChildren();

    if (!publishedEntries.length) {
      container.appendChild(
        createElement(
          "p",
          "muted",
          "Ainda não há análises publicadas. Volte em breve!"
        )
      );
      return;
    }

    const results = await Promise.all(
      publishedEntries.map(async (entry) => {
        try {
          const response = await fetch(entry.arquivo);

          if (!response.ok) {
            throw new Error(`HTTP ${response.status}`);
          }

          const review = await response.json();

          return { entry, review };
        } catch (error) {
          console.error(
            `NerdGeral: erro ao carregar ${entry.arquivo}`,
            error
          );

          return { entry, review: null };
        }
      })
    );

    results.forEach(({ entry, review }) => {
      if (!review) {
        const errorCard = createElement("article", "content-card");

        addText(
          errorCard,
          "h3",
          "content-card-title",
          entry.titulo || "Conteúdo indisponível"
        );

        addText(
          errorCard,
          "p",
          "muted",
          "Não foi possível carregar esta análise."
        );

        container.appendChild(errorCard);
        return;
      }

      container.appendChild(renderReview(review, entry));
    });
  }

  // Catálogo
  async function loadCatalog() {
    try {
      const response = await fetch(CATALOG_PATH, {
        cache: "no-cache"
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      const catalog = await response.json();

      if (!catalog || typeof catalog !== "object" || !catalog.conteudos) {
        throw new Error("Formato do catálogo inválido.");
      }

      await loadReviews(catalog);
    } catch (error) {
      console.error("NerdGeral: erro ao carregar o catálogo.", error);

      const container = findReviewsContainer();

      if (container) {
        container.replaceChildren(
          createElement(
            "p",
            "muted",
            "Não foi possível carregar as análises. Verifique se o catálogo está publicado."
          )
        );
      }
    }
  }

  loadCatalog();
});
