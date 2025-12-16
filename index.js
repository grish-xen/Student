let ship;
let asteroids = [];
let score = 0;
let asteroidInterval;
let scoreInterval;
let gameLoopId;
let gameActive = false;
let gameInterval = false;
let difficulty = 800;
const gameArea = document.getElementById('gameArea');
const keys = { left: false, right: false };

function startGame() {
    if (gameActive) endGame();

    gameArea.innerHTML = '';
    asteroids = [];
    score = 0;
    updateScore();
    gameActive = true;

    ship = document.createElement('div');
    ship.classList.add('ship');
    ship.style.left = '50%';
    ship.style.bottom = '20px';
    gameArea.appendChild(ship);

    asteroidInterval = setInterval(createAsteroid, difficulty);
    scoreInterval = setInterval(() => {
        score++;
        updateScore();
    }, 1000);

    requestAnimationFrame(gameLoop);
}

document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft' || e.key === 'a') keys.left = true;
    if (e.key === 'ArrowRight' || e.key === 'd') keys.right = true;
});

document.addEventListener('keyup', (e) => {
    if (e.key === 'ArrowLeft' || e.key === 'a') keys.left = false;
    if (e.key === 'ArrowRight' || e.key === 'd') keys.right = false;
});

function moveShip() {
    if (!ship || !gameActive) return;
    let x = parseInt(ship.style.left) || (gameArea.clientWidth / 2 - 30);
    if (keys.left) x -= 8;
    if (keys.right) x += 8;
    x = Math.max(0, Math.min(gameArea.clientWidth - ship.clientWidth, x));
    ship.style.left = x + 'px';
}

function createAsteroid() {
    if (!gameActive) return;
    const a = document.createElement('div');
    a.classList.add('asteroid');
    const maxLeft = gameArea.clientWidth - 40;
    a.style.left = getRandomInt(0, maxLeft) + 'px';
    a.style.top = '0px';
    a.dataset.speed = getRandomInt(3, 8);
    gameArea.appendChild(a);
    asteroids.push(a);
}

function getRandomInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

function moveAsteroids() {
    if (!gameActive) return;

    asteroids.forEach((ast, index) => {
        const speed = parseInt(ast.dataset.speed);
        const top = parseInt(ast.style.top) || 0;
        ast.style.top = (top + speed) + 'px';

        if (top > gameArea.clientHeight) {
            ast.remove();
            asteroids.splice(index, 1);
        }

        if (checkCollision(ship, ast)) {
            endGame();
        }
    });
}

function checkCollision(el1, el2) {
    if (!el1 || !el2 || !gameActive) return false;
    const r1 = el1.getBoundingClientRect();
    const r2 = el2.getBoundingClientRect();
    return !(r1.right < r2.left || r1.left > r2.right || r1.bottom < r2.top || r1.top > r2.bottom);
}

function endGame() {
    if (!gameActive) return;
    gameActive = false;
    clearInterval(asteroidInterval);
    clearInterval(scoreInterval);
    // gameInterval = false;
    cancelAnimationFrame(gameLoopId);

    asteroids.forEach(ast => ast.remove());
    asteroids = [];

    alert('💥 Game Over! Ваш счет: ' + score);
}

function updateScore() {
    const scoreElement = document.getElementById('score');
    if (scoreElement) scoreElement.textContent = score;
}

function gameLoop() {
    if (!gameActive) return;
    moveShip();
    moveAsteroids();
    gameLoopId = requestAnimationFrame(gameLoop);
}

document.getElementById('difficultyBtn').addEventListener('click', () => {
    difficulty = difficulty === 800 ? 400 : 800;
    clearInterval(asteroidInterval);
    asteroidInterval = setInterval(createAsteroid, difficulty);
    alert('Сложность изменена! Интервал астероидов: ' + difficulty + 'мс');
});

window.onload = function () {
    document.getElementById('startBtn').addEventListener('click', startGame);
    document.getElementById('restartBtn').addEventListener('click', startGame);
};