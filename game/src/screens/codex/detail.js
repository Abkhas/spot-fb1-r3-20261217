// Codex detail strip and selection frame: names the selected kind, its family, how many
// times it was found and the plate it was first found on.
import { VIEW } from '../../config/view.js';
import { C } from '../../config/palette.js';
import { FAMILY_BY_ID } from '../../config/families.js';
import { KINDS } from '../../kinds/index.js';
import { getPlate } from '../../plates/cache.js';
import { rr, tx } from '../../ui/draw.js';
import { cardRect } from './layout.js';

export function drawCodexDetail(ctx, app) {
  const idx = Math.max(0, Math.min(KINDS.length - 1, app.codexSel));
  const kind = KINDS[idx];
  const rec = app.progress && app.progress.kinds[kind.id];
  const fam = FAMILY_BY_ID[kind.family];
  const r = cardRect(idx);
  rr(ctx, r.x - 1.5, r.y - 1.5, r.w + 3, r.h + 3, 6, null, C.goldHi, 2.6);

  ctx.fillStyle = '#0b2530';
  ctx.fillRect(0, 598, VIEW.width, 42);
  ctx.fillStyle = C.gold;
  ctx.fillRect(0, 598, VIEW.width, 2);
  tx(ctx, kind.label, 16, 620, 14, C.goldHi, 'left', 800);
  tx(ctx, fam ? `${fam.name} — ${fam.verb}` : kind.family, 190, 620, 12, fam ? fam.color : C.cream, 'left', 800);
  let foundText = 'Not found yet — locked silhouette';
  if (rec && rec.found > 0) {
    const p = getPlate(rec.firstPlate);
    foundText = `Found ${rec.found}× · first on Plate ${p.index + 1} — ${p.name}`;
  }
  tx(ctx, foundText, 520, 620, 12, rec && rec.found > 0 ? C.cream : C.muted, 'left', 700);
  tx(ctx, `${idx + 1} / ${KINDS.length}     ARROWS · MOVE     ESC · BACK`, 1008, 620, 11, C.muted, 'right', 700);
}
