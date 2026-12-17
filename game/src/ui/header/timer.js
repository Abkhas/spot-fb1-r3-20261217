// Header right block: THE SURVEY LIGHT, the named countdown clock. Its digits turn
// coral when under 30 seconds remain.
import { C } from '../../config/palette.js';
import { MONO } from '../../config/fonts.js';
import { THEME } from '../../config/names.js';
import { clock } from '../../util/format.js';
import { timeLeft, isLowTime } from '../../hunt/session/index.js';
import { tx } from '../draw.js';

export function drawTimer(ctx, s) {
  const low = isLowTime(s);
  tx(ctx, THEME.timer, 1010, 13, 10, low ? C.coral : C.gold, 'right', 800);
  tx(ctx, clock(timeLeft(s)), 1010, 39, 30, low ? '#ff5a4a' : C.goldHi, 'right', 800, MONO);
}
