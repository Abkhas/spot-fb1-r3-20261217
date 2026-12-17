// Kind check: all 160 named kinds exist, have unique ids and labels, a valid family and
// category, legal base -> changed counts, and two draw lists that really differ.
import { CATALOG, KIND_IDS, KIND_COUNT, CATEGORIES } from '../kinds/catalog.js';
import { KIND_BY_ID } from '../kinds/index.js';
import { FAMILY_BY_ID } from '../config/families.js';
import { hashCommands } from '../util/hash.js';

export function checkKinds(fail, stats) {
  if (KIND_IDS.length !== KIND_COUNT) fail('KIND_IDS length mismatch');
  const cats = new Set(CATEGORIES.map((c) => c.id));
  const labels = new Set();
  const ids = new Set();
  for (const id of KIND_IDS) {
    const k = CATALOG[id];
    if (!k) { fail(`missing catalog entry ${id}`); continue; }
    if (ids.has(id)) fail(`duplicate kind id ${id}`);
    ids.add(id);
    if (!cats.has(k.category)) fail(`kind ${id} has unknown category ${k.category}`);
    if (!FAMILY_BY_ID[k.family]) fail(`kind ${id} has unknown family ${k.family}`);
    if (labels.has(k.label)) fail(`duplicate kind label "${k.label}"`);
    labels.add(k.label);
    if (k.family === 'count' && !(k.from > k.to && k.to >= 1)) fail(`kind ${id} bad count slip ${k.from} -> ${k.to}`);
    if (k.family === 'extra' && !(k.to > k.from)) fail(`kind ${id} bad extra slip ${k.from} -> ${k.to}`);
    if (k.family !== 'count' && k.family !== 'extra' && k.from !== k.to) fail(`kind ${id} changes count in family ${k.family}`);
    const kind = KIND_BY_ID[id];
    if (!kind || !kind.base || !kind.changed) { fail(`kind ${id} has no draw pair`); continue; }
    if (hashCommands(kind.base) === hashCommands(kind.changed)) fail(`kind ${id} base and changed draw identically`);
  }
  for (const id of Object.keys(KIND_BY_ID)) {
    if (!CATALOG[id]) fail(`draw-only kind ${id} not in catalog`);
  }
  stats.kinds = KIND_COUNT;
}
