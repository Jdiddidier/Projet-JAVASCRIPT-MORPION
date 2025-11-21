
// VARIABLES GLOBALES
let board = ['', '', '', '', '', '', '', '', ''];
let currentPlayer = 'X';
let gameMode = '';
let gameActive = true;

const winningCombinations = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8], // Lignes
    [0, 3, 6], [1, 4, 7], [2, 5, 8], // Colonnes
    [0, 4, 8], [2, 4, 6]             // Diagonales
];
const { modeSelection, gameArea, grid, currentPlayerDisplay, gameModeDisplay, messageElement } = {
    modeSelection: document.getElementById('mode-selection'),
    gameArea: document.getElementById('game-area'),
    grid: document.getElementById('grid'),
    currentPlayerDisplay: document.getElementById('current-player'),
    gameModeDisplay: document.getElementById('game-mode'),
    messageElement: document.getElementById('message')
};
const cells = document.querySelectorAll('.cell');
// FONCTION: Démarre le jeu
function startGame(mode) {
    gameMode = mode;
    modeSelection.style.display = 'none';
    gameArea.style.display = 'block';
    gameModeDisplay.textContent = mode === 'pvp' ? 'Mode : Joueur VS Joueur' : 'Mode : Joueur VS Ordinateur';
    resetGame();
    cells.forEach(cell => cell.addEventListener('click', handleCellClick));
}
// FONCTION: Réinitialise le jeu
function resetGame() {
    board = ['', '', '', '', '', '', '', '', ''];
    currentPlayer = 'X';
    gameActive = true;
    cells.forEach(cell => {
        cell.textContent = '';
        cell.className = 'cell';
    });
    updatePlayerDisplay();
    messageElement.textContent = '';
}
// FONCTION: Gère le clic sur une case
function handleCellClick(event) {
    const cellIndex = parseInt(event.target.getAttribute('data-index'));
    if (board[cellIndex] !== '' || !gameActive) return;

    makeMove(cellIndex, currentPlayer);
    checkResult();

    if (gameActive && gameMode === 'pvc' && currentPlayer === 'O') {
        setTimeout(computerMove, 500);
    }
}

// FONCTION: Effectue un coup
function makeMove(index, player) {
    board[index] = player;
    const cell = cells[index];
    cell.textContent = player;
    cell.classList.add(player.toLowerCase(), 'disabled');
    currentPlayer = player === 'X' ? 'O' : 'X';
    updatePlayerDisplay();
}

// FONCTION: Met à jour l'affichage du joueur
function updatePlayerDisplay() {
    if (gameMode === 'pvp') {
        currentPlayerDisplay.textContent = currentPlayer === 'X' ? 'Joueur 1 (X)' : 'Joueur 2 (O)';
    } else {
        currentPlayerDisplay.textContent = currentPlayer === 'X' ? 'Ton tour (X)' : 'Tour de l\'ordinateur (O)';
    }
}
// FONCTION: Vérifie le résultat
function checkResult() {
    let winner = null;
    let winningCombo = [];
    for (const combo of winningCombinations) {
        const [a, b, c] = [board[combo[0]], board[combo[1]], board[combo[2]]];
        if (a && a === b && b === c) {
            winner = a;
            winningCombo = combo;
            break;
        }
    }
    if (winner) {
        winningCombo.forEach(i => cells[i].classList.add('winning'));
        displayMessage(winner, true);
        gameActive = false;
        return;
    }
    if (board.every(cell => cell !== '')) {
        displayMessage(null, false);
        gameActive = false;
    }
}
// FONCTION: Affiche le message
function displayMessage(winner, isWin) {
    if (isWin) {
        messageElement.textContent = gameMode === 'pvp'
            ? `🎉 Joueur ${winner === 'X' ? 1 : 2} (${winner}) a gagné !`
            : `${winner === 'X' ? '🎉 Tu as gagné !' : '😢 L\'ordinateur a gagné !'}`;
        messageElement.className = 'message win';
    } else {
        messageElement.textContent = '🤝 Match nul !';
        messageElement.className = 'message draw';
    }
}
// FONCTION: Coup de l'ordinateur
function computerMove() {
    if (!gameActive) return;
    const availableCells = board.map((cell, i) => cell === '' ? i : null).filter(i => i !== null);
    if (availableCells.length === 0) return;

    makeMove(availableCells[Math.floor(Math.random() * availableCells.length)], 'O');
    checkResult();
}

// FONCTION: Retour au menu
function backToMenu() {
    gameArea.style.display = 'none';
    modeSelection.style.display = 'block';
    resetGame();
}