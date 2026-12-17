// Row 2 left: a strip of nine 36 px medallions. Found slips show their kind icon and a
// short label, the erased slip shows a dashed red cross, and open slips show "?".
import { C } from '../../config/palette.js';
import { MEDALLIONS } from '../../config/panels.js';
import { rr, tx } from '../draw.js';
import { drawMedallionIcon } from './medallionIcon.js';

function shortLabel(label) {
  const w = String(label).split(' ')[0];
  return w.length > 7 ? `${w.slice(0, 6)}…` : w;
}

function slotsFor(s) {
  const found = s.diffs.filter((d) => d.state === 'found').sort((a, b) => a.order - b.order);
  const rival = s.diffs.filter((d) => d.state === 'rival');
  const out = [];
  for (const d of found) out.push({ d, state: 'found' });
  for (const d of rival) out.push({ d, state: 'rival' });
  while (out.length < MEDALLIONS.count) out.push(null);
  return out.slice(0, MEDALLIONS.count);
}

export function drawMedallions(ctx, s) {
  const { x, y, size, gap, count } = MEDALLIONS;
  const slots = slotsFor(s);
  for (let i = 0; i < count; i += 1) {
    const mx = x + i * (size + gap);
    const cx = mx + size / 2;
    const cy = y + size / 2 - 3;
    const slot = slots[i];
    if (!slot) {
      rr(ctx, mx, y, size, size, 9, 'rgba(6,18,24,0.7)', 'rgba(246,196,83,0.45)', 1.4);
      tx(ctx, '?', cx, cy, 18, C.muted, 'center', 800);
      continue;
    }
    if (slot.state === 'found') {
      rr(ctx, mx, y, size, size, 9, C.paper, C.gold, 2.2);
      drawMedallionIcon(ctx, slot.d.id, cx, cy - 2, 0.36);
      tx(ctx, shortLabel(slot.d.label), cx, y + size - 4.5, 7.5, '#0b2530', 'center', 800);
    } else {
      rr(ctx, mx, y, size, size, 9, 'rgba(70,16,16,0.85)', C.red, 2);
      ctx.save();
      ctx.setLineDash([4, 3]);
      rr(ctx, mx + 2, y + 2, size - 4, size - 4, 7, null, C.red, 1.4);
      ctx.restore();
      tx(ctx, '×', cx, cy - 1, 20, C.red, 'center', 800);
      tx(ctx, 'ERASED', cx, y + size - 4.5, 7, C.red, 'center', 800);
    }
  }
}
