// Giant atlas scale counter: plates, differences and named kinds in huge type, read from
// the same SCALE constants the audit proves against the generated atlas.
import { HERO } from '../config/layout.js';
import { SCALE } from '../config/scale.js';
import { C } from '../config/palette.js';
import { comma } from '../util/format.js';
import { rr, tx } from './draw.js';

export function drawScaleCounter(ctx) {
  const { x, y, w, h } = HERO;
  rr(ctx, x, y, w, h, 8, '#0e2732', C.gold, 2);
  tx(ctx, 'ATLAS SCALE · AUDITED', x + 8, y + 11, 9.5, C.gold, 'left', 800);
  const rows = [
    [SCALE.plates, 'PLATES', C.cream],
    [SCALE.differences, 'DIFFERENCES', C.goldHi],
    [SCALE.kinds, 'NAMED KINDS', C.cream],
  ];
  rows.forEach(([n, label, col], i) => {
    const ry = y + 31 + i * 28;
    tx(ctx, comma(n), x + 8, ry, 27, col, 'left', 800);
    tx(ctx, label, x + 118, ry + 1, 12, C.gold, 'left', 800);
  });
}
