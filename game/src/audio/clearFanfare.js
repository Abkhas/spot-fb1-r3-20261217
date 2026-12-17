// Plate cleared: a four-note triangle fanfare.
import { tone } from './tone.js';

export function clearFanfare() {
  tone(523, 0.1, 'triangle', 0.09);
  tone(659, 0.1, 'triangle', 0.09, 0.09);
  tone(784, 0.1, 'triangle', 0.09, 0.18);
  tone(1047, 0.22, 'triangle', 0.09, 0.27);
}
