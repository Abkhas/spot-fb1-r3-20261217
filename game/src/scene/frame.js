// Double gold frame with coral corner diamonds, drawn last on every panel.
import { rrect, poly, circle } from '../kinds/shapes/commands.js';

export function frameCmds(w, h) {
  const out = [
    rrect(3, 3, w - 6, h - 6, 5, null, '#f6c453', 6),
    rrect(10, 10, w - 20, h - 20, 3, null, '#0b2530', 2),
    rrect(14, 14, w - 28, h - 28, 2, null, '#ffe9a8', 3),
  ];
  const corners = [[16, 16], [w - 16, 16], [16, h - 16], [w - 16, h - 16]];
  for (const [x, y] of corners) {
    out.push(poly([x, y - 9, x + 9, y, x, y + 9, x - 9, y], '#ff6b4a', '#0b2530', 1.6));
    out.push(circle(x, y, 2.6, '#ffe9a8'));
  }
  const mids = [[w / 2, 9], [w / 2, h - 9], [9, h / 2], [w - 9, h / 2]];
  for (const [x, y] of mids) {
    out.push(poly([x, y - 6, x + 6, y, x, y + 6, x - 6, y], '#f6c453', '#0b2530', 1.4));
  }
  return out;
}
