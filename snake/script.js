// ===== Sozlamalar =====
const GRID = 20;          // 20 x 20 maydon
const CELL = 25;          // bitta katak o'lchami (px) -> 20 * 25 = 500
const START_SPEED = 140;  // ms (kichik = tezroq)
const MIN_SPEED = 70;

const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const scoreEl = document.getElementById("score");
const bestEl = document.getElementById("best");
const overlay = document.getElementById("overlay");
const overlayText = document.getElementById("overlay-text");

// ===== Holat =====
let snake, dir, nextDir, food, score, speed, timer, state;
// state: "idle" | "running" | "paused" | "over"

let best = 0;
try { best = Number(localStorage.getItem("snake-best")) || 0; } catch (e) {}
bestEl.textContent = best;

function reset() {
  snake = [
    { x: 10, y: 10 },
    { x: 9, y: 10 },
    { x: 8, y: 10 },
  ];
  dir = { x: 1, y: 0 };
  nextDir = dir;
  score = 0;
  speed = START_SPEED;
  scoreEl.textContent = score;
  placeFood();
  draw();
}

function placeFood() {
  // Ilon ustiga tushmaydigan bo'sh katakni topamiz
  const free = [];
  for (let x = 0; x < GRID; x++) {
    for (let y = 0; y < GRID; y++) {
      if (!snake.some(s => s.x === x && s.y === y)) free.push({ x, y });
    }
  }
  food = free[Math.floor(Math.random() * free.length)];
}

// ===== O'yin sikli =====
function start() {
  reset();
  state = "running";
  overlay.classList.add("hidden");
  schedule();
}

function schedule() {
  clearTimeout(timer);
  timer = setTimeout(tick, speed);
}

function tick() {
  if (state !== "running") return;

  dir = nextDir;
  const head = { x: snake[0].x + dir.x, y: snake[0].y + dir.y };

  // Devor bilan to'qnashuv
  const hitWall = head.x < 0 || head.x >= GRID || head.y < 0 || head.y >= GRID;
  // O'z tanasi bilan to'qnashuv (dum uchi bu qadamda siljiydi, shuning uchun uni hisobga olmaymiz)
  const willGrow = head.x === food.x && head.y === food.y;
  const body = willGrow ? snake : snake.slice(0, -1);
  const hitSelf = body.some(s => s.x === head.x && s.y === head.y);

  if (hitWall || hitSelf) return gameOver();

  snake.unshift(head);

  if (willGrow) {
    score++;
    scoreEl.textContent = score;
    speed = Math.max(MIN_SPEED, START_SPEED - score * 3);
    if (snake.length === GRID * GRID) return gameOver(true);
    placeFood();
  } else {
    snake.pop();
  }

  draw();
  schedule();
}

function gameOver(won = false) {
  state = "over";
  clearTimeout(timer);
  if (score > best) {
    best = score;
    bestEl.textContent = best;
    try { localStorage.setItem("snake-best", best); } catch (e) {}
  }
  overlayText.textContent = (won ? "Yutdingiz! " : "O'yin tugadi. ") +
    `Ball: ${score}. Qayta boshlash uchun Space bosing`;
  overlay.classList.remove("hidden");
}

function togglePause() {
  if (state === "running") {
    state = "paused";
    clearTimeout(timer);
    overlayText.textContent = "Pauza. Davom etish uchun Space bosing";
    overlay.classList.remove("hidden");
  } else if (state === "paused") {
    state = "running";
    overlay.classList.add("hidden");
    schedule();
  }
}

// ===== Chizish =====
function draw() {
  // Shaxmat ko'rinishidagi maydon
  for (let x = 0; x < GRID; x++) {
    for (let y = 0; y < GRID; y++) {
      ctx.fillStyle = (x + y) % 2 === 0 ? "#223a31" : "#1f352c";
      ctx.fillRect(x * CELL, y * CELL, CELL, CELL);
    }
  }

  // Ovqat
  ctx.fillStyle = "#ff6b57";
  ctx.beginPath();
  ctx.arc(food.x * CELL + CELL / 2, food.y * CELL + CELL / 2, CELL * 0.36, 0, Math.PI * 2);
  ctx.fill();

  // Ilon
  snake.forEach((s, i) => {
    ctx.fillStyle = i === 0 ? "#d7ff9e" : "#9be564";
    ctx.fillRect(s.x * CELL + 1, s.y * CELL + 1, CELL - 2, CELL - 2);
  });
}

// ===== Boshqaruv =====
const DIRS = {
  up: { x: 0, y: -1 },
  down: { x: 0, y: 1 },
  left: { x: -1, y: 0 },
  right: { x: 1, y: 0 },
};

function turn(name) {
  const d = DIRS[name];
  // Teskari yo'nalishga burilishga ruxsat yo'q
  if (d.x === -dir.x && d.y === -dir.y) return;
  nextDir = d;
}

const KEYS = {
  ArrowUp: "up", KeyW: "up",
  ArrowDown: "down", KeyS: "down",
  ArrowLeft: "left", KeyA: "left",
  ArrowRight: "right", KeyD: "right",
};

document.addEventListener("keydown", (e) => {
  if (e.code === "Space") {
    e.preventDefault();
    if (state === "idle" || state === "over") start();
    else togglePause();
    return;
  }
  const name = KEYS[e.code];
  if (name) {
    e.preventDefault();
    if (state === "running") turn(name);
  }
});

// Telefon uchun tugmalar
document.querySelectorAll(".pad button").forEach((btn) => {
  btn.addEventListener("click", () => {
    if (state === "idle" || state === "over") start();
    else if (state === "running") turn(btn.dataset.dir);
  });
});

// ===== Boshlash =====
state = "idle";
reset();