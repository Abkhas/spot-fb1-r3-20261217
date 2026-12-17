// Lantern hint: a rising sine sweep as the hint ring lights.
import { tone } from './tone.js';

export function hintUse() {
  tone(1200, 0.22, 'sine', 0.05, 0, 500);
}
