// Draws one kind's base art shrunk to fit inside a 36 px medallion.
import { execute } from '../../scene/execute.js';
import { shift } from '../../kinds/shapes/commands.js';
import { KIND_BY_ID } from '../../kinds/index.js';

export function drawMedallionIcon(ctx, kindId, cx, cy, scale = 0.4) {
  const kind = KIND_BY_ID[kindId];
  if (!kind) return;
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(scale, scale);
  execute(ctx, shift(kind.base, 0, 0));
  ctx.restore();
}
