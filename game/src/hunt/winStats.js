// Everything the win modal prints: every slip named by kind, stars, time left, streak
// peak, and what was banked versus what was carried and lost.
import { starsFor } from './stars.js';
import { slipText } from './slipText.js';
import { streakMult } from './streak.js';

export function winStats(s) {
  const found = s.diffs.filter((d) => d.state === 'found');
  const erased = s.diffs.filter((d) => d.state === 'rival');
  const left = Math.max(0, s.startTime - s.time);
  return {
    cleared: s.cleared,
    stars: starsFor(s),
    timeLeft: left,
    streakPeak: streakMult(s.bestStreak),
    banked: s.banked,
    carriedLost: s.carriedLost || 0,
    found: found.map((d) => ({ label: d.label, text: slipText(d), order: d.order })),
    erased: erased.map((d) => ({ label: d.label, text: slipText(d) })),
    remaining: s.remaining,
  };
}
