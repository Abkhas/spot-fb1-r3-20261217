// Tier IV veil: darkens the deepest nine rows of the chart wall and draws the padlock
// pill that prints the unlock rule and current Tier III progress.
import { C } from '../../config/palette.js';
import { SCALE } from '../../config/scale.js';
import { tierLockText } from '../../state/selectors.js';
import { rr, tx } from '../../ui/draw.js';
import { ATLAS } from './layout.js';

export function drawTierLock(ctx, progress) {
  const rows = SCALE.platesPerSet / ATLAS.cols * 3;
  const y0 = ATLAS.wallY + (ATLAS.rows - rows) * ATLAS.ch;
  const h = rows * ATLAS.ch;
  ctx.fillStyle = 'rgba(4,14,18,0.80)';
  ctx.fillRect(ATLAS.wallX, y0, ATLAS.wallW, h);
  ctx.strokeStyle = 'rgba(255,107,74,0.55)';
  ctx.lineWidth = 1.5;
  ctx.setLineDash([6, 4]);
  ctx.beginPath();
  ctx.moveTo(ATLAS.wallX + 1, y0 + 1);
  ctx.lineTo(ATLAS.wallX + ATLAS.wallW - 1, y0 + 1);
  ctx.stroke();
  ctx.setLineDash([]);

  const w = 470;
  const px = ATLAS.wallX + (ATLAS.wallW - w) / 2;
  const py = y0 + h / 2 - 30;
  rr(ctx, px, py, w, 60, 12, '#12262f', C.coral, 2);
  // Padlock icon.
  const lx = px + 30;
  const ly = py + 30;
  ctx.strokeStyle = C.coral;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(lx, ly - 6, 8, Math.PI, 0);
  ctx.stroke();
  rr(ctx, lx - 12, ly - 6, 24, 19, 3, C.coral, null, 0);
  tx(ctx, 'TIER IV · THE ABYSS — LOCKED', px + 58, py + 25, 15, C.goldHi, 'left', 800);
  tx(ctx, tierLockText(progress), px + 58, py + 45, 13, C.cream, 'left', 700);
}
