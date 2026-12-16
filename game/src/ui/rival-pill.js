// Rival banner pinned to the top of the right panel: named rival, countdown to the next
// theft, how many slips the rival has taken, and a fill bar for the countdown.
import { RIVAL_PILL } from '../config/layout.js';
import { C } from '../config/palette.js';
import { clamp } from '../util/math.js';
import { RIVAL_INTERVAL } from '../hunt/rules.js';
import { rr, tx } from './draw.js';

export function drawRival(ctx, app) {
  const s = app.session;
  const { x, y, w, h } = RIVAL_PILL;
  rr(ctx, x, y, w, h, 10, '#0d222c', C.coral, 2.5);
  ctx.beginPath();
  ctx.arc(x + 26, y + 30, 17, 0, Math.PI * 2);
  ctx.fillStyle = C.coral;
  ctx.fill();
  ctx.lineWidth = 2;
  ctx.strokeStyle = '#0b2530';
  ctx.stroke();
  tx(ctx, 'R', x + 26, y + 31, 18, '#0b2530', 'center', 800);
  tx(ctx, `RIVAL · ${s.rival}`, x + 46, y + 18, 13, C.coral, 'left', 800);
  tx(ctx, `next slip in ${Math.max(0, Math.ceil(s.rivalNext))}s`, x + 46, y + 37, 13, C.cream, 'left', 700);
  tx(ctx, `${s.taken} taken`, x + w - 12, y + 18, 13, C.goldHi, 'right', 800);
  tx(ctx, 'removes 1 slip', x + w - 12, y + 36, 10.5, C.cream, 'right', 600);
  const p = clamp(1 - s.rivalNext / RIVAL_INTERVAL, 0, 1);
  rr(ctx, x + 46, y + 48, w - 58, 4, 2, '#0b2530');
  if (p > 0) rr(ctx, x + 46, y + 48, (w - 58) * p, 4, 2, C.coral);
}
