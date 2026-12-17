// Islets: six small sand cays with pale foam rims.
import { ellipse } from '../../kinds/shapes/commands.js';
import { withAlpha } from '../../util/color.js';

export function islets(rng, w, h) {
  const out = [];
  for (let i = 0; i < 6; i += 1) {
    const x = 30 + rng() * (w - 60);
    const y = 30 + rng() * (h - 60);
    const rx = 9 + rng() * 6;
    const ry = 6 + rng() * 4;
    out.push(ellipse(x, y, rx + 3, ry + 3, null, withAlpha('#fff3d1', 0.65), 1.8));
    out.push(ellipse(x, y, rx, ry, '#e8c06a', '#0b2530', 1.4));
  }
  return out;
}
