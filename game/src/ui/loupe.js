// 2.2x magnifying loupe: a circular window that samples the cached panel canvas around
// the pointer, draws the live markers inside the zoom, and adds a gold ring and handle.
import { PANEL, VIEW } from '../config/layout.js';
import { LOUPE_ZOOM } from '../hunt/rules.js';
import { clamp } from '../util/math.js';
import { rr, tx } from './draw.js';
import { drawMarkers } from './markers.js';
import { getPanelCanvas } from '../scene/cache.js';

export const LOUPE_R = 54;

export function drawLoupe(ctx, app) {
  if (!app.loupeOn || app.screen !== 'hunt') return;
  const side = app.loupePos.x < VIEW.width / 2 ? 'left' : 'right';
  const px = side === 'left' ? PANEL.leftX : PANEL.rightX;
  const cx = clamp(app.loupePos.x, px + 58, px + PANEL.w - 58);
  const cy = clamp(app.loupePos.y, PANEL.y + 84, PANEL.y + PANEL.h - 77);
  const R = LOUPE_R;
  const lx = cx - px;
  const ly = cy - PANEL.y;
  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, cy, R, 0, Math.PI * 2);
  ctx.clip();
  ctx.fillStyle = '#061218';
  ctx.fillRect(cx - R, cy - R, R * 2, R * 2);
  ctx.translate(cx, cy);
  ctx.scale(LOUPE_ZOOM, LOUPE_ZOOM);
  ctx.translate(-lx, -ly);
  ctx.drawImage(getPanelCanvas(app.plate, side), 0, 0, PANEL.w, PANEL.h);
  drawMarkers(ctx, app, 0, 0, app.shot ? 0.6 : app.now);
  ctx.restore();
  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, cy, R, 0, Math.PI * 2);
  ctx.lineWidth = 9;
  ctx.strokeStyle = '#0b2530';
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(cx, cy, R, 0, Math.PI * 2);
  ctx.lineWidth = 5;
  ctx.strokeStyle = '#f6c453';
  ctx.stroke();
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(cx + 40, cy + 40);
  ctx.lineTo(cx + 68, cy + 68);
  ctx.lineWidth = 11;
  ctx.strokeStyle = '#0b2530';
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(cx + 40, cy + 40);
  ctx.lineTo(cx + 66, cy + 66);
  ctx.lineWidth = 6;
  ctx.strokeStyle = '#f6c453';
  ctx.stroke();
  ctx.restore();
  rr(ctx, cx - 28, cy - R - 27, 56, 20, 6, '#0b2530', '#f6c453', 1.8);
  tx(ctx, '2.2x', cx, cy - R - 16.5, 11, '#ffe9a8', 'center', 800);
}
