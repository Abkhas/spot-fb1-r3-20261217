// Atlas geometry: header, 12-set column, 72 x 36 chart wall and bottom strip.
import { SCALE } from '../../config/scale.js';

export const ATLAS = {
  headH: 86,
  colW: 150,
  wallX: 150,
  wallY: 92,
  wallW: 860,
  wallH: 504,
  cols: SCALE.plateCols,
  rows: SCALE.plateRows,
  cw: 860 / SCALE.plateCols,
  ch: 504 / SCALE.plateRows,
  setRowH: 42,
  setY: 92,
  footY: 600,
};

export const RESET_BUTTON = { x: 936, y: 606, w: 74, h: 26 };

export function cellRect(index) {
  const col = index % ATLAS.cols;
  const row = Math.floor(index / ATLAS.cols);
  return {
    x: ATLAS.wallX + col * ATLAS.cw,
    y: ATLAS.wallY + row * ATLAS.ch,
    w: ATLAS.cw,
    h: ATLAS.ch,
  };
}
