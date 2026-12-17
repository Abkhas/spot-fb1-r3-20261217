// Atlas screen: giant 2,592 header, twelve-set column, 72 x 36 chart wall with stars and
// the locked Tier IV veil, plus the footer strip.
import { VIEW } from '../../config/view.js';
import { C } from '../../config/palette.js';
import { drawAtlasHeader } from './header.js';
import { drawAtlasSets } from './sets.js';
import { drawAtlasWall } from './wall.js';
import { drawAtlasFooter } from './footer.js';

export function drawAtlas(ctx, app) {
  ctx.fillStyle = '#081a22';
  ctx.fillRect(0, 0, VIEW.width, VIEW.height);
  drawAtlasWall(ctx, app);
  drawAtlasSets(ctx, app.progress, app.atlasSel);
  drawAtlasHeader(ctx, app);
  drawAtlasFooter(ctx, app.progress);
}
