// The 2.2x loupe: a cursor-following window that shows the magnified panel with its
// markers mirrored, so found rings, the rival ring and the hint circle stay readable.
import { PANEL } from '../../config/panels.js';
import { C } from '../../config/palette.js';
import { LOUPE_ZOOM } from '../../hunt/rules.js';
import { hintActive } from '../../hunt/session/index.js';
import { panelAt } from '../../hunt/targeting.js';
import { rr, tx } from '../draw.js';
import { drawFoundRing } from '../markers/foundRing.js';
import { drawRivalRing } from '../markers/rivalRing.js';
import { drawHintRing } from '../markers/hintRing.js';
import { loupeRect } from './window.js';
import { drawZoom } from './zoom.js';

export function drawLoupe(ctx, app, t) {
  if (!app.loupeOn) return;
  const side = panelAt(app.mouse.x, app.mouse.y);
  if (!side) return;
  const s = app.session;
  const rect = loupeRect(app.mouse);
  drawZoom(ctx, app, rect, side);
  const ox = side === 'left' ? PANEL.leftX : PANEL.rightX;
  const map = (d) => ({
    x: rect.x + rect.w / 2 + (ox + d.x - app.mouse.x) * LOUPE_ZOOM,
    y: rect.y + rect.h / 2 + (PANEL.y + d.y - app.mouse.y) * LOUPE_ZOOM,
  });
  ctx.save();
  ctx.beginPath();
  ctx.roundRect(rect.x, rect.y, rect.w, rect.h, 12);
  ctx.clip();
  for (const d of s.diffs) {
    const p = map(d);
    if (d.state === 'found') drawFoundRing(ctx, p.x, p.y, d.order);
    else if (d.state === 'rival') drawRivalRing(ctx, p.x, p.y);
  }
  if (hintActive(s) && s.hintIdx >= 0) {
    const h = s.diffs[s.hintIdx];
    if (h && h.state === 'open') {
      const p = map(h);
      drawHintRing(ctx, p.x, p.y, t);
    }
  }
  ctx.restore();
  rr(ctx, rect.x + 8, rect.y + 8, 92, 18, 9, 'rgba(6,18,24,0.88)', C.gold, 1.2);
  tx(ctx, `LOUPE ${LOUPE_ZOOM}x`, rect.x + 54, rect.y + 17.5, 9.5, C.goldHi, 'center', 800);
  ctx.beginPath();
  ctx.arc(app.mouse.x, app.mouse.y, 4, 0, Math.PI * 2);
  ctx.lineWidth = 2;
  ctx.strokeStyle = C.goldHi;
  ctx.stroke();
}
