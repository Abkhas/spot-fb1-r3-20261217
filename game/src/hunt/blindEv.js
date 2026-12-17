// Expected value of a blind tap: one find at +2s and (diffs - 1) wrong chances at -5s,
// averaged over the plate's differences. Always negative, and printed on the miss pill.
import { FIND_BONUS, WRONG_PENALTY } from './rules.js';

export function blindEv(diffs) {
  return (FIND_BONUS + (diffs - 1) * -WRONG_PENALTY) / diffs;
}

export function blindEvText(diffs) {
  const v = blindEv(diffs);
  return `BLIND TAP EV ${v > 0 ? '+' : ''}${v.toFixed(1)}s`;
}
