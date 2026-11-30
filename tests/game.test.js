import test from 'node:test';
import assert from 'node:assert/strict';
import { createGame, playMove } from '../src/game.js';

test('starts with nine empty cells and X to move', () => {
  const game = createGame();
  assert.deepEqual(game.board, Array(9).fill(null));
  assert.equal(game.currentPlayer, 'X');
  assert.equal(game.status, 'playing');
  assert.equal(game.winner, null);
});

test('alternates turns and places marks on new immutable states', () => {
  const start = createGame();
  const afterX = playMove(start, 0);
  const afterO = playMove(afterX, 4);
  assert.equal(afterX.board[0], 'X');
  assert.equal(afterX.currentPlayer, 'O');
  assert.equal(afterO.board[4], 'O');
  assert.equal(afterO.currentPlayer, 'X');
  assert.equal(start.board[0], null);
});

test('rejects occupied and out-of-range cells without changing the state', () => {
  const game = playMove(createGame(), 0);
  assert.throws(() => playMove(game, 0), /occupied/i);
  assert.throws(() => playMove(game, 9), /between 0 and 8/i);
  assert.deepEqual(game.board, ['X', ...Array(8).fill(null)]);
});

test('detects a win and prevents additional moves', () => {
  let game = createGame();
  for (const cell of [0, 3, 1, 4, 2]) game = playMove(game, cell);
  assert.equal(game.status, 'won');
  assert.equal(game.winner, 'X');
  assert.throws(() => playMove(game, 5), /finished/i);
});

test('detects a draw when the board fills without a winner', () => {
  let game = createGame();
  for (const cell of [0, 1, 2, 4, 3, 5, 7, 6, 8]) game = playMove(game, cell);
  assert.equal(game.status, 'draw');
  assert.equal(game.winner, null);
});
