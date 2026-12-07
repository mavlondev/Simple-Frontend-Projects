// 1. HTML elementlarini olamiz
const cells = document.querySelectorAll(".cell");
const statusText = document.getElementById("status");
const restartBtn = document.getElementById("restart");
const resetScoreBtn = document.getElementById("resetScore");
const scoreXText = document.getElementById("scoreX");
const scoreOText = document.getElementById("scoreO");
const scoreDrawText = document.getElementById("scoreDraw");

// 2. O'yin holati
let board = ["", "", "", "", "", "", "", "", ""]; // 9 ta katak
let currentPlayer = "X";
let gameOver = false;
let scores = { X: 0, O: 0, draw: 0 };

// 3. G'olib bo'lish kombinatsiyalari (katak raqamlari)
const winPatterns = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8], // qatorlar
  [0, 3, 6], [1, 4, 7], [2, 5, 8], // ustunlar
  [0, 4, 8], [2, 4, 6]             // diagonallar
];

// 4. Katakni bosganda
function handleCellClick(event) {
  const cell = event.target;
  const index = Number(cell.dataset.index);

  // Katak band bo'lsa yoki o'yin tugagan bo'lsa, hech narsa qilmaymiz
  if (board[index] !== "" || gameOver) return;

  // Yurishni qo'yamiz
  board[index] = currentPlayer;
  cell.textContent = currentPlayer;
  cell.classList.add(currentPlayer.toLowerCase());

  checkResult();
}

// 5. Natijani tekshirish
function checkResult() {
  const winPattern = getWinPattern();

  if (winPattern) {
    // G'olib bor
    gameOver = true;
    statusText.textContent = currentPlayer + " g'alaba qozondi! 🎉";
    scores[currentPlayer]++;
    highlightWin(winPattern);
    updateScores();
    return;
  }

  if (!board.includes("")) {
    // Hamma katak to'lgan, g'olib yo'q
    gameOver = true;
    statusText.textContent = "Durang!";
    scores.draw++;
    updateScores();
    return;
  }

  // O'yin davom etadi: navbat almashadi
  currentPlayer = currentPlayer === "X" ? "O" : "X";
  statusText.textContent = currentPlayer + " yurishi";
}

// 6. G'olib kombinatsiyani topish
function getWinPattern() {
  for (const pattern of winPatterns) {
    const [a, b, c] = pattern;
    if (board[a] !== "" && board[a] === board[b] && board[a] === board[c]) {
      return pattern;
    }
  }
  return null;
}

// 7. G'olib kataklarni bo'yash
function highlightWin(pattern) {
  pattern.forEach(function (i) {
    cells[i].classList.add("win");
  });
}

// 8. Hisobni ekranda yangilash
function updateScores() {
  scoreXText.textContent = scores.X;
  scoreOText.textContent = scores.O;
  scoreDrawText.textContent = scores.draw;
}

// 9. Yangi o'yin boshlash (hisob saqlanadi)
function restartGame() {
  board = ["", "", "", "", "", "", "", "", ""];
  currentPlayer = "X";
  gameOver = false;
  statusText.textContent = "X yurishi";

  cells.forEach(function (cell) {
    cell.textContent = "";
    cell.className = "cell";
  });
}

// 10. Hisobni nolga tushirish
function resetScores() {
  scores = { X: 0, O: 0, draw: 0 };
  updateScores();
  restartGame();
}

// 11. Tugmalarga funksiyalarni bog'laymiz
cells.forEach(function (cell) {
  cell.addEventListener("click", handleCellClick);
});
restartBtn.addEventListener("click", restartGame);
resetScoreBtn.addEventListener("click", resetScores);