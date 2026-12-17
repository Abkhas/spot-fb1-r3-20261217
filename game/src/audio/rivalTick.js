// Rival tick: a dry square blip played once per second in the last three seconds before
// the Tide Clerk erases a sounding.
import { tone } from './tone.js';

export function rivalTick() {
  tone(420, 0.06, 'square', 0.05, 0, -60);
}
