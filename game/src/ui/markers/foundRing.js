// Gold found ring: a 48 px gold ring with a soft dark halo and a numbered 18 px badge
// pinned to its top-right, mirrored on both panels.
import { C } from '../../config/palette.js';
import { tx } from '../draw.js';

export function drawFoundRing(ctx, sx, sy, n) {
  ctx.beginPath();
  ctx.arc(sx, sy, 24, 0, Math.PI * 2);
  ctx.lineWidth = 7;
  ctx.strokeStyle = 'rgba(6,18,24,0.55)';
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(sx, sy, 24, 0, Math.PI * 2);
  ctx.lineWidth = 4.5;
  ctx.strokeStyle = C.gold;
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(sx, sy, 20.5, 0, Math.PI * 2);
  ctx.lineWidth = 1.2;
  ctx.strokeStyle = C.goldHi;
  ctx.stroke();
  const bx = sx + 17;
  const by = sy - 17;
  ctx.beginPath();
  ctx.arc(bx, by, 10, 0, Math.PI * 2);
  ctx.fillStyle = C.goldHi;
  ctx.fill();
  ctx.lineWidth = 2;
  ctx.strokeStyle = C.ink;
  ctx.stroke();
  tx(ctx, String(n), bx, by + 0.5, 12, C.ink, 'center', 800);
}
