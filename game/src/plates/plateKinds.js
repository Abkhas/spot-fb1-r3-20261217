// Picks the named difference kinds for a plate: a shuffled prefix of all 160 kinds, so no
// plate repeats a kind and every kind appears across the atlas.
import { KIND_IDS } from '../kinds/catalog.js';
import { shuffle } from '../util/rng.js';

export function pickKinds(rng, count) {
  return shuffle(rng, KIND_IDS).slice(0, count);
}
