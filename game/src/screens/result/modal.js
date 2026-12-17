// Result card backdrop and title: names the outcome in theme words and prints the plate
// name, number and set line.
import { VIEW } from '../../config/view.js';
import { C } from '../../config/palette.js';
import { SERIF } from '../../config/fonts.js';
import { SCALE } from '../../config/scale.js';
import { comma } from '../../util/format.js';
import { rr, tx } from '../../ui/draw.js';
import { resultTitle } from './title.js';

export function drawResultModal(ctx, app) {
  const s = app.session;
  const plate = app.plate;
  ctx.fillStyle = 'rgba(4,14,20,0.86)';
  ctx.fillRect(0, 0, VIEW.width, VIEW.height);
  rr(ctx, 112, 34, 800, 572, 20, '#0f2a35', C.gold, 2.5);
  rr(ctx, 120, 42, 784, 556, 14, null, 'rgba(246,196,83,0.4)', 1.2);
  rr(ctx, 112, 34, 800, 8, 4, C.gold);
  tx(ctx, resultTitle(s), 512, 78, 30, s.cleared ? C.goldHi : C.coral, 'center', 800, SERIF);
  const sub = `${plate.name} · Plate ${Number(plate.number)} of ${comma(SCALE.plates)} · SET ${plate.set.index + 1} ${plate.set.name}`;
  tx(ctx, sub, 512, 106, 12, C.cream, 'center', 700);
}
