// Bank lock: a two-note sine confirm when the carry is locked in.
import { tone } from './tone.js';

export function bankLock() {
  tone(520, 0.08, 'sine', 0.09);
  tone(780, 0.14, 'sine', 0.08, 0.06);
}
