// Initialisation du canvas et du contexte
const canvas = document.getElementById('snakeCanvas');
const ctx = canvas.getContext('2d');
const button_start = document.getElementById('start_me');
const message_finale = document.getElementById('Finale');
//const gameinfo = document.querySelectorAll('.content-so');
const restartbutton = document.getElementById('restartButton');

const audio = document.getElementById('sound1');
const alain = document.getElementById('sound2');

// Paramètres du jeu
const gridSize = 20; // Taille d'une case du serpent
const canvasSize = 400; // Taille du canevas
canvas.width = canvasSize;
canvas.height = canvasSize;

let snake, food, direction, score, gameInterval;

// Initialisation des styles d'affichage
canvas.style.display = 'none';
message_finale.style.display = 'none';
restartbutton.style.display = 'none';




// Fonction pour initialiser le jeu
function initGame() {
    snake = [{ x: 8 * gridSize, y: 8 * gridSize }]; // Position initiale du serpent
    food = generateFood(); // Génération de la nourriture
    direction = 'RIGHT'; // Direction initiale
    score = 0; // Score initial
    //document.getElementById('score').textContent = score;
    document.getElementById('content-score').textContent = score;
}

// Fonction pour dessiner le serpent
function drawSnake() {
    snake.forEach((segment, index) => {
        ctx.fillStyle = index === 0 ? '#6e3434' : '#cda132'; // Tête et corps
        ctx.fillRect(segment.x, segment.y, gridSize, gridSize);
    });
}

// Fonction pour dessiner la nourriture
function drawFood() {
    ctx.fillStyle = '#32cdc8';
    ctx.fillRect(food.x, food.y, gridSize, gridSize);
}

// Fonction pour gérer les directions
function changeDirection(event) {
    if (event.key === 'ArrowUp' && direction !== 'DOWN') direction = 'UP';
    if (event.key === 'ArrowDown' && direction !== 'UP') direction = 'DOWN';
    if (event.key === 'ArrowLeft' && direction !== 'RIGHT') direction = 'LEFT';
    if (event.key === 'ArrowRight' && direction !== 'LEFT') direction = 'RIGHT';
}

// Fonction pour déplacer le serpent
function moveSnake() {
    const head = { ...snake[0] }; // Copie de la tête du serpent

    // Mise à jour de la position de la tête
    if (direction === 'UP') head.y -= gridSize;
    if (direction === 'DOWN') head.y += gridSize;
    if (direction === 'LEFT') head.x -= gridSize;
    if (direction === 'RIGHT') head.x += gridSize;

    snake.unshift(head); // Ajout d'une nouvelle tête

    // Vérification si le serpent mange la nourriture
    if (head.x === food.x && head.y === food.y) {
        score++;
        //document.getElementById('score').textContent = score;
        document.getElementById('content-score').textContent = score;
        food = generateFood();
    } else {
        snake.pop(); // Suppression de la queue si pas de nourriture mangée
    }
}

// Fonction pour générer la nourriture à une position aléatoire
function generateFood() {
    const x = Math.floor(Math.random() * (canvasSize / gridSize)) * gridSize;
    const y = Math.floor(Math.random() * (canvasSize / gridSize)) * gridSize;
    return { x, y };
}

// Fonction pour vérifier les collisions
function checkCollisions() {
    const head = snake[0];
    // Collision avec les murs
    if (head.x < 0 || head.x >= canvasSize || head.y < 0 || head.y >= canvasSize) {
        return true;
    }
    // Collision avec le corps
    for (let i = 1; i < snake.length; i++) {
        if (head.x === snake[i].x && head.y === snake[i].y) {
            return true;
        }
    }
    return false;
}

// Fonction principale de la boucle du jeu
function gameLoop() {
    ctx.clearRect(0, 0, canvas.width, canvas.height); // Nettoyage du canevas
    moveSnake();
    drawSnake();
    drawFood();

    if (checkCollisions()) {
        endGame();
    }
}

// Fonction pour démarrer le jeu
function startGame() {
    alain.play();
    clearInterval(gameInterval); // Arrêt de tout intervalle actif
    gameInterval = setInterval(gameLoop, 150); // Démarrer la boucle principale
}

// Fonction pour terminer le jeu




function endGame() {
    alain.pause();
    alain.currentTime = 0;

    clearInterval(gameInterval); // Arrêt de la boucle principale
    canvas.style.display = 'none';
    message_finale.style.display = 'block';
    message_finale.textContent = 'Game Over';
    restartbutton.style.display = 'block';



    audio.play();
    //document.getElementById('Scores').style.display = 'none';
}

// Fonction pour redémarrer le jeu
function restartGame() {
    clearInterval(gameInterval); // Arrêt de tout intervalle actif
    initGame(); // Réinitialisation des variables du jeu
    audio.pause();
    audio.currentTime = 0;
    canvas.style.display = 'block';
    message_finale.style.display = 'none';
    restartbutton.style.display = 'none';

    startGame(); // Démarrage du jeu
}

// Animation de démarrage avec un compte à rebours
function animation_start(callback) {
    const countdown = document.getElementById('count-down');
    let messages = ['3', '2', '1', 'GO'];
    let index = 0;

    countdown.style.display = 'block';
    function showMessage() {
        if (index < messages.length) {
            countdown.textContent = messages[index];
            index++;
            setTimeout(showMessage, 1000);
        } else {
            countdown.textContent = '';
            countdown.style.display = 'none';
            if (callback) callback();
        }
    }
    showMessage();
}

// Événements des boutons
button_start.addEventListener('click', () => {
    button_start.style.display = 'none';
    animation_start(() => {
        canvas.style.display = 'block';
        startGame();

    });
});
restartbutton.addEventListener('click', restartGame);

// Écouteur de touches pour changer la direction
window.addEventListener('keydown', changeDirection);

// Initialisation du jeu au chargement
initGame();


