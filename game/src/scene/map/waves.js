// Wave arcs: 34 small foam crests scattered over the sea.
import { arc } from '../../kinds/shapes/commands.js';
import { withAlpha } from '../../util/color.js';

export function waveArcs(rng, w, h) {
  const out = [];
  for (let i = 0; i < 34; i += 1) {
    const x = rng() * w;
    const y = rng() * h;
    const r = 4 + rng() * 3;
    out.push(arc(x, y, r, Math.PI * 1.05, Math.PI * 1.95, withAlpha('#e8fbff', 0.6), 1.6));
  }
  return out;
}
