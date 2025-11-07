const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");
const scoreText = document.getElementById("score");

const box = 16;
const tileCount = 20;

canvas.width = box * tileCount;
canvas.height = box * tileCount;

let snake = [{ x: 10, y: 10 }];
let food = randomFood();
let direction = "RIGHT";
let score = 0;
let gameOver = false;

document.addEventListener("keydown", keyPress);
document.getElementById("up").addEventListener("click", () => changeDir("UP"));
document
  .getElementById("down")
  .addEventListener("click", () => changeDir("DOWN"));
document
  .getElementById("left")
  .addEventListener("click", () => changeDir("LEFT"));
document
  .getElementById("right")
  .addEventListener("click", () => changeDir("RIGHT"));
document.getElementById("reset").addEventListener("click", resetGame);

function keyPress(e) {
  const key = e.keyCode;
  if (key === 37 && direction !== "RIGHT") direction = "LEFT";
  else if (key === 38 && direction !== "DOWN") direction = "UP";
  else if (key === 39 && direction !== "LEFT") direction = "RIGHT";
  else if (key === 40 && direction !== "UP") direction = "DOWN";
}

function changeDir(dir) {
  if (dir === "LEFT" && direction !== "RIGHT") direction = "LEFT";
  if (dir === "RIGHT" && direction !== "LEFT") direction = "RIGHT";
  if (dir === "UP" && direction !== "DOWN") direction = "UP";
  if (dir === "DOWN" && direction !== "UP") direction = "DOWN";
}

function randomFood() {
  return {
    x: Math.floor(Math.random() * tileCount),
    y: Math.floor(Math.random() * tileCount),
  };
}

function resetGame() {
  snake = [{ x: 10, y: 10 }];
  direction = "RIGHT";
  food = randomFood();
  score = 0;
  gameOver = false;
  scoreText.textContent = "Score: " + score;
}

function gameLoop() {
  setTimeout(() => {
    if (!gameOver) {
      update();
      draw();
    } else {
      drawGameOver();
    }
    gameLoop();
  }, 1000/10);
}

function update() {
  let head = { ...snake[0] };

  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;
  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;

  // check collision
  if (
    head.x < 0 ||
    head.y < 0 ||
    head.x >= tileCount ||
    head.y >= tileCount ||
    snake.some((s) => s.x === head.x && s.y === head.y)
  ) {
    gameOver = true;
    return;
  }

  snake.unshift(head);

  // check food
  if (head.x === food.x && head.y === food.y) {
    food = randomFood();
    score++;
    scoreText.textContent = "Score: " + score;
  } else {
    snake.pop();
  }
}

function draw() {
  ctx.fillStyle = "#004d00";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // draw food (dot)
  ctx.fillStyle = "#ffff00";
  ctx.beginPath();
  ctx.arc(
    food.x * box + box / 2,
    food.y * box + box / 2,
    box / 3,
    0,
    Math.PI * 2
  );
  ctx.fill();

  // draw snake
  ctx.fillStyle = "#00ff6a";
  snake.forEach((part) => {
    ctx.fillRect(part.x * box, part.y * box, box - 2, box - 2);
  });
}

function drawGameOver() {
  // dim background
  ctx.fillStyle = "rgba(0, 0, 0, 0.5)";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Game Over text
  ctx.fillStyle = "#ff0044";
  ctx.font = "bold 28px Arial";
  ctx.textAlign = "center";
  ctx.fillText("GAME OVER", canvas.width / 2, canvas.height / 2 - 10);

  ctx.fillStyle = "white";
  ctx.font = "16px Arial";
  ctx.fillText("Score: " + score, canvas.width / 2, canvas.height / 2 + 20);
  ctx.fillText(
    "Press Reset to Play Again",
    canvas.width / 2,
    canvas.height / 2 + 50
  );
}

gameLoop();
