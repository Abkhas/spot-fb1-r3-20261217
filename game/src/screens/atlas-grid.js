// Atlas grid geometry: 72 columns x 36 rows = 2,592 cells, coloured by chart, plus a
// cached offscreen mosaic so drawing all cells each frame costs one blit.
import { PLATE_COUNT, PLATE_COLS, PLATE_ROWS } from '../plates/atlas.js';
import { regionOf } from '../plates/regions.js';

export const ATLAS_GRID = { x: 14, y: 70, w: 993.6, h: 525.6, cols: PLATE_COLS, rows: PLATE_ROWS };

export function atlasCellRect(i) {
  const g = ATLAS_GRID;
  const cw = g.w / g.cols;
  const ch = g.h / g.rows;
  return { x: g.x + (i % g.cols) * cw, y: g.y + Math.floor(i / g.cols) * ch, w: cw, h: ch };
}

export function atlasIndexAt(x, y) {
  const g = ATLAS_GRID;
  if (x < g.x || y < g.y || x >= g.x + g.w || y >= g.y + g.h) return -1;
  const col = Math.floor((x - g.x) / (g.w / g.cols));
  const row = Math.floor((y - g.y) / (g.h / g.rows));
  const i = row * g.cols + col;
  return i >= 0 && i < PLATE_COUNT ? i : -1;
}

let mosaic = null;

export function getAtlasMosaic() {
  if (mosaic) return mosaic;
  const g = ATLAS_GRID;
  const cw = g.w / g.cols;
  const ch = g.h / g.rows;
  mosaic = document.createElement('canvas');
  mosaic.width = Math.round(g.w * 2);
  mosaic.height = Math.round(g.h * 2);
  const c = mosaic.getContext('2d');
  c.scale(mosaic.width / g.w, mosaic.height / g.h);
  c.fillStyle = '#0b2530';
  c.fillRect(0, 0, g.w, g.h);
  for (let i = 0; i < PLATE_COUNT; i += 1) {
    const hsh = (Math.imul(i + 1, 2654435761) >>> 0) / 4294967296;
    c.globalAlpha = 0.42 + 0.5 * hsh;
    c.fillStyle = regionOf(i).color;
    c.fillRect((i % g.cols) * cw + 0.5, Math.floor(i / g.cols) * ch + 0.5, cw - 1, ch - 1);
  }
  c.globalAlpha = 1;
  return mosaic;
}
