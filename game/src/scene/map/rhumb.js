// Rhumb lines: two 16-point compass hubs with rays across the whole panel.
import { line, circle } from '../../kinds/shapes/commands.js';
import { withAlpha } from '../../util/color.js';

export function rhumbLines() {
  const out = [];
  const hubs = [[150, 190], [310, 300]];
  for (const [hx, hy] of hubs) {
    for (let i = 0; i < 16; i += 1) {
      const a = (i * Math.PI) / 8 + 0.1;
      out.push(line(hx, hy, hx + Math.cos(a) * 620, hy + Math.sin(a) * 620, withAlpha('#fff3d1', 0.2), 1));
    }
    out.push(circle(hx, hy, 4, '#ffe9a8', '#0b2530', 1.2));
  }
  return out;
}
