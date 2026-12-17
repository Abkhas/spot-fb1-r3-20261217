// The tide line label: a small dark pill pinned to the left end of the foam crest that
// names the twist and prints the live water level.
import { PANEL } from '../config/panels.js';
import { C } from '../config/palette.js';
import { surfaceY } from '../hunt/tide.js';
import { rr, tx } from '../ui/draw.js';

export function drawTideLine(ctx, tide) {
  const w = PANEL.w;
  const h = PANEL.h;
  const sy = surfaceY(tide.level, h);
  if (sy >= h - 2) return;
  const pct = Math.round(tide.level * 100);
  const label = `TIDE LINE ${pct}%`;
  rr(ctx, 22, Math.max(76, sy - 22), 96, 17, 8, 'rgba(6,18,24,0.86)', C.tideFoam, 1.4);
  tx(ctx, label, 70, Math.max(76, sy - 22) + 9, 9, C.tideFoam, 'center', 800);
}
