let i = 0;
setInterval(() => {
  if (i < 5) {
    i++;
    console.log("Hello World");
  }
}, 5000);

const box = document.querySelector(".box");

let toggled = false;

setInterval(() => {
  if (toggled) {
    box.style.background = "blue";
    box.style.transform = "rotate(300deg)";
  } else {
    box.style.background = "red";
    box.style.transform = "rotate(0deg)";
  }
  toggled = !toggled;
  console.log("Box changed");
}, 1000);

//2

const target = document.getElementById("target");
const gameArea = document.getElementById("game-area");
const startBtn = document.getElementById("start-btn");
const timeDisplay = document.getElementById("time");
const scoreDisplay = document.getElementById("score");

let score = 0;
let timeLeft = 30;
let spawnInterval;
let countdownInterval;

function startGame() {
  score = 0;
  timeLeft = 30;
  scoreDisplay.textContent = score;
  timeDisplay.textContent = timeLeft;

  startBtn.disabled = true;
  target.style.display = "block";

  spawnInterval = setInterval(spawnTarget, 1000);
  countdownInterval = setInterval(updateTimer, 1000);
}
// rozdil kaka

function updateTimer() {
  timeLeft--;
  timeDisplay.textContent = timeLeft;

  if (timeLeft <= 0) {
    endGame();
  }
}

function endGame() {
  clearInterval(spawnInterval);
  clearInterval(countdownInterval);

  target.style.display = "none";
  startBtn.disabled = false;
  alert(`Гра закінчилась! Твій рахунок: ${score}`);
}

function spawnTarget() {
  const maxX = gameArea.clientWidth - target.clientWidth;
  const maxY = gameArea.clientHeight - target.clientHeight;

  const randomX = Math.floor(Math.random() * maxX);
  const randomY = Math.floor(Math.random() * maxY);

  target.style.left = randomX + "px";
  target.style.top = randomY + "px";
}

target.addEventListener("click", () => {
  score++;
  scoreDisplay.textContent = score;
  spawnTarget();
});

startBtn.addEventListener("click", startGame);



//3

document.querySelector(".time").addEventListener("input", (event) => {
  const timeValue = Number(event.target.value);
  const dk = timeValue * 1000;

  if (timeValue > 0) {
    setInterval(() => {
      console.log(dk);
    }, dk);
  }
});