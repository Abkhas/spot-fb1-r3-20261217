// Streak ladder: x1 -> x2 -> x3 -> x5. A find raises the streak, a wrong tap or a rival
// theft resets it to x1, and BANK locks the carry and resets it too.
import { STREAK_CAP } from './rules.js';

const MULT = [1, 2, 3, 5];

export function streakMult(streak) {
  return MULT[Math.min(MULT.length - 1, Math.max(0, streak - 1))];
}

export function nextStreak(streak) {
  return Math.min(STREAK_CAP, streak + 1);
}

export function streakLabel(streak) {
  return `x${streakMult(streak)} STREAK`;
}
