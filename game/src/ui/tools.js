// Tool pills in the footer: UV lamp, loupe, codex and atlas, with their key and price.
import { C } from '../config/palette.js';
import { rr, tx } from './draw.js';
import { TOOLS, hover } from './buttons.js';
import { uvActive } from '../hunt/session.js';

export function drawTools(ctx, app) {
  const s = app.session;
  for (const t of TOOLS) {
    const active = (t.id === 'loupe' && app.loupeOn) || (t.id === 'uv' && uvActive(s));
    const hov = hover(app, t);
    rr(ctx, t.x, t.y, t.w, t.h, 7, active ? '#1d4a58' : hov ? '#163844' : '#122c36', active ? C.teal : hov ? C.goldHi : C.goldDark, 2);
    tx(ctx, t.label, t.x + t.w / 2, t.y + 16, 9.5, active ? C.teal : C.goldHi, 'center', 800);
  }
}
