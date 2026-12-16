// Builds any of the 2,592 plates deterministically: a unique name, a chart, and 14 slips
// drawn from 14 distinct named kinds on 14 of the 16 anchor slots.
import { makeRng, shuffle, randInt } from '../util/rng.js';
import { KIND_IDS, CATALOG } from '../kinds/catalog.js';
import { ANCHOR_COLS, ANCHOR_ROWS, SLOT_COUNT, JITTER_X, JITTER_Y } from './anchors.js';
import { regionOf } from './regions.js';
import { PLATE_COUNT, PLATE_COLS, PLATE_ROWS, plateName } from './grid.js';

export { PLATE_COUNT, PLATE_COLS, PLATE_ROWS, plateName } from './grid.js';
export const DIFFS_PER_PLATE = 14;

const SLOT_ORDER = Array.from({ length: SLOT_COUNT }, (_, i) => i);

export function plateSeed(index) {
  return (0x9e3779b1 ^ Math.imul(index + 1, 0x85ebca6b)) >>> 0;
}

export function plateAt(index) {
  const i = ((index % PLATE_COUNT) + PLATE_COUNT) % PLATE_COUNT;
  const seed = plateSeed(i);
  const rng = makeRng(seed);
  const kinds = shuffle(rng, KIND_IDS).slice(0, DIFFS_PER_PLATE);
  const slots = shuffle(rng, SLOT_ORDER).slice(0, DIFFS_PER_PLATE).sort((a, b) => a - b);
  const diffs = slots.map((slot, n) => {
    const meta = CATALOG[kinds[n]];
    const col = slot % 4;
    const row = Math.floor(slot / 4);
    return {
      id: meta.id,
      label: meta.label,
      category: meta.category,
      from: meta.from,
      to: meta.to,
      x: ANCHOR_COLS[col] + randInt(rng, -JITTER_X, JITTER_X),
      y: ANCHOR_ROWS[row] + randInt(rng, -JITTER_Y, JITTER_Y),
      seed: randInt(rng, 1, 0x7fffffff),
    };
  });
  return {
    index: i,
    name: plateName(i),
    number: String(i + 1).padStart(4, '0'),
    region: regionOf(i),
    seed,
    diffs,
  };
}
