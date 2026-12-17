// Water overlay for the right panel: a translucent deep-teal body from the tide line to
// the panel bottom, with a moving foam crest and drifting highlight streaks.
import { C } from '../config/palette.js';
import { surfaceY } from '../hunt/tide.js';
import { PANEL } from '../config/panels.js';

export function drawWater(ctx, tide, t) {
  const w = PANEL.w;
  const h = PANEL.h;
  const sy = surfaceY(tide.level, h);
  if (sy >= h - 2) return;
  ctx.save();
  ctx.beginPath();
  ctx.rect(14, 14, w - 28, h - 28);
  ctx.clip();

  const g = ctx.createLinearGradient(0, sy, 0, h);
  g.addColorStop(0, 'rgba(30,200,224,0.72)');
  g.addColorStop(0.35, 'rgba(12,120,165,0.84)');
  g.addColorStop(1, 'rgba(8,62,98,0.93)');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.moveTo(0, sy + 2);
  for (let x = 0; x <= w; x += 8) {
    ctx.lineTo(x, sy + 2 + Math.sin(x * 0.045 + t * 2.2) * 2.2);
  }
  ctx.lineTo(w, h);
  ctx.lineTo(0, h);
  ctx.closePath();
  ctx.fill();

  ctx.strokeStyle = 'rgba(216,251,255,0.35)';
  ctx.lineWidth = 1.4;
  for (let i = 0; i < 6; i += 1) {
    const y = sy + 22 + i * 30;
    if (y > h - 18) break;
    ctx.beginPath();
    for (let x = 16; x <= w - 16; x += 10) {
      const yy = y + Math.sin(x * 0.05 + t * 1.4 + i * 1.7) * 2.4;
      if (x === 16) ctx.moveTo(x, yy);
      else ctx.lineTo(x, yy);
    }
    ctx.stroke();
  }

  ctx.strokeStyle = C.tideFoam;
  ctx.lineWidth = 3;
  ctx.lineCap = 'round';
  ctx.beginPath();
  for (let x = 0; x <= w; x += 6) {
    const yy = sy + 2 + Math.sin(x * 0.045 + t * 2.2) * 2.2;
    if (x === 0) ctx.moveTo(x, yy);
    else ctx.lineTo(x, yy);
  }
  ctx.stroke();
  ctx.restore();
}
