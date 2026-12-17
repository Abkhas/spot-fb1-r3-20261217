// Hunt header: dark bar with gold rule, title, plate name, named timer, score and streak.
import { VIEW, HEADER_H } from '../../config/view.js';
import { C } from '../../config/palette.js';
import { drawTitle } from './title.js';
import { drawPlateName } from './plateName.js';
import { drawTimer } from './timer.js';
import { drawScore } from './score.js';

export function drawHeader(ctx, app) {
  ctx.fillStyle = '#0b2530';
  ctx.fillRect(0, 0, VIEW.width, HEADER_H);
  ctx.fillStyle = C.gold;
  ctx.fillRect(0, HEADER_H - 2, VIEW.width, 2);
  drawTitle(ctx, app.plate);
  drawPlateName(ctx, app.plate);
  drawTimer(ctx, app.session);
  drawScore(ctx, app.session);
}
