const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");

const bouton = document.getElementById("btn");
const overlay = document.getElementById("overlay");
const titre = document.getElementById("title");
const texte = document.getElementById("text");

const scoreElement = document.getElementById("score");
const bestElement = document.getElementById("best");
const fruitElement = document.getElementById("fruit");

const tailleCase = 20;
const nombreCases = canvas.width / tailleCase;

let snake;
let food;
let direction;
let nextDirection;
let score;
let timer;
let gameRunning = false;
let fruits = 0;

let best = Number(localStorage.getItem("snakeBest")) || 0;
bestElement.textContent = best;

function drawCell(x, y, color) {
  ctx.fillStyle = color;
  ctx.fillRect(
    x * tailleCase + 1,
    y * tailleCase + 1,
    tailleCase - 2,
    tailleCase - 2,
  );
}

function draw() {
  ctx.fillStyle = "#0a0a0b";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  for (const segment of snake) {
    drawCell(segment.x, segment.y, "#22c55e");
  }

  drawCell(food.x, food.y, "#e5173f");
}

function createFood() {
  let position;

  do {
    position = {
      x: Math.floor(Math.random() * nombreCases),
      y: Math.floor(Math.random() * nombreCases),
    };
  } while (
    snake.some(
      (segment) => segment.x === position.x && segment.y === position.y,
    )
  );

  return position;
}

function startGame() {
  clearInterval(timer);

  snake = [
    { x: 10, y: 10 },
    { x: 9, y: 10 },
    { x: 8, y: 10 },
  ];

  direction = { x: 1, y: 0 };
  nextDirection = { x: 1, y: 0 };

  score = 0;
  fruits = 0;

  scoreElement.textContent = score;
  fruitElement.textContent = "🍎 0/10";

  food = createFood();

  gameRunning = true;
  overlay.hidden = true;

  draw();
  timer = setInterval(update, 130);
}

function update() {
  direction = nextDirection;

  const head = {
    x: snake[0].x + direction.x,
    y: snake[0].y + direction.y,
  };

  const eating = head.x === food.x && head.y === food.y;

  const bodyToCheck = eating ? snake : snake.slice(0, -1);

  const wallCollision =
    head.x < 0 || head.x >= nombreCases || head.y < 0 || head.y >= nombreCases;

  const bodyCollision = bodyToCheck.some(
    (segment) => segment.x === head.x && segment.y === head.y,
  );

  if (wallCollision || bodyCollision) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    fruits++;

    scoreElement.textContent = score;
    fruitElement.textContent = `🍎 ${fruits}/10`;

    if (score > best) {
      best = score;
      bestElement.textContent = best;
      localStorage.setItem("snakeBest", best);
    }

    if (fruits === 10) {
      endGame(true);
      return;
    }

    food = createFood();
  } else {
    snake.pop();
  }

  draw();
}

function endGame(won = false) {
  clearInterval(timer);
  gameRunning = false;

  titre.textContent = won ? "You Win!" : "Game Over";
  texte.textContent = won
    ? "Congratulations! You ate 10 fruits."
    : "Try again! Avoid the walls and your tail.";

  bouton.textContent = "Restart";
  overlay.hidden = false;
}

document.addEventListener("keydown", function (event) {
  const keys = [
    "ArrowUp",
    "ArrowDown",
    "ArrowLeft",
    "ArrowRight",
    "w",
    "a",
    "s",
    "d",
    "W",
    "A",
    "S",
    "D",
  ];

  if (keys.includes(event.key)) {
    event.preventDefault();
  }

  if (!gameRunning) return;

  if (
    (event.key === "ArrowUp" || event.key === "w" || event.key === "W") &&
    direction.y !== 1
  ) {
    nextDirection = { x: 0, y: -1 };
  } else if (
    (event.key === "ArrowDown" || event.key === "s" || event.key === "S") &&
    direction.y !== -1
  ) {
    nextDirection = { x: 0, y: 1 };
  } else if (
    (event.key === "ArrowLeft" || event.key === "a" || event.key === "A") &&
    direction.x !== 1
  ) {
    nextDirection = { x: -1, y: 0 };
  } else if (
    (event.key === "ArrowRight" || event.key === "d" || event.key === "D") &&
    direction.x !== -1
  ) {
    nextDirection = { x: 1, y: 0 };
  }
});

bouton.addEventListener("click", startGame);

// Dessiner le terrain avant le démarrage
snake = [
  { x: 10, y: 10 },
  { x: 9, y: 10 },
  { x: 8, y: 10 },
];

food = { x: 14, y: 10 };
draw();
