// Vertical tide gauge on the right edge of the right panel: track, fill, level ticks and
// the Q/E key reminder for ebbing and flooding the water.
import { PANEL } from '../config/panels.js';
import { C } from '../config/palette.js';
import { rr, tx } from '../ui/draw.js';
import { clamp } from '../util/math.js';

export function drawTideGauge(ctx, tide) {
  const w = PANEL.w;
  const x = w - 38;
  const y = 92;
  const h = 300;
  rr(ctx, x, y, 12, h, 6, 'rgba(6,18,24,0.78)', C.gold, 1.6);
  const lv = clamp((tide.level - tide.min) / (tide.max - tide.min), 0, 1);
  const fh = Math.max(4, h * lv);
  rr(ctx, x + 2, y + h - fh, 8, fh, 4, C.tide);
  for (let i = 1; i < 4; i += 1) {
    ctx.fillStyle = 'rgba(255,243,209,0.55)';
    ctx.fillRect(x - 3, y + (h * i) / 4, 18, 1);
  }
  const my = y + h - fh;
  ctx.fillStyle = C.goldHi;
  ctx.beginPath();
  ctx.moveTo(x - 8, my);
  ctx.lineTo(x - 2, my - 4);
  ctx.lineTo(x - 2, my + 4);
  ctx.closePath();
  ctx.fill();
  tx(ctx, 'TIDE', x + 6, y - 9, 8, C.goldHi, 'center', 800);
  tx(ctx, 'Q EBB', x + 6, y + h + 11, 8, C.teal, 'center', 800);
  tx(ctx, 'E FLOOD', x + 6, y + h + 22, 8, C.teal, 'center', 800);
}
