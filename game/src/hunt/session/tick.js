// One clock step: advance elapsed time and the tide, then let the Tide Clerk erase an
// exposed sounding when the countdown reaches zero. Ends the hunt on timeout.
import { timeLeft } from './clock.js';
import { tickTide } from '../tide.js';
import { rivalTake } from './rivalTake.js';

function endByTime(s) {
  s.ended = true;
  s.cleared = false;
  s.endReason = 'timeout';
  s.lastEvent = { type: 'timeout' };
}

export function tick(s, dt) {
  if (s.ended) return;
  s.time += dt;
  tickTide(s.tide, dt);
  s.rivalNext -= dt;
  if (s.rivalNext <= 0) rivalTake(s);
  if (!s.ended && timeLeft(s) <= 0) endByTime(s);
}
