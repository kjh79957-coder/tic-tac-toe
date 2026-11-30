const WINNING_LINES = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8],
  [0, 3, 6], [1, 4, 7], [2, 5, 8],
  [0, 4, 8], [2, 4, 6],
];

export function createGame() {
  return {
    board: Array(9).fill(null),
    currentPlayer: 'X',
    status: 'playing',
    winner: null,
  };
}

export function playMove(game, index) {
  if (game.status !== 'playing') {
    throw new Error('The game is already finished.');
  }
  if (!Number.isInteger(index) || index < 0 || index > 8) {
    throw new RangeError('Cell index must be between 0 and 8.');
  }
  if (game.board[index] !== null) {
    throw new Error('That cell is already occupied.');
  }

  const board = [...game.board];
  board[index] = game.currentPlayer;
  const winner = WINNING_LINES.some((line) => line.every((cell) => board[cell] === game.currentPlayer))
    ? game.currentPlayer
    : null;
  const isDraw = winner === null && board.every((cell) => cell !== null);

  return {
    board,
    currentPlayer: winner || isDraw ? null : game.currentPlayer === 'X' ? 'O' : 'X',
    status: winner ? 'won' : isDraw ? 'draw' : 'playing',
    winner,
  };
}
