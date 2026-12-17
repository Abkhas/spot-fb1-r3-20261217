// Depth soundings: 18 small numerals scattered across the water.
import { text } from '../../kinds/shapes/commands.js';
import { withAlpha } from '../../util/color.js';
import { pick } from '../../util/rng.js';

const DEPTHS = ['5', '7', '9', '12', '14', '18', '21', '24', '31'];

export function soundings(rng, w, h) {
  const out = [];
  for (let i = 0; i < 18; i += 1) {
    const x = 20 + rng() * (w - 40);
    const y = 24 + rng() * (h - 48);
    out.push(text(x, y, pick(rng, DEPTHS), 9, withAlpha('#fff3d1', 0.82), 'center', 800));
  }
  return out;
}
