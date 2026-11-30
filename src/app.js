import { createGame, playMove } from './game.js';

const boardElement = document.querySelector('.board');
const cells = [...document.querySelectorAll('[data-cell]')];
const statusElement = document.querySelector('#game-status');
const detailElement = document.querySelector('#turn-detail');
const roundElement = document.querySelector('#round-number');
const scores = { X: 0, O: 0, draw: 0 };
let game = createGame();
let round = 1;
let scoredRound = false;
let winningCells = [];

function findWinningCells() {
  if (!game.winner) return [];
  const lines = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8],
    [0, 3, 6], [1, 4, 7], [2, 5, 8],
    [0, 4, 8], [2, 4, 6],
  ];
  return lines.find((line) => line.every((index) => game.board[index] === game.winner)) ?? [];
}

function render() {
  cells.forEach((cell, index) => {
    const mark = game.board[index];
    cell.textContent = mark ?? '';
    cell.disabled = mark !== null || game.status !== 'playing';
    cell.classList.toggle('mark-x', mark === 'X');
    cell.classList.toggle('mark-o', mark === 'O');
    cell.classList.toggle('winning', winningCells.includes(index));
    const row = Math.floor(index / 3) + 1;
    const column = (index % 3) + 1;
    cell.setAttribute('aria-label', `Row ${row}, column ${column}, ${mark ? `marked ${mark}` : 'empty'}`);
  });

  if (game.status === 'won') {
    statusElement.textContent = `${game.winner} wins!`;
    detailElement.textContent = 'Nicely played. Ready for a rematch?';
    if (!scoredRound) {
      scores[game.winner] += 1;
      scoredRound = true;
    }
  } else if (game.status === 'draw') {
    statusElement.textContent = "It's a draw.";
    detailElement.textContent = 'A perfect match. Go again?';
    if (!scoredRound) {
      scores.draw += 1;
      scoredRound = true;
    }
  } else {
    statusElement.textContent = `${game.currentPlayer}'s turn`;
    detailElement.textContent = `Make your move, Player ${game.currentPlayer}.`;
  }

  document.querySelector('#score-x').textContent = scores.X;
  document.querySelector('#score-o').textContent = scores.O;
  document.querySelector('#score-draw').textContent = scores.draw;
  roundElement.textContent = String(round).padStart(2, '0');
  boardElement.setAttribute('aria-label', `Game board. ${statusElement.textContent}`);
}

cells.forEach((cell) => {
  cell.addEventListener('click', () => {
    game = playMove(game, Number(cell.dataset.cell));
    winningCells = findWinningCells();
    render();
  });
});

document.querySelector('#restart-button').addEventListener('click', () => {
  game = createGame();
  winningCells = [];
  scoredRound = false;
  round += 1;
  render();
  cells[0].focus();
});

document.querySelector('#reset-score-button').addEventListener('click', () => {
  scores.X = 0;
  scores.O = 0;
  scores.draw = 0;
  render();
});

render();
