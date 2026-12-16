// End-of-hunt result card: cleared or timed out, slips found, rival thefts, banked
// score, best streak and time left, with the keys for next, retry, codex and atlas.
import { VIEW, MONO } from '../config/layout.js';
import { C } from '../config/palette.js';
import { comma, clock } from '../util/format.js';
import { DIFFS_PER_PLATE } from '../hunt/rules.js';
import { timeLeft } from '../hunt/session.js';
import { rr, tx } from '../ui/draw.js';

export function drawResult(ctx, app) {
  ctx.fillStyle = '#081a22';
  ctx.fillRect(0, 0, VIEW.width, VIEW.height);
  const s = app.session;
  const p = app.plate;
  rr(ctx, 172, 96, 680, 448, 14, '#0e2732', C.gold, 3);
  rr(ctx, 180, 104, 664, 432, 10, null, C.goldDark, 1.5);
  const cleared = s.cleared;
  tx(ctx, cleared ? 'CHART CLEARED' : 'THE TIDE RAN OUT', 512, 148, 32, cleared ? C.goldHi : C.coral, 'center', 800);
  tx(ctx, `PLATE ${p.number} · ${p.name.toUpperCase()} · CHART ${p.region.id} ${p.region.name.toUpperCase()}`, 512, 184, 12, C.muted, 'center', 700);
  const rows = [
    ['SLIPS FOUND', `${s.found} / ${DIFFS_PER_PLATE}`],
    ['RIVAL TOOK', String(s.taken)],
    ['BANKED SCORE', comma(s.banked)],
    ['BEST STREAK', `x${s.bestStreak}`],
    ['TIDE LEFT', clock(timeLeft(s))],
  ];
  rows.forEach(([k, v], i) => {
    const y = 236 + i * 40;
    rr(ctx, 232, y - 15, 560, 30, 6, i === 2 ? '#173a2c' : '#102c37', i === 2 ? C.green : '#234a56', 1.5);
    tx(ctx, k, 248, y, 12, C.gold, 'left', 800);
    tx(ctx, v, 776, y, 15, i === 2 ? C.green : C.cream, 'right', 800, MONO);
  });
  tx(ctx, 'ENTER · NEXT PLATE', 512, 462, 13, C.goldHi, 'center', 800);
  tx(ctx, 'R · RETRY PLATE     C · CODEX     A · ATLAS', 512, 494, 11, C.muted, 'center', 700);
  if (!cleared) tx(ctx, `Carry ${comma(s.carry)} was lost at 00:00 — bank before the tide turns.`, 512, 522, 10, C.coral, 'center', 600);
}
