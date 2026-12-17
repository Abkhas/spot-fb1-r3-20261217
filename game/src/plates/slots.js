// Picks the anchor slots a plate uses: a shuffled prefix of the 25 slots, sorted so the
// slips are laid out left-to-right and top-to-bottom.
import { SLOT_ORDER } from './anchors.js';
import { shuffle } from '../util/rng.js';

export function pickSlots(rng, count) {
  return shuffle(rng, SLOT_ORDER).slice(0, count).sort((a, b) => a - b);
}

export function slotPosition(slot) {
  return { col: slot % 5, row: Math.floor(slot / 5) };
}
