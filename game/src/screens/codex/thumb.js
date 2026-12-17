// Draws one kind's art shrunk into a codex thumbnail cell (about 24 x 18 px).
import { execute } from '../../scene/execute.js';

export function drawThumb(ctx, cmds, cx, cy, scale, filter = null) {
  ctx.save();
  if (filter) ctx.filter = filter;
  ctx.translate(cx, cy);
  ctx.scale(scale, scale);
  execute(ctx, cmds);
  ctx.restore();
}
