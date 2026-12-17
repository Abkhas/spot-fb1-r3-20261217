// Row 3 decision card: CARRY doubles the carried score at once and puts the doubled sum
// at risk — a wrong tap or a Tide Clerk steal drops all of it.
import { C } from '../../config/palette.js';
import { PILLS } from '../buttons.js';
import { rr, tx } from '../draw.js';

export function drawCarryCard(ctx, s) {
  const r = PILLS.carry;
  const canCarry = s.carry > 0 && !s.armed && !s.ended;
  const fill = s.armed ? '#6a2a1c' : canCarry ? '#5a3a12' : 'rgba(10,34,44,0.92)';
  const edge = s.armed ? C.coral : canCarry ? C.gold : 'rgba(246,196,83,0.4)';
  rr(ctx, r.x, r.y, r.w, r.h, 19, fill, edge, 2);
  if (s.armed) {
    tx(ctx, 'C · CARRY ARMED ×2', r.x + r.w / 2, r.y + 12, 11.5, C.goldHi, 'center', 800);
    tx(ctx, `CAUGHT DROPS ${s.carry}`, r.x + r.w / 2, r.y + 26, 10.5, C.coral, 'center', 800);
  } else {
    const doubled = s.carry * 2;
    tx(ctx, `C · CARRY +${doubled}`, r.x + r.w / 2, r.y + 12, 11.5, canCarry ? C.goldHi : C.muted, 'center', 800);
    tx(ctx, `CAUGHT DROPS ${doubled}`, r.x + r.w / 2, r.y + 26, 10.5, canCarry ? C.coral : C.muted, 'center', 800);
  }
}
