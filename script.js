// Select elements and initialize variables
const board = document.getElementById('board');
const cells = document.querySelectorAll('.cell');
const resultDisplay = document.getElementById('result');
const restartBtn = document.getElementById('restart-btn');

let gameActive = true;
let boardState = ['', '', '', '', '', '', '', '', ''];

// Define winning combinations
const winningConditions = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8], 
    [0, 3, 6], [1, 4, 7], [2, 5, 8], 
    [0, 4, 8], [2, 4, 6]
];

// Handle player move
function handleCellClick(e) {
    const cellIndex = e.target.getAttribute('data-index');
    if (boardState[cellIndex] !== '' || !gameActive) return;

    updateCell(e.target, 'X');
    boardState[cellIndex] = 'X';

    if (checkWin('X')) {
        endGame('WIN');
        return;
    } else if (isBoardFull()) {
        endGame('DRAW');
        return;
    }

    setTimeout(machineMove, 500); // Delay for machine move
}

// Update cell with symbol and disable it
function updateCell(cell, symbol) {
    cell.textContent = symbol;
    cell.classList.add('disabled');
}

// Random machine move
function machineMove() {
    let availableCells = [];
    boardState.forEach((value, index) => {
        if (value === '') availableCells.push(index);
    });

    const randomIndex = availableCells[Math.floor(Math.random() * availableCells.length)];
    boardState[randomIndex] = 'O';
    updateCell(cells[randomIndex], 'O');

    if (checkWin('O')) {
        endGame('LOST');
        return;
    } else if (isBoardFull()) {
        endGame('DRAW');
        return;
    }
}

// Check if player has won
function checkWin(player) {
    return winningConditions.some(condition => {
        return condition.every(index => boardState[index] === player);
    });
}

// Check for full board
function isBoardFull() {
    return boardState.every(cell => cell !== '');
}

// End game and display result
function endGame(result) {
    gameActive = false;
    resultDisplay.textContent = result === 'WIN' ? 'You Win!' : result === 'LOST' ? 'You Lost!' : 'Draw!';
    cells.forEach(cell => cell.classList.add('disabled'));
    setTimeout(restartGame, 3000); // Automatically restart after 3 seconds
}

// Restart game
function restartGame() {
    boardState = ['', '', '', '', '', '', '', '', ''];
    gameActive = true;
    resultDisplay.textContent = '';
    cells.forEach(cell => {
        cell.textContent = '';
        cell.classList.remove('disabled');
    });
}

// Event listeners for cells and restart button
cells.forEach(cell => cell.addEventListener('click', handleCellClick));
restartBtn.addEventListener('click', restartGame);
