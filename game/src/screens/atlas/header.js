// Atlas header: giant "2,592" chart count, atlas totals and the selected chart line.
import { VIEW } from '../../config/view.js';
import { C } from '../../config/palette.js';
import { SERIF } from '../../config/fonts.js';
import { THEME } from '../../config/names.js';
import { SCALE } from '../../config/scale.js';
import { comma } from '../../util/format.js';
import { getPlate } from '../../plates/cache.js';
import { TIERS } from '../../sets/tiers.js';
import { tx } from '../../ui/draw.js';

export function drawAtlasHeader(ctx, app) {
  ctx.fillStyle = '#0b2530';
  ctx.fillRect(0, 0, VIEW.width, 86);
  ctx.fillStyle = C.gold;
  ctx.fillRect(0, 84, VIEW.width, 2);
  tx(ctx, comma(SCALE.plates), 16, 52, 52, C.goldHi, 'left', 800, SERIF);
  tx(ctx, 'CHARTS', 186, 52, 26, C.cream, 'left', 800, SERIF);
  tx(ctx, `${THEME.atlas} · ${SCALE.sets} sets · ${comma(SCALE.differences)} differences · ${SCALE.kinds} kinds · ${SCALE.tiers} tiers`, 16, 74, 12, C.cream, 'left', 700);

  const p = getPlate(app.atlasSel);
  const set = p.set;
  const tier = TIERS[set.tier];
  tx(ctx, `PLATE ${comma(p.index + 1)} · ${p.name.toUpperCase()}`, 1008, 34, 15, C.goldHi, 'right', 800);
  tx(ctx, `SET ${String(set.index + 1).padStart(2, '0')} ${set.name} · TIER ${tier.id} ${tier.name} · ${p.diffs.length} DIFFERENCES`, 1008, 54, 11, C.cream, 'right', 700);
  tx(ctx, `AFFIX · ${p.rules.affix.name} — ${p.rules.affix.blurb}`, 1008, 72, 11, C.teal, 'right', 700);
}
