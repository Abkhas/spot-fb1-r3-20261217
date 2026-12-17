// Maps a canvas point to an atlas plate index, or -1 outside the chart wall.
import { ATLAS } from './layout.js';

export function atlasIndexAt(x, y) {
  if (x < ATLAS.wallX || x >= ATLAS.wallX + ATLAS.wallW) return -1;
  if (y < ATLAS.wallY || y >= ATLAS.wallY + ATLAS.wallH) return -1;
  const col = Math.floor((x - ATLAS.wallX) / ATLAS.cw);
  const row = Math.floor((y - ATLAS.wallY) / ATLAS.ch);
  return row * ATLAS.cols + col;
}
