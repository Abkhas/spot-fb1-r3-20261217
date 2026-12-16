// Shared canvas helpers: rounded boxes, positioned text and width measurement.
import { FONT } from '../config/layout.js';

export function rr(ctx, x, y, w, h, r, fill, stroke = null, lw = 1) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, Math.max(0, Math.min(r, w / 2, h / 2)));
  if (fill) {
    ctx.fillStyle = fill;
    ctx.fill();
  }
  if (stroke && lw > 0) {
    ctx.lineWidth = lw;
    ctx.strokeStyle = stroke;
    ctx.stroke();
  }
}

export function tx(ctx, str, x, y, size, color, align = 'left', weight = 700, font = FONT) {
  ctx.font = `${weight} ${size}px ${font}`;
  ctx.textAlign = align;
  ctx.textBaseline = 'middle';
  ctx.fillStyle = color;
  ctx.fillText(str, x, y);
}

export function measure(ctx, str, size, weight = 700, font = FONT) {
  ctx.font = `${weight} ${size}px ${font}`;
  return ctx.measureText(str).width;
}
