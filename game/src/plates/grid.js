// Grid geometry and plate naming: 72 columns x 36 rows = 2,592 plates.
import { ADJECTIVES, NOUNS } from './names.js';

export const PLATE_COLS = 72;
export const PLATE_ROWS = 36;
export const PLATE_COUNT = PLATE_COLS * PLATE_ROWS;

export function plateName(index) {
  const adj = ADJECTIVES[index % ADJECTIVES.length];
  const noun = NOUNS[Math.floor(index / ADJECTIVES.length) % NOUNS.length];
  return `${adj} ${noun}`;
}
