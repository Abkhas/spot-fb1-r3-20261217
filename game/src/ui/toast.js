// Short-lived toast pill that reports the last rule event (found slip, rival erasure,
// wrong tap, bank, carry, hint) over the top-left of the left panel.
import { C } from '../config/palette.js';
import { measure, rr, tx } from './draw.js';

export function drawToast(ctx, app) {
  const toast = app.toast;
  if (!toast || app.now >= toast.until) return;
  const left = toast.until - app.now;
  const alpha = left < 0.3 ? Math.max(0, left / 0.3) : 1;
  const w = Math.min(420, measure(ctx, toast.text, 12, 800) + 30);
  ctx.save();
  ctx.globalAlpha = alpha;
  rr(ctx, 43, 76, w, 26, 13, 'rgba(6,18,24,0.92)', toast.color || C.gold, 1.6);
  tx(ctx, toast.text, 43 + w / 2, 89.5, 12, C.cream, 'center', 800);
  ctx.restore();
}
