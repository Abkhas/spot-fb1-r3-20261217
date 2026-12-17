// Maps a canvas point to a codex card index, or -1 outside the grid.
import { CODEX, cardRect } from './layout.js';

export function codexIndexAt(x, y) {
  const col = Math.floor((x - CODEX.x) / (CODEX.cw + CODEX.gap));
  const row = Math.floor((y - CODEX.y) / (CODEX.ch + CODEX.gap));
  if (col < 0 || col >= CODEX.cols || row < 0 || row >= CODEX.rows) return -1;
  const r = cardRect(row * CODEX.cols + col);
  if (x < r.x || x > r.x + r.w || y < r.y || y > r.y + r.h) return -1;
  return row * CODEX.cols + col;
}
