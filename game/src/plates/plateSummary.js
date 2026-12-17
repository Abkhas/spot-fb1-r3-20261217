// One-line description of a plate used by the atlas footer and the win card.
import { getPlate } from './cache.js';

export function plateSummary(index) {
  const plate = getPlate(index);
  return {
    index: plate.index,
    name: plate.name,
    number: plate.number,
    set: plate.set.name,
    tier: plate.rules.tierName,
    diffs: plate.diffs.length,
    affix: plate.rules.affix.name,
  };
}
