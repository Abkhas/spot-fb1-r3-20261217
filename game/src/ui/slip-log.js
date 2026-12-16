// Slip log: the last six events, each naming its slip exactly ("harbour buoys 3 -> 2").
// Slips the rival removed stay in the log, struck through in coral.
import { LOG, MONO } from '../config/layout.js';
import { C } from '../config/palette.js';
import { rr, tx, measure } from './draw.js';

const COLORS = {
  find: '#b8f08a',
  rival: C.coral,
  wrong: '#ff8f7a',
  bank: C.gold,
  carry: C.goldHi,
  uv: C.teal,
};

export function drawSlipLog(ctx, app) {
  const s = app.session;
  const { x, y, w, h } = LOG;
  rr(ctx, x, y, w, h, 8, '#0e2732', C.gold, 2);
  tx(ctx, 'SLIP LOG', x + 8, y + 11, 10, C.gold, 'left', 800);
  tx(ctx, `${s.found} found · ${s.taken} rival`, x + w - 8, y + 11, 9.5, C.muted, 'right', 600);
  const entries = s.log.slice(-6);
  entries.forEach((e, i) => {
    const ex = x + 8 + (i < 3 ? 0 : 152);
    const ey = y + 27 + (i % 3) * 15;
    const col = COLORS[e.kind] || C.cream;
    ctx.beginPath();
    ctx.arc(ex + 4, ey, 3, 0, Math.PI * 2);
    ctx.fillStyle = col;
    ctx.fill();
    let fs = 11;
    while (fs > 8 && measure(ctx, e.text, fs, 700, MONO) > 138) fs -= 0.5;
    tx(ctx, e.text, ex + 11, ey, fs, col, 'left', 700, MONO);
    if (e.struck) {
      const wd = measure(ctx, e.text, fs, 700, MONO);
      ctx.fillStyle = C.coral;
      ctx.fillRect(ex + 10, ey - 0.8, wd + 2, 1.8);
    }
  });
}
