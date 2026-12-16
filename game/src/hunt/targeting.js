// Hit testing: which panel a pointer is over and whether it lands on an unfound slip.
import { PANEL } from '../config/layout.js';
import { HIT_RADIUS } from './rules.js';

export function panelAt(x, y) {
  if (y < PANEL.y || y > PANEL.y + PANEL.h) return null;
  if (x >= PANEL.leftX && x <= PANEL.leftX + PANEL.w) return 'left';
  if (x >= PANEL.rightX && x <= PANEL.rightX + PANEL.w) return 'right';
  return null;
}

export function hitTest(plate, s, sx, sy, panelX) {
  const lx = sx - panelX;
  const ly = sy - PANEL.y;
  if (lx < 0 || ly < 0 || lx > PANEL.w || ly > PANEL.h) return -1;
  let best = -1;
  let bestD = HIT_RADIUS * HIT_RADIUS;
  for (const d of s.diffs) {
    if (d.state !== 'open') continue;
    const dx = lx - d.x;
    const dy = ly - d.y;
    const dd = dx * dx + dy * dy;
    if (dd <= bestD) {
      bestD = dd;
      best = d.idx;
    }
  }
  return best;
}
