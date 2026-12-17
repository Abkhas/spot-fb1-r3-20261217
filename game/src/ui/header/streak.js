// Header right block: the hot coral streak multiplier label.
import { C } from '../../config/palette.js';
import { streakLabel } from '../../hunt/streak.js';
import { tx } from '../draw.js';

export function drawStreak(ctx, s) {
  tx(ctx, streakLabel(s.streak), 805, 39, 14, C.coral, 'right', 800);
}
