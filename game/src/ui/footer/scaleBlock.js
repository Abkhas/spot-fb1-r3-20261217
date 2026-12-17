// Row 2 right: the three-line scale block proving the atlas size on the cover —
// "ATLAS · 2,592 CHARTS", "44,064 differences" and "160 kinds · Tier I".
import { C } from '../../config/palette.js';
import { SCALE } from '../../config/scale.js';
import { comma } from '../../util/format.js';
import { tx } from '../draw.js';

export function drawScaleBlock(ctx, plate) {
  tx(ctx, `ATLAS · ${comma(SCALE.plates)} CHARTS`, 760, 563, 14, C.cream, 'left', 800);
  tx(ctx, `${comma(SCALE.differences)} differences`, 760, 578, 14, C.goldHi, 'left', 800);
  tx(ctx, `${SCALE.kinds} kinds · Tier ${plate.rules.tierId}`, 760, 593, 14, C.teal, 'left', 800);
}
