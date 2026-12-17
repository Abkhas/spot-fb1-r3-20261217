// Chart wall: paints the cached 72 x 36 mosaic, the Tier IV veil when locked, and a gold
// frame around the selected chart cell.
import { C } from '../../config/palette.js';
import { isTierLocked } from '../../state/selectors.js';
import { getWallCanvas } from './wallCache.js';
import { drawTierLock } from './lock.js';
import { ATLAS, cellRect } from './layout.js';

export function drawAtlasWall(ctx, app) {
  ctx.drawImage(getWallCanvas(app.progress), 0, 0, 1024, 640);
  const locked = isTierLocked(app.progress, 3);
  if (locked) drawTierLock(ctx, app.progress);

  const r = cellRect(app.atlasSel);
  ctx.save();
  ctx.shadowColor = C.goldHi;
  ctx.shadowBlur = 8;
  ctx.strokeStyle = C.goldHi;
  ctx.lineWidth = 2.4;
  ctx.strokeRect(r.x - 1.6, r.y - 1.6, r.w + 3.2, r.h + 3.2);
  ctx.restore();
  ctx.strokeStyle = C.white;
  ctx.lineWidth = 1;
  ctx.strokeRect(r.x + 2.2, r.y + 2.6, r.w - 4.4, r.h - 5.2);

  ctx.strokeStyle = C.gold;
  ctx.lineWidth = 2;
  ctx.strokeRect(ATLAS.wallX, ATLAS.wallY, ATLAS.wallW, ATLAS.wallH);
}
