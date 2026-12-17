// Header right block: SCORE label and banked numeral, plus the streak label.
import { C } from '../../config/palette.js';
import { MONO } from '../../config/fonts.js';
import { comma } from '../../util/format.js';
import { tx } from '../draw.js';
import { drawStreak } from './streak.js';

export function drawScore(ctx, s) {
  tx(ctx, 'SCORE', 905, 13, 9, C.gold, 'right', 800);
  tx(ctx, comma(s.banked), 905, 39, 28, C.goldHi, 'right', 800, MONO);
  drawStreak(ctx, s);
}
