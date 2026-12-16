// Atlas grid screen: all 2,592 plates as one mosaic of 72 x 36 cells, the current plate
// outlined in teal, the selected plate outlined in gold, and an eight-chart legend.
import { VIEW } from '../config/layout.js';
import { C } from '../config/palette.js';
import { SCALE } from '../config/scale.js';
import { REGIONS } from '../plates/regions.js';
import { getPlate } from '../plates/cache.js';
import { withAlpha } from '../util/color.js';
import { rr, tx } from '../ui/draw.js';
import { ATLAS_GRID, atlasCellRect, getAtlasMosaic } from './atlas-grid.js';

export function drawAtlas(ctx, app) {
  ctx.fillStyle = '#081a22';
  ctx.fillRect(0, 0, VIEW.width, VIEW.height);
  ctx.fillStyle = '#0b2530';
  ctx.fillRect(0, 0, VIEW.width, 58);
  ctx.fillStyle = C.gold;
  ctx.fillRect(0, 56, VIEW.width, 2);
  tx(ctx, `ATLAS GRID · ALL ${SCALE.plates.toLocaleString('en-US')} PLATES`, 14, 20, 18, C.goldHi, 'left', 800);
  tx(ctx, `${ATLAS_GRID.cols} × ${ATLAS_GRID.rows} plates · ${REGIONS.length} charts of ${SCALE.plates / REGIONS.length} · every plate has ${SCALE.diffsPerPlate} slips`, 14, 41, 11, C.muted, 'left', 600);
  const p = getPlate(app.atlasSel);
  tx(ctx, `PLATE ${p.number} · ${p.name.toUpperCase()} · CHART ${p.region.id} ${p.region.name.toUpperCase()}`, 1010, 20, 12, C.goldHi, 'right', 800);
  tx(ctx, 'click select · double-click or Enter opens hunt · teal = current · gold = selected · A / Esc back', 1010, 41, 10, C.cream, 'right', 600);

  ctx.drawImage(getAtlasMosaic(), ATLAS_GRID.x, ATLAS_GRID.y, ATLAS_GRID.w, ATLAS_GRID.h);
  ctx.lineWidth = 2;
  ctx.strokeStyle = C.gold;
  ctx.strokeRect(ATLAS_GRID.x - 1, ATLAS_GRID.y - 1, ATLAS_GRID.w + 2, ATLAS_GRID.h + 2);

  const cur = atlasCellRect(app.plateIndex);
  ctx.lineWidth = 2;
  ctx.strokeStyle = C.teal;
  ctx.strokeRect(cur.x - 1.5, cur.y - 1.5, cur.w + 3, cur.h + 3);

  const sel = atlasCellRect(app.atlasSel);
  ctx.fillStyle = withAlpha(C.goldHi, 0.3);
  ctx.fillRect(sel.x, sel.y, sel.w, sel.h);
  ctx.lineWidth = 2.5;
  ctx.strokeStyle = C.goldHi;
  ctx.strokeRect(sel.x - 2.5, sel.y - 2.5, sel.w + 5, sel.h + 5);

  rr(ctx, 14, 600, 996, 36, 6, '#0e2732', C.gold, 1.5);
  REGIONS.forEach((r, i) => {
    const x = 24 + i * 123;
    ctx.fillStyle = r.color;
    ctx.fillRect(x, 613, 10, 10);
    tx(ctx, `${r.id} ${r.name}`, x + 15, 618.5, 10.5, C.cream, 'left', 700);
  });
}
