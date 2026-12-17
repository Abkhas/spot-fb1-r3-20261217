// Scale check: the advertised numbers must equal the generated atlas arithmetic.
import { SCALE } from '../config/scale.js';
import { PLATE_COUNT, PLATE_COLS, PLATE_ROWS } from '../plates/grid.js';
import { SETS } from '../sets/setIndex.js';
import { TIERS } from '../sets/tiers.js';
import { FAMILIES } from '../config/families.js';
import { KIND_COUNT, CATEGORIES } from '../kinds/catalog.js';

export function checkScale(fail, stats) {
  if (PLATE_COUNT !== SCALE.plates) fail(`PLATE_COUNT ${PLATE_COUNT} != SCALE.plates ${SCALE.plates}`);
  if (PLATE_COLS !== SCALE.plateCols || PLATE_ROWS !== SCALE.plateRows) fail('grid dims != SCALE');
  if (PLATE_COLS * PLATE_ROWS !== PLATE_COUNT) fail('PLATE_COLS * PLATE_ROWS != PLATE_COUNT');
  if (SETS.length !== SCALE.sets) fail(`sets ${SETS.length} != SCALE.sets ${SCALE.sets}`);
  if (SETS.length * SCALE.platesPerSet !== PLATE_COUNT) fail('sets * platesPerSet != PLATE_COUNT');
  if (TIERS.length !== SCALE.tiers) fail(`tiers ${TIERS.length} != SCALE.tiers ${SCALE.tiers}`);
  if (KIND_COUNT !== SCALE.kinds) fail(`kinds ${KIND_COUNT} != SCALE.kinds ${SCALE.kinds}`);
  if (FAMILIES.length !== SCALE.families) fail(`families ${FAMILIES.length} != SCALE.families ${SCALE.families}`);
  if (CATEGORIES.length !== SCALE.categories) fail(`categories ${CATEGORIES.length} != SCALE.categories ${SCALE.categories}`);
  const diffsByTier = TIERS.map((t) => t.diffs);
  if (diffsByTier.join(',') !== SCALE.diffsByTier.join(',')) fail(`tier diffs ${diffsByTier} != SCALE ${SCALE.diffsByTier}`);
  const perTier = SCALE.platesPerSet * (SETS.length / TIERS.length);
  const total = diffsByTier.reduce((a, n) => a + n * perTier, 0);
  if (total !== SCALE.differences) fail(`tier total ${total} != SCALE.differences ${SCALE.differences}`);
  stats.tiers = TIERS.length;
  stats.sets = SETS.length;
  stats.families = FAMILIES.length;
  stats.diffsByTier = diffsByTier;
}
