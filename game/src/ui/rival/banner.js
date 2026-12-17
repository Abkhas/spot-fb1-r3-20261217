// The Tide Clerk banner: a 400 x 60 pill over the right panel top with the rival's name
// and action in caps, the caught-drops consequence and the live "next in 0:16" countdown.
import { RIVAL_PILL } from '../../config/panels.js';
import { C } from '../../config/palette.js';
import { THEME } from '../../config/names.js';
import { clock } from '../../util/format.js';
import { rr, tx } from '../draw.js';
import { pulseWave, pulseScale } from './pulse.js';

function clerkIcon(ctx, cx, cy) {
  ctx.beginPath();
  ctx.arc(cx, cy, 17, 0, Math.PI * 2);
  ctx.fillStyle = '#3a1420';
  ctx.fill();
  ctx.lineWidth = 2;
  ctx.strokeStyle = C.coral;
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(cx - 9, cy + 2);
  ctx.quadraticCurveTo(cx - 4, cy - 8, cx, cy + 1);
  ctx.quadraticCurveTo(cx + 4, cy + 8, cx + 9, cy - 2);
  ctx.lineWidth = 3;
  ctx.lineCap = 'round';
  ctx.strokeStyle = C.teal;
  ctx.stroke();
}

export function drawRivalBanner(ctx, app, t) {
  const s = app.session;
  const r = RIVAL_PILL;
  const wave = pulseWave(s.rivalNext, t);
  const cx = r.x + r.w / 2;
  const cy = r.y + r.h / 2;
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(pulseScale(s.rivalNext, t), pulseScale(s.rivalNext, t));
  ctx.translate(-cx, -cy);
  rr(ctx, r.x, r.y, r.w, r.h, 26, 'rgba(20,12,24,0.93)', wave > 0 ? C.coral : 'rgba(255,107,74,0.75)', 2 + wave * 1.6);
  clerkIcon(ctx, r.x + 34, cy - 2);
  tx(ctx, `${THEME.rival} ${THEME.rivalAction}`, r.x + 62, r.y + 19, 12.5, C.coral, 'left', 800);
  const next = Math.max(0, s.rivalNext);
  tx(ctx, `CAUGHT DROPS ${s.carry} · next in ${clock(next)}`, r.x + 62, r.y + 38, 11.5, next < 5 ? '#ffd0c4' : C.cream, 'left', 700);
  const barX = r.x + 62;
  const barW = r.w - 84;
  rr(ctx, barX, r.y + 49, barW, 5, 2.5, 'rgba(255,255,255,0.14)');
  const frac = Math.max(0, Math.min(1, 1 - next / s.rivalInterval));
  if (frac > 0.01) rr(ctx, barX, r.y + 49, barW * frac, 5, 2.5, wave > 0 ? C.coral : C.teal);
  ctx.restore();
}
