# Tic-Tac-Toe

A responsive, two-player Tic-Tac-Toe game that runs in a modern browser. No build step or dependencies required.

## Play

Open `index.html` in a browser, or serve this folder locally (for example, `npx serve .`). Players take turns choosing a square. The game detects wins and draws, highlights winning cells, and keeps a session score until reset.

## Development

Requires Node.js 20 or newer for the built-in test runner.

```sh
npm test
```

## Features

- Responsive layout for desktop and mobile
- Keyboard-operable board with accessible labels and live status announcements
- Win, draw, invalid-move, and finished-game handling
- New-round and score-reset controls
- No external runtime libraries
