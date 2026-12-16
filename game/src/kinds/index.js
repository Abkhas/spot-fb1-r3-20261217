// Merges the eight category maps into one lookup: every kind carries its label, its
// base -> changed counts, and the two command lists that draw it.
import { CATALOG, KIND_IDS, KIND_COUNT, CATEGORIES } from './catalog.js';
import harbour from './categories/harbour.js';
import coast from './categories/coast.js';
import vessel from './categories/vessel.js';
import survey from './categories/survey.js';
import compass from './categories/compass.js';
import cartouche from './categories/cartouche.js';
import sea from './categories/sea.js';
import sounding from './categories/sounding.js';

const DRAWS = {
  ...harbour, ...coast, ...vessel, ...survey, ...compass, ...cartouche, ...sea, ...sounding,
};

export const KINDS = KIND_IDS.map((id) => ({ ...CATALOG[id], ...DRAWS[id] }));
export const KIND_BY_ID = Object.fromEntries(KINDS.map((k) => [k.id, k]));
export { CATALOG, KIND_IDS, KIND_COUNT, CATEGORIES };
