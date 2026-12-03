const GAME_DURATION_MS = 15_000;
const RECORD_KEY = "nerdgeral-pixel-smash-record";

export function initPixelSmash(): void {
  const startButton = document.getElementById("start") as HTMLButtonElement | null;
  const targetButton = document.getElementById("target") as HTMLButtonElement | null;
  const shareButton = document.getElementById("share") as HTMLButtonElement | null;
  const gameScreen = document.querySelector(".game-screen") as HTMLElement | null;
  const scoreElement = document.getElementById("score");
  const timeElement = document.getElementById("time");
  const sideRecordElement = document.getElementById("side-record");
  const gameMessage = document.getElementById("game-message");

  if (!startButton || !targetButton) return;

  let score = 0;
  let endTime = 0;
  let timerId: number | null = null;
  let gameRunning = false;

  function getRecord(): number {
    try {
      const value = Number(localStorage.getItem(RECORD_KEY));
      return Number.isFinite(value) && value >= 0 ? value : 0;
    } catch {
      return 0;
    }
  }

  function updateRecordDisplay(): void {
    const record = getRecord();
    if (sideRecordElement) sideRecordElement.textContent = String(record);
  }

  function updateDisplay(secondsLeft: number): void {
    if (scoreElement) scoreElement.textContent = String(score);
    if (timeElement) timeElement.textContent = String(secondsLeft);
  }

  function moveTarget(): void {
    if (!gameScreen || !targetButton) return;

    const padding = 6;
    const maxX = Math.max(0, gameScreen.clientWidth - targetButton.offsetWidth - padding * 2);
    const maxY = Math.max(0, gameScreen.clientHeight - targetButton.offsetHeight - padding * 2);

    const randomX = padding + Math.floor(Math.random() * (maxX + 1));
    const randomY = padding + Math.floor(Math.random() * (maxY + 1));

    targetButton.style.left = `${randomX}px`;
    targetButton.style.top = `${randomY}px`;
  }

  function resetTargetPosition(): void {
    if (!targetButton) return;
    targetButton.style.position = "";
    targetButton.style.left = "";
    targetButton.style.top = "";
  }

  function endGame(): void {
    gameRunning = false;
    if (timerId !== null) {
      window.clearInterval(timerId);
      timerId = null;
    }

    if (targetButton) {
      targetButton.disabled = true;
      resetTargetPosition();
    }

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
        // O jogo continua funcionando sem armazenamento local.
      }

      if (gameMessage) {
        gameMessage.textContent = saved
          ? `NOVO RECORDE! Você marcou ${score} pontos!`
          : `Fim de jogo! Você marcou ${score} pontos, mas o recorde não pôde ser salvo.`;
      }

      updateRecordDisplay();
    } else if (gameMessage) {
      gameMessage.textContent = `Fim de jogo! Você marcou ${score} pontos. Tente superar seu recorde!`;
    }
  }

  function startGame(): void {
    if (gameRunning) return;

    if (timerId !== null) {
      window.clearInterval(timerId);
    }

    score = 0;
    endTime = Date.now() + GAME_DURATION_MS;
    gameRunning = true;

    updateDisplay(Math.ceil(GAME_DURATION_MS / 1000));

    if (startButton) {
      startButton.disabled = true;
      startButton.textContent = "Partida em andamento...";
    }

    if (targetButton) {
      targetButton.disabled = false;
      targetButton.textContent = "!";
      moveTarget();
    }

    if (gameMessage) {
      gameMessage.textContent = "Clique no alvo o mais rápido que puder!";
    }

    timerId = window.setInterval(() => {
      const remainingMs = endTime - Date.now();
      if (remainingMs <= 0) {
        updateDisplay(0);
        endGame();
        return;
      }
      updateDisplay(Math.ceil(remainingMs / 1000));
    }, 100);
  }

  function hitTarget(): void {
    if (!gameRunning) return;
    score += 1;
    updateDisplay(Math.max(0, Math.ceil((endTime - Date.now()) / 1000)));
    if (targetButton) {
      targetButton.textContent = score % 2 === 0 ? "!" : "★";
      moveTarget();
    }
  }

  async function shareScore(): Promise<void> {
    const record = getRecord();
    const shareUrl = `${window.location.origin}/#jogos`;
    const shareText =
      score > 0
        ? `Marquei ${score} pontos no Pixel Smash do NerdGeral! Meu recorde é ${record}.`
        : `Conheça o Pixel Smash no NerdGeral! Meu recorde é ${record} pontos.`;

    const shareData = {
      title: "Pixel Smash — NerdGeral",
      text: shareText,
      url: shareUrl
    };

    try {
      if (navigator.share) {
        await navigator.share(shareData);
        return;
      }

      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(`${shareText} ${shareUrl}`);
        if (gameMessage) {
          gameMessage.textContent = "Link copiado! Compartilhe com seus amigos.";
        }
        return;
      }

      window.prompt("Copie o link do Pixel Smash:", shareUrl);
    } catch (error) {
      if (error instanceof Error && error.name === "AbortError") return;
      if (gameMessage) {
        gameMessage.textContent =
          "Não foi possível compartilhar automaticamente. Copie o endereço do site.";
      }
    }
  }

  startButton.addEventListener("click", startGame);
  targetButton.addEventListener("click", hitTarget);
  if (shareButton) {
    shareButton.addEventListener("click", shareScore);
  }

  updateDisplay(Math.ceil(GAME_DURATION_MS / 1000));
  updateRecordDisplay();
}
