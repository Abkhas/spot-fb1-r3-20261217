// Hunt footer: dark band with a gold top rule, then the sounding log row, the medallion
// strip with hero counter and scale block, and the tool pills with the BANK / CARRY cards.
import { VIEW, FOOTER_Y, FOOTER_H } from '../../config/view.js';
import { C } from '../../config/palette.js';
import { drawLog } from './log.js';
import { drawMedallions } from './medallions.js';
import { drawHeroCounter } from './heroCounter.js';
import { drawScaleBlock } from './scaleBlock.js';
import { drawToolPills } from './toolPills.js';
import { drawDecisionCards } from './decisionCards.js';

export function drawFooter(ctx, app) {
  ctx.fillStyle = '#0b2530';
  ctx.fillRect(0, FOOTER_Y, VIEW.width, FOOTER_H);
  ctx.fillStyle = C.gold;
  ctx.fillRect(0, FOOTER_Y, VIEW.width, 2);
  ctx.fillStyle = 'rgba(246,196,83,0.25)';
  ctx.fillRect(0, 552, VIEW.width, 1);
  ctx.fillRect(0, 600, VIEW.width, 1);
  drawLog(ctx, app.session);
  drawMedallions(ctx, app.session);
  drawHeroCounter(ctx, app.session);
  drawScaleBlock(ctx, app.plate);
  drawToolPills(ctx, app);
  drawDecisionCards(ctx, app.session);
}
