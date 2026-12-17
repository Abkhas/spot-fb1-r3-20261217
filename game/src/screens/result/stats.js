// Four stat boxes on the result card: time left on the Survey Light, streak peak,
// banked total and carried-and-lost total.
import { C } from '../../config/palette.js';
import { MONO } from '../../config/fonts.js';
import { clock } from '../../util/format.js';
import { rr, tx } from '../../ui/draw.js';

export function drawResultStats(ctx, st) {
  const boxes = [
    ['TIME LEFT', clock(st.timeLeft), C.teal],
    ['STREAK PEAK', `×${st.streakPeak}`, C.coral],
    ['BANKED', `+${st.banked}`, C.green],
    ['CARRIED LOST', st.carriedLost > 0 ? `-${st.carriedLost}` : '0', C.red],
  ];
  for (let i = 0; i < boxes.length; i += 1) {
    const [label, value, color] = boxes[i];
    const x = 140 + i * 189;
    rr(ctx, x, 180, 174, 62, 12, 'rgba(6,18,24,0.72)', 'rgba(246,196,83,0.5)', 1.4);
    tx(ctx, label, x + 87, 198, 10, C.gold, 'center', 800);
    tx(ctx, value, x + 87, 222, 24, color, 'center', 800, MONO);
  }
}
