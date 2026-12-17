// Active lantern hint: a dashed 150 px circle in accent ink around one exposed slip,
// drawn on both panels with a slowly turning dash pattern.
import { C } from '../../config/palette.js';

export function drawHintRing(ctx, sx, sy, t) {
  ctx.save();
  ctx.setLineDash([10, 7]);
  ctx.lineDashOffset = -t * 22;
  ctx.beginPath();
  ctx.arc(sx, sy, 75, 0, Math.PI * 2);
  ctx.lineWidth = 3.5;
  ctx.strokeStyle = C.goldHi;
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.beginPath();
  ctx.arc(sx, sy, 75, 0, Math.PI * 2);
  ctx.lineWidth = 1.2;
  ctx.strokeStyle = 'rgba(255,233,168,0.35)';
  ctx.stroke();
  ctx.restore();
}
