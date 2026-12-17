// Rival-stolen ring: a dashed white ring with a red x, shown on both panels where the
// Tide Clerk erased a sounding.
import { C } from '../../config/palette.js';

export function drawRivalRing(ctx, sx, sy) {
  ctx.save();
  ctx.setLineDash([6, 4]);
  ctx.beginPath();
  ctx.arc(sx, sy, 24, 0, Math.PI * 2);
  ctx.lineWidth = 3;
  ctx.strokeStyle = C.white;
  ctx.stroke();
  ctx.restore();
  ctx.beginPath();
  ctx.moveTo(sx - 8, sy - 8);
  ctx.lineTo(sx + 8, sy + 8);
  ctx.moveTo(sx + 8, sy - 8);
  ctx.lineTo(sx - 8, sy + 8);
  ctx.lineWidth = 4;
  ctx.lineCap = 'round';
  ctx.strokeStyle = C.red;
  ctx.stroke();
}
