// Row 3 left: three tool pills — the lantern hint with its -10s price and stock, the
// 2.2x loupe, and the miss pill printing the blind-tap EV.
import { C } from '../../config/palette.js';
import { PILLS } from '../buttons.js';
import { rr, tx } from '../draw.js';
import { blindEvText } from '../../hunt/blindEv.js';
import { HINT_COST, LOUPE_ZOOM } from '../../hunt/rules.js';

function pill(ctx, r, active, dim) {
  rr(ctx, r.x, r.y, r.w, r.h, 19, active ? '#1c4a58' : 'rgba(10,34,44,0.92)', active ? C.goldHi : C.gold, 1.8);
  if (dim) rr(ctx, r.x, r.y, r.w, r.h, 19, 'rgba(6,18,24,0.45)');
}

export function drawToolPills(ctx, app) {
  const s = app.session;
  const hint = PILLS.hint;
  pill(ctx, hint, false, s.hints <= 0);
  tx(ctx, 'H · LANTERN HINT', hint.x + hint.w / 2, hint.y + 12, 10.5, s.hints > 0 ? C.goldHi : C.muted, 'center', 800);
  tx(ctx, s.hints > 0 ? `-${HINT_COST}s · ×${s.hints} LEFT` : 'EMPTY · BANK RESTOCKS', hint.x + hint.w / 2, hint.y + 26, 11, s.hints > 0 ? C.coral : C.red, 'center', 800);

  const loupe = PILLS.loupe;
  pill(ctx, loupe, app.loupeOn, false);
  tx(ctx, 'Z · LOUPE', loupe.x + loupe.w / 2, loupe.y + 12, 10.5, C.goldHi, 'center', 800);
  tx(ctx, app.loupeOn ? `ON · ${LOUPE_ZOOM}x` : `${LOUPE_ZOOM}x`, loupe.x + loupe.w / 2, loupe.y + 26, 11, app.loupeOn ? C.goldHi : C.teal, 'center', 800);

  const miss = PILLS.miss;
  pill(ctx, miss, false, false);
  tx(ctx, 'MISS -5s · STREAK BREAKS', miss.x + miss.w / 2, miss.y + 12, 10, C.cream, 'center', 800);
  tx(ctx, blindEvText(s.total), miss.x + miss.w / 2, miss.y + 26, 10, C.coral, 'center', 800);
}
