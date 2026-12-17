// Codex screen: cached 16 x 10 grid of all 160 kinds, header with the giant count, and
// the detail strip for the selected card.
import { VIEW } from '../../config/view.js';
import { C } from '../../config/palette.js';
import { getCodexCanvas } from './cache.js';
import { drawCodexHeader } from './header.js';
import { drawCodexDetail } from './detail.js';

export function drawCodex(ctx, app) {
  ctx.fillStyle = C.black;
  ctx.fillRect(0, 0, VIEW.width, VIEW.height);
  ctx.drawImage(getCodexCanvas(app.progress), 0, 0, VIEW.width, VIEW.height);
  drawCodexHeader(ctx, app.progress);
  drawCodexDetail(ctx, app);
}
