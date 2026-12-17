// Set check: twelve sets, three per tier, each with a valid affix that really changes a
// rule, and every set resolving to a rules object with its own difference count.
import { SETS } from '../sets/setIndex.js';
import { TIERS } from '../sets/tiers.js';
import { AFFIXES } from '../sets/affixes.js';
import { rulesFor } from '../sets/rulesFor.js';
import { SCALE } from '../config/scale.js';

export function checkSets(fail, stats) {
  const seen = new Set();
  SETS.forEach((set, i) => {
    if (set.index !== i) fail(`set ${set.name} index ${set.index} != ${i}`);
    if (seen.has(set.name)) fail(`duplicate set name ${set.name}`);
    seen.add(set.name);
    if (!TIERS[set.tier]) fail(`set ${set.name} has unknown tier ${set.tier}`);
    const affix = AFFIXES[set.affix];
    if (!affix) { fail(`set ${set.name} has unknown affix ${set.affix}`); return; }
    const changed = affix.tidePeriodMul !== 1 || affix.tideMaxAdd !== 0 || affix.rivalMul !== 1
      || affix.hintBonus !== 0 || affix.bankMul !== 1 || affix.doubleFamily || affix.tideMaxCap != null;
    if (!changed) fail(`affix ${affix.id} changes no rule`);
    const rules = rulesFor(set);
    if (rules.diffs !== TIERS[set.tier].diffs) fail(`set ${set.name} rules diffs ${rules.diffs}`);
    if (!(rules.tideMax > 0 && rules.tideMax <= 1)) fail(`set ${set.name} tideMax ${rules.tideMax}`);
    if (!(rules.rivalInterval > 0)) fail(`set ${set.name} rivalInterval ${rules.rivalInterval}`);
  });
  if (SETS.length * SCALE.platesPerSet !== SCALE.plates) fail('set count mismatch');
  stats.sets = SETS.length;
}
