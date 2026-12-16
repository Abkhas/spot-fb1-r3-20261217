// BANK or CARRY decision box: two priced buttons plus the exact wrong-tap loss, the
// blind-tap expected value derived from the live constants, and what a miss costs.
import { DECISION } from '../config/layout.js';
import { C } from '../config/palette.js';
import { rr, tx } from './draw.js';
import { BTN, hover } from './buttons.js';
import {
  BASE_REWARD, WRONG_PENALTY, FIND_BONUS, DIFFS_PER_PLATE, BLIND_EV, RIVAL_INTERVAL,
} from '../hunt/rules.js';

export function drawDecision(ctx, app) {
  const s = app.session;
  const { x, y, w, h } = DECISION;
  rr(ctx, x, y, w, h, 8, '#0e2732', C.gold, 2);
  tx(ctx, 'BANK OR CARRY?', x + 8, y + 11, 10, C.gold, 'left', 800);
  tx(ctx, `carry ${s.carry}`, x + w - 8, y + 11, 10, s.carry > 0 ? C.goldHi : C.muted, 'right', 800);

  const canBank = s.carry > 0 && !s.ended;
  rr(ctx, BTN.bank.x, BTN.bank.y, BTN.bank.w, BTN.bank.h, 6, canBank ? (hover(app, BTN.bank) ? '#1d4a58' : '#143a46') : '#10242c', canBank ? C.gold : '#3a5560', 2);
  tx(ctx, `B  BANK +${s.carry}`, BTN.bank.x + BTN.bank.w / 2, BTN.bank.y + 16, 13, canBank ? C.goldHi : '#5d7a84', 'center', 800);

  const canCarry = s.carry > 0 && !s.armed && !s.ended;
  rr(ctx, BTN.carry.x, BTN.carry.y, BTN.carry.w, BTN.carry.h, 6, s.armed ? '#4a2a1c' : canCarry ? (hover(app, BTN.carry) ? '#1d4a58' : '#143a46') : '#10242c', s.armed ? C.coral : canCarry ? C.gold : '#3a5560', 2);
  tx(ctx, s.armed ? 'V  CARRY ×2 ARMED' : 'V  CARRY ×2', BTN.carry.x + BTN.carry.w / 2, BTN.carry.y + 16, 13, s.armed ? C.coral : canCarry ? C.goldHi : '#5d7a84', 'center', 800);

  const lines = [
    [`Wrong tap: -${WRONG_PENALTY}s · streak x1 · carry lost`, C.cream],
    [`Blind tap EV: (${FIND_BONUS} + ${DIFFS_PER_PLATE - 1}×-${WRONG_PENALTY})/${DIFFS_PER_PLATE} = ${BLIND_EV.toFixed(1)}s`, C.teal],
    [`BANK locks carry. CARRY arms ×2 next find.`, C.muted],
    [`Miss costs carry +${WRONG_PENALTY}s; rival takes 1 / ${RIVAL_INTERVAL}s`, C.muted],
  ];
  lines.forEach(([str, col], i) => tx(ctx, str, x + 8, y + 63 + i * 12.5, 11.5, col, 'left', 700));
}
