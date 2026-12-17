// Header centre block: the plate name in italic serif and "Plate N of 2,592".
import { C } from '../../config/palette.js';
import { SERIF } from '../../config/fonts.js';
import { SCALE } from '../../config/scale.js';
import { comma } from '../../util/format.js';
import { tx } from '../draw.js';

export function drawPlateName(ctx, plate) {
  ctx.font = `italic 700 22px ${SERIF}`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = C.cream;
  ctx.fillText(plate.name, 630, 21);
  tx(ctx, `Plate ${Number(plate.number)} of ${comma(SCALE.plates)}`, 630, 42, 12, C.gold, 'center', 700);
}
