// Hit testing: which panel a pointer is over and which open slip (if any) it lands on.
// Drowned slips are still returned, flagged, so the engine can refuse without penalty.
import { PANEL } from '../config/panels.js';
import { HIT_RADIUS } from './rules.js';
import { isDrowned } from './tide.js';

export function panelAt(x, y) {
  if (y < PANEL.y || y > PANEL.y + PANEL.h) return null;
  if (x >= PANEL.leftX && x <= PANEL.leftX + PANEL.w) return 'left';
  if (x >= PANEL.rightX && x <= PANEL.rightX + PANEL.w) return 'right';
  return null;
}

export function probe(s, sx, sy, panelX) {
  const lx = sx - panelX;
  const ly = sy - PANEL.y;
  if (lx < 0 || ly < 0 || lx > PANEL.w || ly > PANEL.h) return { idx: -1, drowned: false };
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
  if (best < 0) return { idx: -1, drowned: false };
  return { idx: best, drowned: isDrowned(s.diffs[best], s.tide) };
}
