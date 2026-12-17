// Three large star glyphs on the result card: gold for earned stars, dim outline for
// the rest.
import { C } from '../../config/palette.js';

function starPath(ctx, cx, cy, r) {
  ctx.beginPath();
  for (let i = 0; i < 10; i += 1) {
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    const rad = i % 2 === 0 ? r : r * 0.45;
    const x = cx + Math.cos(a) * rad;
    const y = cy + Math.sin(a) * rad;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.closePath();
}

export function drawResultStars(ctx, stars) {
  for (let i = 0; i < 3; i += 1) {
    const cx = 512 + (i - 1) * 54;
    starPath(ctx, cx, 148, 20);
    ctx.fillStyle = i < stars ? '#ffd166' : 'rgba(255,255,255,0.12)';
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.strokeStyle = i < stars ? C.goldHi : 'rgba(246,196,83,0.35)';
    ctx.stroke();
  }
}
