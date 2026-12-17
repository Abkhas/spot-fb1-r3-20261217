// Draws every hunt marker on top of the panels: found gold rings on both panels, the
// rival's dashed ring, active hint circle, and red x marks for wrong taps.
import { PANEL } from '../../config/panels.js';
import { hintActive } from '../../hunt/session/index.js';
import { drawFoundRing } from './foundRing.js';
import { drawRivalRing } from './rivalRing.js';
import { drawHintRing } from './hintRing.js';
import { drawWrongMark } from './wrongMark.js';

export function drawSideMarkers(ctx, s, side, ox, oy, t) {
  for (const d of s.diffs) {
    if (d.state === 'found') drawFoundRing(ctx, ox + d.x, oy + d.y, d.order);
    else if (d.state === 'rival') drawRivalRing(ctx, ox + d.x, oy + d.y);
  }
  if (hintActive(s) && s.hintIdx >= 0) {
    const h = s.diffs[s.hintIdx];
    if (h && h.state === 'open') drawHintRing(ctx, ox + h.x, oy + h.y, t);
  }
}

export function drawMarkers(ctx, app, t) {
  const s = app.session;
  drawSideMarkers(ctx, s, 'left', PANEL.leftX, PANEL.y, t);
  drawSideMarkers(ctx, s, 'right', PANEL.rightX, PANEL.y, t);
  for (const m of s.wrongMarks) drawWrongMark(ctx, m.x, m.y);
}
