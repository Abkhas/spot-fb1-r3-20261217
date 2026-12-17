// Gap stamps: seven decorative chart marks dropped into the nine empty grid gaps.
import { shell, star, anchor, bird, fish, wheel, buoy, lamp, tent, cross, diamond, rope, sail, compass } from '../../kinds/shapes/primitives.js';

const GAPS = [
  [131, 158], [229, 158], [327, 158],
  [131, 250], [229, 250], [327, 250],
  [131, 342], [229, 342], [327, 342],
];
const STAMPS = [shell, star, anchor, bird, fish, wheel, buoy, lamp, tent, cross, diamond, rope, sail, compass];
const COLORS = ['#ffe9a8', '#ffd166', '#ff8a5c', '#c3f26b', '#ff6fa5', '#4fe3c1', '#5ec8ff'];

export function gapStamps(rng, plateIndex) {
  const gaps = GAPS.slice();
  for (let i = gaps.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rng() * (i + 1));
    const t = gaps[i];
    gaps[i] = gaps[j];
    gaps[j] = t;
  }
  const out = [];
  for (let i = 0; i < 7; i += 1) {
    const [gx, gy] = gaps[i];
    out.push(...STAMPS[i % STAMPS.length](gx, gy, COLORS[(i + plateIndex) % COLORS.length], 0.78));
  }
  return out;
}
