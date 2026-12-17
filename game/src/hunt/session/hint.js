// The lantern hint: costs 10 seconds, rings one exposed open difference for 8 seconds
// and never points at a found or erased slip. Stock is limited and restocked by BANK.
import { HINT_COST, HINT_DURATION } from '../rules.js';
import { exposedDiffs } from '../tide.js';
import { pushLog } from '../log.js';
import { timeLeft } from './clock.js';

export function hintActive(s) {
  return s.hintIdx >= 0 && s.time < s.hintUntil;
}

export function useHint(s) {
  if (s.ended || s.hints <= 0) return null;
  const pool = exposedDiffs(s);
  if (!pool.length) return null;
  const target = pool[pool.length - 1];
  s.hints -= 1;
  s.time += HINT_COST;
  s.hintIdx = target.idx;
  s.hintUntil = s.time + HINT_DURATION;
  pushLog(s, `hint -${HINT_COST}s`, 'hint');
  s.lastEvent = { type: 'hint', idx: target.idx };
  if (timeLeft(s) <= 0) {
    s.ended = true;
    s.cleared = false;
    s.endReason = 'timeout';
    s.lastEvent = { type: 'timeout' };
  }
  return s.lastEvent;
}
