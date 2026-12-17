// Header left block: the display-serif title and the set / tier subtitle.
import { C } from '../../config/palette.js';
import { DISPLAY } from '../../config/fonts.js';
import { THEME } from '../../config/names.js';
import { pad } from '../../util/format.js';
import { tx } from '../draw.js';

export function drawTitle(ctx, plate) {
  tx(ctx, THEME.title, 19, 33, 28, C.goldHi, 'left', 800, DISPLAY);
  const sub = `SET ${pad(plate.set.index + 1, 2)} · ${plate.set.name} · TIER ${plate.rules.tierId}`;
  tx(ctx, sub, 19, 49, 11, C.muted, 'left', 700);
}
