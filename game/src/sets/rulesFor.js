// Resolves a set's tier and affix into one rules object used by the hunt, the HUD and the
// atlas: differences per plate, Clerk interval, tide timing, hint stock and pay multipliers.
import { TIERS } from './tiers.js';
import { AFFIXES } from './affixes.js';

export function rulesFor(set) {
  const tier = TIERS[set.tier];
  const affix = AFFIXES[set.affix] || AFFIXES.slack;
  const tideMax = Math.min(affix.tideMaxCap ?? 1, tier.tideMax + affix.tideMaxAdd);
  return {
    tierId: tier.id,
    tierName: tier.name,
    tierIndex: tier.index,
    diffs: tier.diffs,
    rivalInterval: +(tier.rivalInterval * affix.rivalMul).toFixed(2),
    tidePeriod: +(tier.tidePeriod * affix.tidePeriodMul).toFixed(2),
    tideMax: +tideMax.toFixed(3),
    chipScale: tier.chipScale,
    hintBonus: affix.hintBonus,
    bankMul: affix.bankMul,
    doubleFamily: affix.doubleFamily,
    affix,
  };
}

export function familyMult(rules, family) {
  return rules.doubleFamily && rules.doubleFamily === family ? 2 : 1;
}
