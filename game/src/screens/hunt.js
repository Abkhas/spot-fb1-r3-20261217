// The hunt screen: two cached chart panels, the tide overlay with drowned patches on
// the right copy, markers, rival banner, header, footer, toast and the loupe.
import { VIEW } from '../config/view.js';
import { PANEL } from '../config/panels.js';
import { C } from '../config/palette.js';
import { getPanelCanvas } from '../scene/panelCache.js';
import { patchDrowned } from '../scene/drownedPatch.js';
import { drawWater } from '../scene/tideWater.js';
import { drawTideLine } from '../scene/tideLine.js';
import { drawTideGauge } from '../scene/tideGauge.js';
import { isDrowned } from '../hunt/tide.js';
import { drawHeader } from '../ui/header/index.js';
import { drawFooter } from '../ui/footer/index.js';
import { drawMarkers } from '../ui/markers/index.js';
import { drawRivalBanner } from '../ui/rival/index.js';
import { drawToast } from '../ui/toast.js';
import { drawLoupe } from '../ui/loupe/index.js';

function drawLeftPanel(ctx, app) {
  const canvas = getPanelCanvas(app.plate, 'left');
  ctx.drawImage(canvas, PANEL.leftX, PANEL.y, PANEL.w, PANEL.h);
}

function drawRightPanel(ctx, app, t) {
  const s = app.session;
  const canvas = getPanelCanvas(app.plate, 'right');
  ctx.save();
  ctx.translate(PANEL.rightX, PANEL.y);
  ctx.drawImage(canvas, 0, 0, PANEL.w, PANEL.h);
  const drowned = s.diffs.filter((d) => d.state === 'open' && isDrowned(d, s.tide));
  patchDrowned(ctx, drowned);
  drawWater(ctx, s.tide, t);
  drawTideLine(ctx, s.tide);
  drawTideGauge(ctx, s.tide);
  ctx.restore();
}

export function drawHunt(ctx, app, t) {
  ctx.fillStyle = C.black;
  ctx.fillRect(0, 0, VIEW.width, VIEW.height);
  drawLeftPanel(ctx, app);
  drawRightPanel(ctx, app, t);
  drawMarkers(ctx, app, t);
  drawRivalBanner(ctx, app, t);
  drawHeader(ctx, app);
  drawFooter(ctx, app);
  drawToast(ctx, app);
  drawLoupe(ctx, app, t);
}
