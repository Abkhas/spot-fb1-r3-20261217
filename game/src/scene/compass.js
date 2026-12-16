// Compass rose stamped into the top strip of every chart plate.
import { circle, poly, line, arc } from '../kinds/shapes/commands.js';

export function compassRose(cx, cy, r) {
  const out = [
    circle(cx, cy, r, 'rgba(11,37,48,0.72)', '#f6c453', 2.4),
    circle(cx, cy, r - 5, null, '#ffe9a8', 1.2),
  ];
  for (let i = 0; i < 16; i += 1) {
    const a = (i * Math.PI) / 8;
    const long = i % 4 === 0;
    const len = long ? r - 3 : i % 2 === 0 ? r * 0.66 : r * 0.42;
    const wd = long ? 0.16 : 0.1;
    const tip = [cx + Math.cos(a) * len, cy + Math.sin(a) * len];
    const l = [cx + Math.cos(a - wd) * (len * 0.28), cy + Math.sin(a - wd) * (len * 0.28)];
    const rr = [cx + Math.cos(a + wd) * (len * 0.28), cy + Math.sin(a + wd) * (len * 0.28)];
    out.push(poly([cx, cy, ...l, ...tip, ...rr], long ? '#ff6b4a' : '#ffe9a8', '#0b2530', 1));
  }
  out.push(circle(cx, cy, 3.6, '#fff3d1', '#0b2530', 1.4));
  for (let i = 0; i < 4; i += 1) {
    const a = (i * Math.PI) / 2;
    out.push(arc(cx + Math.cos(a) * (r - 8), cy + Math.sin(a) * (r - 8), 3, 0, Math.PI * 2, '#39d0d8', 1.4));
  }
  out.push(line(cx - r - 4, cy, cx - r + 2, cy, '#ffe9a8', 2));
  out.push(line(cx + r - 2, cy, cx + r + 4, cy, '#ffe9a8', 2));
  return out;
}
