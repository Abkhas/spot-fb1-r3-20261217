// Wrong-tap bonk: a short low sawtooth that slides down.
import { tone } from './tone.js';

export function wrongBonk() {
  tone(180, 0.18, 'sawtooth', 0.07, 0, -70);
}
