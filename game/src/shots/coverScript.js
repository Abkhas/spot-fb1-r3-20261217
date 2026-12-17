// Cover scene: a mid-hunt plate 1 with 5 found, 1 erased by the Tide Clerk, 8 still open,
// a wrong-tap mark, an active lantern hint, a live countdown and the tide part-way up.
import { PANEL } from '../config/panels.js';
import { HIT_RADIUS } from '../hunt/rules.js';
import { findSlip, bank, rivalTake, useHint } from '../hunt/session/index.js';

function freeSpot(s) {
  for (let gy = 60; gy <= 400; gy += 34) {
    for (let gx = 60; gx <= 400; gx += 34) {
      let ok = true;
      for (const d of s.diffs) {
        if (Math.hypot(d.x - gx, d.y - gy) < HIT_RADIUS + 26) {
          ok = false;
          break;
        }
      }
      if (ok) return { x: PANEL.leftX + gx, y: PANEL.y + gy };
    }
  }
  return { x: PANEL.leftX + 60, y: PANEL.y + 60 };
}

export function coverScript(app) {
  app.shot = 'cover';
  app.toast = null;
  const s = app.session;
  findSlip(s, 0);
  findSlip(s, 1);
  findSlip(s, 2);
  bank(s);
  findSlip(s, 3);
  rivalTake(s);
  findSlip(s, 5);
  const spot = freeSpot(s);
  s.wrongMarks.push({ x: spot.x, y: spot.y, at: s.time });
  s.tide.level = 0.36;
  s.tide.phase = 0.15;
  useHint(s);
  s.time = 47;
  s.hintUntil = s.time + 8;
  s.rivalNext = 16;
  app.toast = null;
  app.loupeOn = false;
  app.lastFind = null;
}
