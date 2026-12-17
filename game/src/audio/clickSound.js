// UI click: a tiny high sine blip for buttons and screen switches.
import { tone } from './tone.js';

export function clickSound() {
  tone(700, 0.04, 'sine', 0.04);
}
