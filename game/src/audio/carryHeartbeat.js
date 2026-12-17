// Carry heartbeat: a soft double thump played on a loop while the doubled carry is at
// risk. The loop lives in the frame loop; this module only voices one beat.
import { tone } from './tone.js';

export function carryHeartbeat() {
  tone(110, 0.09, 'sine', 0.08);
  tone(88, 0.11, 'sine', 0.07, 0.12);
}
