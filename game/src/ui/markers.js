// Markers drawn over a chart panel: numbered gold rings on found slips, dashed coral
// rings on slips the rival took, and pulsing dashed reveal rings while the UV lamp is on.
import { C } from '../config/palette.js';
import { tx } from './draw.js';

export function drawMarkers(ctx, app, ox, oy, t) {
  const s = app.session;
  const uv = s.time < s.uvUntil;
  ctx.save();
  ctx.translate(ox, oy);
  ctx.lineCap = 'round';
  for (const d of s.diffs) {
    if (d.state === 'open') {
      if (uv) {
        const pulse = 0.5 + 0.5 * Math.sin(t * 5 + d.idx);
        ctx.beginPath();
        ctx.arc(d.x, d.y, 30 + pulse * 3, 0, Math.PI * 2);
        ctx.setLineDash([7, 4]);
        ctx.lineWidth = 3.2;
        ctx.strokeStyle = `rgba(120,250,255,${0.7 + 0.3 * pulse})`;
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(d.x, d.y, 38 + pulse * 2, 0, Math.PI * 2);
        ctx.setLineDash([3, 5]);
        ctx.lineWidth = 1.8;
        ctx.strokeStyle = `rgba(120,250,255,${0.4 + 0.35 * pulse})`;
        ctx.stroke();
        ctx.setLineDash([]);
      }
      continue;
    }
    const rival = d.state === 'rival';
    ctx.beginPath();
    ctx.arc(d.x, d.y, 24, 0, Math.PI * 2);
    if (rival) {
      ctx.setLineDash([7, 5]);
      ctx.lineWidth = 3.5;
      ctx.strokeStyle = C.coral;
      ctx.stroke();
      ctx.setLineDash([]);
    } else {
      ctx.lineWidth = 7;
      ctx.strokeStyle = '#0b2530';
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(d.x, d.y, 24, 0, Math.PI * 2);
      ctx.lineWidth = 4.5;
      ctx.strokeStyle = '#ffd75e';
      ctx.stroke();
    }
    const bx = d.x + 18;
    const by = d.y - 18;
    ctx.beginPath();
    ctx.arc(bx, by, 10.5, 0, Math.PI * 2);
    ctx.fillStyle = rival ? C.coral : '#ffd75e';
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.strokeStyle = '#0b2530';
    ctx.stroke();
    tx(ctx, rival ? '×' : String(d.order), bx, by + 0.5, 11, '#0b2530', 'center', 800);
  }
  ctx.restore();
}
