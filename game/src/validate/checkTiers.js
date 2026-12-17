// Tier check: four tiers, rising differences per plate, faster Tide Clerk and higher tide
// as depth increases, and a locked deepest tier.
import { TIERS } from '../sets/tiers.js';
import { SCALE } from '../config/scale.js';

export function checkTiers(fail, stats) {
  for (let i = 0; i < TIERS.length; i += 1) {
    const t = TIERS[i];
    if (t.index !== i) fail(`tier ${t.id} index ${t.index} != ${i}`);
    if (t.diffs !== SCALE.diffsByTier[i]) fail(`tier ${t.id} diffs ${t.diffs} != ${SCALE.diffsByTier[i]}`);
    if (t.sets.length !== 3) fail(`tier ${t.id} owns ${t.sets.length} sets`);
    if (i > 0) {
      const p = TIERS[i - 1];
      if (!(t.diffs > p.diffs)) fail(`tier ${t.id} does not raise differences`);
      if (!(t.rivalInterval < p.rivalInterval)) fail(`tier ${t.id} does not shorten the Clerk countdown`);
      if (!(t.tideMax > p.tideMax)) fail(`tier ${t.id} does not raise the tide`);
    }
  }
  if (SCALE.tierIIIUnlock <= 0) fail('deepest tier has no unlock rule');
  stats.tiers = TIERS.length;
}
