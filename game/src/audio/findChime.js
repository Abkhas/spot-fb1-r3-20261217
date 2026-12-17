// Find chime: a rising two-note triangle chime whose pitch climbs with the streak.
import { tone } from './tone.js';

export function findChime(streak = 1) {
  const base = 560 + Math.min(4, streak) * 80;
  tone(base, 0.09, 'triangle', 0.09);
  tone(base * 1.5, 0.12, 'triangle', 0.08, 0.07);
}
