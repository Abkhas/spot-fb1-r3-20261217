// Row 1 of the footer: THE SOUNDING LOG. It prints the tail of the shared log on one
// line, colour-coded by kind, with erased slips struck through in red.
import { C } from '../../config/palette.js';
import { THEME } from '../../config/names.js';
import { measure, tx } from '../draw.js';
import { pickLogTail, LOG_COLORS } from './logTail.js';

export function drawLog(ctx, s) {
  tx(ctx, THEME.log, 16, 537, 12, C.goldHi, 'left', 800);
  const tail = pickLogTail(ctx, s.log, 724);
  let x = 148;
  const y = 537;
  for (let i = 0; i < tail.length; i += 1) {
    const e = tail[i];
    const color = e.struck ? C.red : LOG_COLORS[e.kind] || C.cream;
    tx(ctx, e.text, x, y, 12.5, color, 'left', 700);
    if (e.struck) {
      ctx.fillStyle = C.red;
      ctx.fillRect(x - 1, y - 1, e.w + 2, 1.8);
    }
    x += e.w;
    if (i < tail.length - 1) {
      tx(ctx, ' · ', x, y, 12.5, C.muted, 'left', 700);
      x += measure(ctx, ' · ', 12.5, 700);
    }
  }
  tx(ctx, 'K CODEX', 940, 537, 10, C.muted, 'right', 700);
  tx(ctx, 'A ATLAS', 1010, 537, 10, C.muted, 'right', 700);
}
