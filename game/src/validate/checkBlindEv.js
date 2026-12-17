// Blind-tap EV check: the expected value printed on the miss pill is negative for every
// tier and equals (find bonus + (diffs - 1) * wrong penalty) / diffs.
import { BLIND_EV, FIND_BONUS, WRONG_PENALTY } from '../hunt/rules.js';
import { blindEv } from '../hunt/blindEv.js';
import { SCALE } from '../config/scale.js';

export function checkBlindEv(fail, stats) {
  if (Math.abs(BLIND_EV - -4.5) > 1e-9) fail(`BLIND_EV ${BLIND_EV} != -4.5`);
  for (const n of SCALE.diffsByTier) {
    const ev = blindEv(n);
    const expected = (FIND_BONUS + (n - 1) * -WRONG_PENALTY) / n;
    if (Math.abs(ev - expected) > 1e-9) fail(`blindEv(${n}) ${ev} != ${expected}`);
    if (!(ev < 0)) fail(`blindEv(${n}) is not negative`);
  }
  stats.blindEv = BLIND_EV;
}
