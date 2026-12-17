// Find reward: base 120 times the streak multiplier, doubled again for the family a
// gilded affix names. CARRY doubling is applied to the carry itself when C is pressed.
import { BASE_REWARD } from './rules.js';
import { streakMult } from './streak.js';
import { familyMult } from '../sets/rulesFor.js';

export function rewardFor(s, d) {
  const base = BASE_REWARD * streakMult(s.streak);
  const gilded = familyMult(s.rules, d.family);
  return base * gilded;
}
