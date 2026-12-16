// Runs a flat command list on a 2D context. Shared by the panel cache, the codex previews
// and anything else that draws chart art.
import { FONT } from '../config/layout.js';

function paint(ctx, c) {
  if (c.fill) {
    ctx.fillStyle = c.fill;
    ctx.fill();
  }
  if (c.stroke && c.lw > 0) {
    ctx.lineWidth = c.lw;
    ctx.strokeStyle = c.stroke;
    ctx.stroke();
  }
}

function strokeOnly(ctx, c) {
  if (!c.stroke || !(c.lw > 0)) return;
  ctx.lineWidth = c.lw;
  ctx.strokeStyle = c.stroke;
  ctx.lineCap = 'round';
  if (c.dash) ctx.setLineDash(c.dash);
  ctx.stroke();
  if (c.dash) ctx.setLineDash([]);
}

export function execute(ctx, cmds) {
  for (const c of cmds) {
    ctx.beginPath();
    if (c.op === 'rect') {
      ctx.rect(c.x, c.y, c.w, c.h);
      paint(ctx, c);
    } else if (c.op === 'rrect') {
      ctx.roundRect(c.x, c.y, c.w, c.h, Math.min(c.r, c.w / 2, c.h / 2));
      paint(ctx, c);
    } else if (c.op === 'circle') {
      ctx.arc(c.x, c.y, Math.max(0.01, c.r), 0, Math.PI * 2);
      paint(ctx, c);
    } else if (c.op === 'ellipse') {
      ctx.ellipse(c.x, c.y, Math.max(0.01, c.rx), Math.max(0.01, c.ry), 0, 0, Math.PI * 2);
      paint(ctx, c);
    } else if (c.op === 'line') {
      ctx.moveTo(c.x1, c.y1);
      ctx.lineTo(c.x2, c.y2);
      strokeOnly(ctx, c);
    } else if (c.op === 'poly') {
      const p = c.pts;
      ctx.moveTo(p[0], p[1]);
      for (let i = 2; i < p.length; i += 2) ctx.lineTo(p[i], p[i + 1]);
      ctx.closePath();
      paint(ctx, c);
    } else if (c.op === 'arc') {
      ctx.arc(c.x, c.y, Math.max(0.01, c.r), c.a0, c.a1);
      strokeOnly(ctx, c);
    } else if (c.op === 'text' && c.fill) {
      ctx.font = `${c.weight || 600} ${c.size}px ${FONT}`;
      ctx.textAlign = c.align || 'left';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = c.fill;
      ctx.fillText(c.str, c.x, c.y);
    }
  }
}
