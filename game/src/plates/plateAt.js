// Builds any of the 2,592 plates deterministically: its set, tier rules, name, and the
// tier's count of slips drawn from distinct named kinds on distinct anchor slots.
import { makeRng, randInt } from '../util/rng.js';
import { CATALOG } from '../kinds/catalog.js';
import { ANCHOR_COLS, ANCHOR_ROWS, JITTER_X, JITTER_Y } from './anchors.js';
import { plateSeed } from './seed.js';
import { pickSlots, slotPosition } from './slots.js';
import { pickKinds } from './plateKinds.js';
import { PLATE_COUNT, plateName } from './grid.js';
import { plateNumber } from './number.js';
import { setOfPlate } from '../sets/setIndex.js';
import { rulesFor } from '../sets/rulesFor.js';

export function plateAt(index) {
  const i = ((index % PLATE_COUNT) + PLATE_COUNT) % PLATE_COUNT;
  const seed = plateSeed(i);
  const rng = makeRng(seed);
  const set = setOfPlate(i);
  const rules = rulesFor(set);
  const kinds = pickKinds(rng, rules.diffs);
  const slots = pickSlots(rng, rules.diffs);
  const diffs = slots.map((slot, n) => {
    const meta = CATALOG[kinds[n]];
    const { col, row } = slotPosition(slot);
    return {
      id: meta.id,
      label: meta.label,
      category: meta.category,
      family: meta.family,
      from: meta.from,
      to: meta.to,
      slot,
      x: ANCHOR_COLS[col] + randInt(rng, -JITTER_X, JITTER_X),
      y: ANCHOR_ROWS[row] + randInt(rng, -JITTER_Y, JITTER_Y),
      seed: randInt(rng, 1, 0x7fffffff),
    };
  });
  return {
    index: i,
    name: plateName(i),
    number: plateNumber(i),
    set,
    tier: rules.tierIndex,
    rules,
    seed,
    diffs,
  };
}
