// Result screen: dark backdrop, result card, stars, four stat boxes, every slip named
// by kind, and the key legend.
import { drawResultModal } from './modal.js';
import { drawResultStars } from './stars.js';
import { drawResultStats } from './stats.js';
import { drawResultSlips } from './slips.js';
import { drawResultKeys } from './keys.js';
import { winStats } from '../../hunt/winStats.js';

export function drawResult(ctx, app) {
  const s = app.session;
  const st = winStats(s);
  drawResultModal(ctx, app);
  drawResultStars(ctx, st.stars);
  drawResultStats(ctx, st);
  drawResultSlips(ctx, s);
  drawResultKeys(ctx);
}
