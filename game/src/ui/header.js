// Hunt header: title and plate line, differences-left counter, streak pill, UV pill and
// the named tide clock.
import { C } from '../config/palette.js';
import { HEADER_H, VIEW, MONO } from '../config/layout.js';
import { clock } from '../util/format.js';
import { rr, tx } from './draw.js';
import { DIFFS_PER_PLATE, MAX_STREAK } from '../hunt/rules.js';
import { timeLeft, uvActive } from '../hunt/session.js';

export function drawHeader(ctx, app) {
  const s = app.session;
  const p = app.plate;
  ctx.fillStyle = '#0b2530';
  ctx.fillRect(0, 0, VIEW.width, HEADER_H);
  ctx.fillStyle = C.gold;
  ctx.fillRect(0, HEADER_H - 2, VIEW.width, 2);

  tx(ctx, "THE CARTOGRAPHER'S SECOND ATLAS", 14, 20, 18, C.goldHi, 'left', 800);
  tx(ctx, `TWIN-CHART HUNT · PLATE ${p.number} · ${p.name.toUpperCase()} · CHART ${p.region.id}`, 14, 41, 11, C.muted, 'left', 600);

  tx(ctx, String(s.remaining), 436, 31, 36, s.remaining <= 3 ? C.coral : C.goldHi, 'right', 800);
  tx(ctx, 'LEFT', 446, 20, 11, C.gold, 'left', 800);
  tx(ctx, `of ${DIFFS_PER_PLATE} · ${s.found} found · ${s.taken} rival`, 446, 39, 10.5, C.cream, 'left', 600);

  const armed = s.armed;
  rr(ctx, 596, 8, 122, 42, 8, '#122c36', armed ? C.coral : C.gold, 2);
  tx(ctx, armed ? 'STREAK ×2 ARMED' : 'STREAK', 606, 19, 9.5, armed ? C.coral : C.gold, 'left', 800);
  tx(ctx, `x${s.streak * (armed ? 2 : 1)}`, 606, 39, 17, C.goldHi, 'left', 800);
  for (let i = 0; i < MAX_STREAK; i += 1) {
    ctx.beginPath();
    ctx.arc(652 + i * 7, 39, 2.6, 0, Math.PI * 2);
    ctx.fillStyle = i < s.streak ? (armed ? C.coral : C.green) : '#234a56';
    ctx.fill();
  }

  const uv = uvActive(s);
  rr(ctx, 726, 8, 116, 42, 8, uv ? '#0d3b46' : '#122c36', uv ? C.teal : C.goldDark, 2);
  tx(ctx, 'H · UV LAMP', 736, 19, 9.5, uv ? C.teal : C.gold, 'left', 800);
  if (uv) tx(ctx, `ON ${Math.ceil(s.uvUntil - s.time)}s`, 736, 39, 14, C.teal, 'left', 800);
  else tx(ctx, '-10s READY', 736, 39, 12, C.cream, 'left', 800);

  const tl = timeLeft(s);
  tx(ctx, 'TIDE CLOCK', 1010, 14, 10, C.gold, 'right', 800);
  tx(ctx, clock(tl), 1010, 38, 28, tl <= 30 ? C.coral : C.cream, 'right', 800, MONO);
}
