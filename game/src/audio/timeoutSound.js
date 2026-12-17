// Survey Light expiry: a falling sawtooth sigh.
import { tone } from './tone.js';

export function timeoutSound() {
  tone(330, 0.25, 'sawtooth', 0.06, 0, -220);
}
