// Draws the magnified slice of the panel under the cursor: the cached panel canvas at
// 2.2x, plus the drowned patch and water tint when the cursor is over the right panel.
import { PANEL } from '../../config/panels.js';
import { LOUPE_ZOOM } from '../../hunt/rules.js';
import { isDrowned, surfaceY } from '../../hunt/tide.js';
import { getPanelCanvas } from '../../scene/panelCache.js';
import { patchDrowned } from '../../scene/drownedPatch.js';
import { rr } from '../draw.js';

export function drawZoom(ctx, app, rect, side) {
  const s = app.session;
  const px = side === 'left' ? PANEL.leftX : PANEL.rightX;
  const lx = app.mouse.x - px;
  const ly = app.mouse.y - PANEL.y;
  ctx.save();
  ctx.beginPath();
  ctx.roundRect(rect.x, rect.y, rect.w, rect.h, 12);
  ctx.clip();
  ctx.fillStyle = '#0b2530';
  ctx.fillRect(rect.x, rect.y, rect.w, rect.h);
  ctx.translate(rect.x + rect.w / 2, rect.y + rect.h / 2);
  ctx.scale(LOUPE_ZOOM, LOUPE_ZOOM);
  ctx.translate(-lx, -ly);
  ctx.drawImage(getPanelCanvas(app.plate, side), 0, 0, PANEL.w, PANEL.h);
  if (side === 'right') {
    const drowned = s.diffs.filter((d) => d.state === 'open' && isDrowned(d, s.tide));
    patchDrowned(ctx, drowned);
    const sy = surfaceY(s.tide.level, PANEL.h);
    if (sy < PANEL.h) {
      ctx.fillStyle = 'rgba(12,120,165,0.82)';
      ctx.fillRect(0, sy, PANEL.w, PANEL.h - sy);
      ctx.fillStyle = 'rgba(216,251,255,0.9)';
      ctx.fillRect(0, sy - 1.5, PANEL.w, 3);
    }
  }
  ctx.restore();
  rr(ctx, rect.x, rect.y, rect.w, rect.h, 12, null, '#f6c453', 3);
  rr(ctx, rect.x + 3, rect.y + 3, rect.w - 6, rect.h - 6, 9, null, 'rgba(255,233,168,0.5)', 1);
}
