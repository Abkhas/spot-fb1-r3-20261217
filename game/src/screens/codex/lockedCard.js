// One locked codex card: the kind's art as a dark silhouette with a "?" and unknown
// counts until the player finds it on a plate.
import { C } from '../../config/palette.js';
import { rr, tx } from '../../ui/draw.js';
import { drawThumb } from './thumb.js';

export function drawLockedCard(ctx, kind, x, y, w, h) {
  rr(ctx, x, y, w, h, 5, '#0a1d26', 'rgba(143,179,189,0.3)', 1);
  drawThumb(ctx, kind.base, x + w * 0.5, y + 13, 0.42, 'brightness(0) opacity(0.75)');
  tx(ctx, '?', x + w / 2, y + 14, 18, C.muted, 'center', 800);
  tx(ctx, '?', x + w - 7, y + 38.5, 8, C.muted, 'right', 800);
  tx(ctx, 'LOCKED', x + 6, y + 38.5, 6.5, C.muted, 'left', 800);
}
