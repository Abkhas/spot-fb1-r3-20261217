// Codex grid geometry: 5 columns x 32 rows = 160 cells, one per named kind, in catalog
// order so each category fills four clean rows.
import { KIND_IDS } from '../kinds/catalog.js';

export const CODEX_GRID = { x: 14, y: 68, w: 996, h: 532, cols: 5, rows: 32 };

export function codexCellRect(i) {
  const g = CODEX_GRID;
  const cw = g.w / g.cols;
  const ch = g.h / g.rows;
  return { x: g.x + (i % g.cols) * cw, y: g.y + Math.floor(i / g.cols) * ch, w: cw, h: ch };
}

export function codexIndexAt(x, y) {
  const g = CODEX_GRID;
  if (x < g.x || y < g.y || x >= g.x + g.w || y >= g.y + g.h) return -1;
  const col = Math.floor((x - g.x) / (g.w / g.cols));
  const row = Math.floor((y - g.y) / (g.h / g.rows));
  const i = row * g.cols + col;
  return i >= 0 && i < KIND_IDS.length ? i : -1;
}
