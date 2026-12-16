// Footer bar: the atlas scale counter, the BANK/CARRY decision box and the slip log with
// its tool pills.
import { FOOTER_Y, FOOTER_H, VIEW } from '../config/layout.js';
import { C } from '../config/palette.js';
import { drawScaleCounter } from './scale-counter.js';
import { drawDecision } from './decision.js';
import { drawSlipLog } from './slip-log.js';
import { drawTools } from './tools.js';

export function drawFooter(ctx, app) {
  ctx.fillStyle = '#0b2530';
  ctx.fillRect(0, FOOTER_Y, VIEW.width, FOOTER_H);
  ctx.fillStyle = C.gold;
  ctx.fillRect(0, FOOTER_Y, VIEW.width, 2);
  drawScaleCounter(ctx);
  drawDecision(ctx, app);
  drawSlipLog(ctx, app);
  drawTools(ctx, app);
}
