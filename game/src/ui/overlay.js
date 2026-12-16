// Transient toast line shown over the bottom of the panels after a find, wrong tap,
// rival theft, bank, carry or UV use.
import { VIEW } from '../config/layout.js';
import { rr, tx, measure } from './draw.js';

export function drawToast(ctx, app) {
  const t = app.toast;
  if (!t) return;
  const wd = Math.min(560, measure(ctx, t.text, 12, 800) + 36);
  const x = VIEW.width / 2 - wd / 2;
  const y = 486;
  rr(ctx, x, y, wd, 26, 13, 'rgba(8,26,34,0.95)', t.color, 2);
  tx(ctx, t.text, VIEW.width / 2, y + 13.5, 12, t.color, 'center', 800);
}
