// Row 3 decision card: BANK locks the carried score in at the affix multiplier.
import { C } from '../../config/palette.js';
import { PILLS } from '../buttons.js';
import { rr, tx } from '../draw.js';

export function drawBankCard(ctx, s) {
  const r = PILLS.bank;
  const canBank = s.carry > 0 && !s.ended;
  const gain = Math.round(s.carry * s.rules.bankMul);
  rr(ctx, r.x, r.y, r.w, r.h, 19, canBank ? '#1f5a3a' : 'rgba(10,34,44,0.92)', canBank ? C.green : 'rgba(126,217,87,0.4)', 2);
  tx(ctx, `B · BANK +${gain}`, r.x + r.w / 2, r.y + 12, 11.5, canBank ? C.cream : C.muted, 'center', 800);
  tx(ctx, 'SAFE · LOCKS IT IN', r.x + r.w / 2, r.y + 26, 9.5, canBank ? C.green : C.muted, 'center', 800);
}
