// Tide Clerk steal: erases the first exposed open sounding, strikes it through in the
// log, drops any carried score and resets the streak. Waits if every slip is drowned.
import { pushLog } from '../log.js';
import { slipText } from '../slipText.js';
import { exposedDiffs } from '../tide.js';
import { RIVAL_WAIT } from '../rules.js';

export function rivalTake(s) {
  s.rivalNext = s.rivalInterval;
  const pool = exposedDiffs(s);
  if (!pool.length) {
    s.rivalNext = RIVAL_WAIT;
    return null;
  }
  const d = pool[0];
  d.state = 'rival';
  s.taken += 1;
  s.remaining -= 1;
  if (s.carry > 0) s.carriedLost += s.carry;
  s.carry = 0;
  s.armed = false;
  s.streak = 1;
  if (s.hintIdx === d.idx) s.hintIdx = -1;
  pushLog(s, slipText(d), 'rival', true);
  s.lastEvent = { type: 'rival', idx: d.idx };
  if (s.remaining === 0) {
    s.ended = true;
    s.cleared = false;
    s.endReason = 'rival';
  }
  return s.lastEvent;
}
