// Atlas bottom strip: controls hint, cleared / star / streak / banked totals and the
// RESET pill that wipes saved progress.
import { VIEW } from '../../config/view.js';
import { C } from '../../config/palette.js';
import { comma } from '../../util/format.js';
import { SCALE } from '../../config/scale.js';
import { KEY_HELP } from '../../config/keys.js';
import { rr, tx } from '../../ui/draw.js';
import { RESET_BUTTON } from './layout.js';

function totals(progress) {
  const plates = (progress && progress.plates) || {};
  let cleared = 0;
  let stars = 0;
  for (const key of Object.keys(plates)) {
    const rec = plates[key];
    if (rec && rec.stars > 0) {
      cleared += 1;
      stars += rec.stars;
    }
  }
  return { cleared, stars };
}

export function drawAtlasFooter(ctx, progress) {
  ctx.fillStyle = '#0b2530';
  ctx.fillRect(0, 598, VIEW.width, 42);
  ctx.fillStyle = C.gold;
  ctx.fillRect(0, 598, VIEW.width, 2);
  tx(ctx, KEY_HELP.atlas, 16, 620, 11, C.cream, 'left', 700);
  const t = totals(progress);
  const best = (progress && progress.bestStreak) || 1;
  const banked = (progress && progress.bankedTotal) || 0;
  tx(ctx, `CLEARED ${comma(t.cleared)} / ${comma(SCALE.plates)} · ★ ${comma(t.stars)} · BEST STREAK ×${best} · BANKED ${comma(banked)}`, 640, 620, 11, C.goldHi, 'center', 800);

  const b = RESET_BUTTON;
  rr(ctx, b.x, b.y, b.w, b.h, 13, '#3a1614', C.red, 1.6);
  tx(ctx, 'RESET', b.x + b.w / 2, b.y + 17.5, 11, C.cream, 'center', 800);
}
