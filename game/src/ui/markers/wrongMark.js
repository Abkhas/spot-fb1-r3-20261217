// Wrong-tap mark: a plain red x with no ring, left where the player tapped empty water.
import { C } from '../../config/palette.js';

export function drawWrongMark(ctx, sx, sy) {
  ctx.beginPath();
  ctx.moveTo(sx - 7, sy - 7);
  ctx.lineTo(sx + 7, sy + 7);
  ctx.moveTo(sx + 7, sy - 7);
  ctx.lineTo(sx - 7, sy + 7);
  ctx.lineWidth = 4;
  ctx.lineCap = 'round';
  ctx.strokeStyle = C.red;
  ctx.stroke();
}
