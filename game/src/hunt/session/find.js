// A correct tap: marks the slip found, pays its reward into the carry, adds the find
// bonus to the clock, raises the streak and auto-banks the carry when the plate clears.
import { FIND_BONUS } from '../rules.js';
import { rewardFor } from '../economy.js';
import { nextStreak } from '../streak.js';
import { pushLog } from '../log.js';
import { slipText } from '../slipText.js';

export function findSlip(s, idx) {
  const d = s.diffs[idx];
  if (!d || d.state !== 'open' || s.ended) return null;
  const reward = rewardFor(s, d);
  d.state = 'found';
  s.found += 1;
  d.order = s.found;
  s.remaining -= 1;
  s.carry += reward;
  s.time = Math.max(0, s.time - FIND_BONUS);
  s.streak = nextStreak(s.streak);
  if (s.streak > s.bestStreak) s.bestStreak = s.streak;
  if (s.hintIdx === idx) s.hintIdx = -1;
  pushLog(s, slipText(d), 'find');
  s.lastEvent = { type: 'find', idx, reward };
  if (s.remaining === 0) {
    s.banked += s.carry;
    s.carry = 0;
    s.armed = false;
    s.cleared = true;
    s.ended = true;
    s.endReason = 'clear';
    s.lastEvent = { type: 'clear', banked: s.banked };
  }
  return s.lastEvent;
}
