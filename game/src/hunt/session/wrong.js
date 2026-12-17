// A miss: costs 5 seconds, breaks the streak, drops the whole carry and leaves a red x
// on the picture. Ends the hunt if the Survey Light runs out.
import { WRONG_PENALTY } from '../rules.js';
import { pushLog } from '../log.js';
import { timeLeft } from './clock.js';

export function wrongTap(s, x, y) {
  if (s.ended) return null;
  s.time += WRONG_PENALTY;
  s.streak = 1;
  if (s.carry > 0) s.carriedLost += s.carry;
  s.carry = 0;
  s.armed = false;
  s.wrongMarks.push({ x, y, at: s.time });
  pushLog(s, `wrong tap -${WRONG_PENALTY}s`, 'wrong');
  s.lastEvent = { type: 'wrong' };
  if (timeLeft(s) <= 0) {
    s.ended = true;
    s.cleared = false;
    s.endReason = 'timeout';
    s.lastEvent = { type: 'timeout' };
  }
  return s.lastEvent;
}
