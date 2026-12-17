// Land layer: four ochre and green islands with foam rings and tree dots.
import { ellipse, circle } from '../../kinds/shapes/commands.js';
import { withAlpha } from '../../util/color.js';
import { randInt } from '../../util/rng.js';

function landBlob(cx, cy, rx, ry, rng, tint) {
  const out = [
    ellipse(cx, cy, rx + 5, ry + 5, null, withAlpha('#fff3d1', 0.7), 2.4),
    ellipse(cx, cy, rx, ry, tint, '#0b2530', 2),
    ellipse(cx - rx * 0.08, cy - ry * 0.1, rx * 0.7, ry * 0.66, null, withAlpha('#b98f3e', 0.75), 1.4),
    ellipse(cx - rx * 0.14, cy - ry * 0.16, rx * 0.4, ry * 0.36, withAlpha('#8fbf6a', 0.75)),
  ];
  const n = randInt(rng, 5, 8);
  for (let i = 0; i < n; i += 1) {
    const a = rng() * Math.PI * 2;
    const d = 0.2 + rng() * 0.55;
    const x = cx + Math.cos(a) * rx * d;
    const y = cy + Math.sin(a) * ry * d;
    out.push(circle(x, y, 2.6, '#2f6b3f', '#0b2530', 0.8));
    out.push(circle(x - 0.8, y - 0.8, 1, '#8fbf6a'));
  }
  return out;
}

export function landBlobs(rng) {
  return [
    ...landBlob(62, 262, 64, 48, rng, '#e8c06a'),
    ...landBlob(398, 322, 56, 44, rng, '#d9b45e'),
    ...landBlob(352, 62, 46, 26, rng, '#e8c06a'),
    ...landBlob(120, 430, 40, 22, rng, '#8fbf6a'),
  ];
}
