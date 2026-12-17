// Plate check: every plate has its tier's difference count, distinct slots inside the
// panel chip zone, a matching set and tier, and resolvable rules.
import { PANEL } from '../config/panels.js';
import { TOP_RESERVED } from '../plates/anchors.js';
import { SCALE } from '../config/scale.js';
import { TIERS } from '../sets/tiers.js';
import { CATALOG } from '../kinds/catalog.js';

export function checkPlates(plates, fail, stats) {
  let totalDiffs = 0;
  for (const plate of plates) {
    const tier = TIERS[plate.tier];
    if (!tier) { fail(`plate ${plate.index} has unknown tier ${plate.tier}`); continue; }
    if (plate.diffs.length !== tier.diffs) fail(`plate ${plate.index} has ${plate.diffs.length} slips, tier ${tier.id} wants ${tier.diffs}`);
    if (plate.set.index !== Math.floor(plate.index / SCALE.platesPerSet)) fail(`plate ${plate.index} set ${plate.set.index} mismatch`);
    if (plate.set.tier !== plate.tier) fail(`plate ${plate.index} tier ${plate.tier} != set tier ${plate.set.tier}`);
    if (plate.rules.diffs !== tier.diffs) fail(`plate ${plate.index} rules diffs ${plate.rules.diffs}`);
    const slots = new Set();
    for (const d of plate.diffs) {
      if (!CATALOG[d.id]) fail(`plate ${plate.index} unknown kind ${d.id}`);
      if (slots.has(d.slot)) fail(`plate ${plate.index} repeats slot ${d.slot}`);
      slots.add(d.slot);
      if (d.x - 28 < 0 || d.x + 28 > PANEL.w) fail(`plate ${plate.index} slip ${d.id} x out of panel: ${d.x}`);
      if (d.y - 24 < TOP_RESERVED || d.y + 24 > PANEL.h) fail(`plate ${plate.index} slip ${d.id} y out of chip zone: ${d.y}`);
      totalDiffs += 1;
    }
  }
  stats.plates = plates.length;
  stats.differences = totalDiffs;
}
