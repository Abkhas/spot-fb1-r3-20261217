// Sea layer: teal base, soft current pools and the 57 px graticule.
import { rect, ellipse, line } from '../../kinds/shapes/commands.js';
import { withAlpha } from '../../util/color.js';

export function seaBase(rng, w, h) {
  const out = [rect(0, 0, w, h, '#1296aa')];
  for (let i = 0; i < 7; i += 1) {
    const x = rng() * w;
    const y = rng() * h;
    const rx = 50 + rng() * 90;
    const ry = 30 + rng() * 60;
    out.push(ellipse(x, y, rx, ry, withAlpha(i % 2 ? '#43c6d4' : '#0d7f92', 0.32)));
  }
  for (let i = 0; i < 57; i += 1) out.push(line(57 * i, 0, 57 * i, h, withAlpha('#dff7f7', 0.13), 1));
  for (let i = 0; i < 8; i += 1) out.push(line(0, 57 * i, w, 57 * i, withAlpha('#dff7f7', 0.13), 1));
  return out;
}
