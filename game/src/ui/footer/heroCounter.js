// Row 2 centre: the hero counter — a giant differences-left numeral, the DIFFERENCES
// LEFT caption and the "N of 14 found · 1 erased" detail line.
import { C } from '../../config/palette.js';
import { MONO } from '../../config/fonts.js';
import { tx } from '../draw.js';

export function drawHeroCounter(ctx, s) {
  const pulse = s.lastEvent && s.lastEvent.type === 'find' ? 1 : 0;
  tx(ctx, String(s.remaining), 458, 577, pulse ? 50 : 48, C.goldHi, 'right', 800, MONO);
  tx(ctx, 'DIFFERENCES LEFT', 470, 567, 16, C.cream, 'left', 800);
  tx(ctx, `${s.found} of ${s.total} found · ${s.taken} erased`, 470, 588, 12, C.gold, 'left', 700);
}
