// Left atlas column: the twelve sets with their 216-chart counts, cleared counts and a
// tier colour strip. The set holding the selected chart is highlighted.
import { C } from '../../config/palette.js';
import { SETS } from '../../sets/setIndex.js';
import { TIERS } from '../../sets/tiers.js';
import { SCALE } from '../../config/scale.js';
import { clearedInSet } from '../../state/selectors.js';
import { rr, tx } from '../../ui/draw.js';
import { ATLAS } from './layout.js';

const TIER_COLORS = ['#39d0d8', '#7ed957', '#f6c453', '#ff6b4a'];

export function drawAtlasSets(ctx, progress, selPlate) {
  const selSet = Math.floor(selPlate / SCALE.platesPerSet);
  SETS.forEach((set, i) => {
    const y = ATLAS.setY + i * ATLAS.setRowH;
    const tier = TIERS[set.tier];
    const cleared = clearedInSet(progress, i);
    const active = i === selSet;
    rr(ctx, 4, y + 2, ATLAS.colW - 8, ATLAS.setRowH - 4, 5, active ? '#143a48' : '#0c232d', active ? C.goldHi : 'rgba(246,196,83,0.22)', active ? 1.6 : 1);
    ctx.fillStyle = TIER_COLORS[set.tier];
    ctx.fillRect(6, y + 6, 3.5, ATLAS.setRowH - 12);
    tx(ctx, `SET ${String(i + 1).padStart(2, '0')} · TIER ${tier.id}`, 16, y + 13, 8, TIER_COLORS[set.tier], 'left', 800);
    tx(ctx, set.name, 16, y + 26, 12, active ? C.goldHi : C.cream, 'left', 800);
    tx(ctx, `${cleared} / ${SCALE.platesPerSet} cleared`, 16, y + 37, 9, cleared > 0 ? C.teal : C.muted, 'left', 700);
  });
}
