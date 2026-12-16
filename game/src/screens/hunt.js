// Live hunt screen: two cached twin-chart panels, markers, rival pill, header, footer,
// loupe and toast.
import { VIEW, PANEL } from '../config/layout.js';
import { getPanelCanvas } from '../scene/cache.js';
import { drawHeader } from '../ui/header.js';
import { drawFooter } from '../ui/footer.js';
import { drawRival } from '../ui/rival-pill.js';
import { drawMarkers } from '../ui/markers.js';
import { drawLoupe } from '../ui/loupe.js';
import { drawToast } from '../ui/overlay.js';

export function drawHunt(ctx, app) {
  ctx.fillStyle = '#081a22';
  ctx.fillRect(0, 0, VIEW.width, VIEW.height);
  const t = app.shot ? 0.6 : app.now;
  for (const [side, px] of [['left', PANEL.leftX], ['right', PANEL.rightX]]) {
    ctx.fillStyle = '#061218';
    ctx.fillRect(px - 2, PANEL.y - 2, PANEL.w + 4, PANEL.h + 4);
    ctx.drawImage(getPanelCanvas(app.plate, side), px, PANEL.y, PANEL.w, PANEL.h);
    drawMarkers(ctx, app, px, PANEL.y, t);
  }
  drawRival(ctx, app);
  drawHeader(ctx, app);
  drawFooter(ctx, app);
  drawLoupe(ctx, app);
  drawToast(ctx, app);
}
