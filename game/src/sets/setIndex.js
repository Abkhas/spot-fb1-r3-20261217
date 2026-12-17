// The twelve atlas sets in order, three per tier. Each set owns 216 plates (72 x 3 rows).
import s0 from './lanternShallows.js';
import s1 from './amberAnchorage.js';
import s2 from './coralShelf.js';
import s3 from './glassStrait.js';
import s4 from './jadeNarrows.js';
import s5 from './saltMeridian.js';
import s6 from './drownedStair.js';
import s7 from './obsidianDeep.js';
import s8 from './lanternReef.js';
import s9 from './velvetCoast.js';
import s10 from './serpentPassage.js';
import s11 from './theAbyss.js';

export const SETS = [s0, s1, s2, s3, s4, s5, s6, s7, s8, s9, s10, s11];

export function setOfPlate(index) {
  return SETS[Math.min(SETS.length - 1, Math.floor(index / 216))];
}
