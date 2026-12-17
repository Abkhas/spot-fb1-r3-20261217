// The thirteen transformation families: what actually changes between the two pictures.
// Each family lives in its own module under kinds/families/.
import count from '../kinds/families/count.js';
import mirror from '../kinds/families/mirror.js';
import colour from '../kinds/families/colour.js';
import turn from '../kinds/families/turn.js';
import resize from '../kinds/families/resize.js';
import shadow from '../kinds/families/shadow.js';
import swap from '../kinds/families/swap.js';
import pattern from '../kinds/families/pattern.js';
import trail from '../kinds/families/trail.js';
import sign from '../kinds/families/sign.js';
import flip from '../kinds/families/flip.js';
import glyph from '../kinds/families/glyph.js';
import extra from '../kinds/families/extra.js';

export const FAMILIES = [count, mirror, colour, turn, resize, shadow, swap, pattern, trail, sign, flip, glyph, extra];
export const FAMILY_BY_ID = Object.fromEntries(FAMILIES.map((f) => [f.id, f]));
export const FAMILY_IDS = FAMILIES.map((f) => f.id);
