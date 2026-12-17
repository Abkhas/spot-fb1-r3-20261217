// Every slip on the plate, named by kind: found slips in green with their ring number,
// erased slips in red, and slips left open in muted grey. Two columns.
import { C } from '../../config/palette.js';
import { tx } from '../../ui/draw.js';

function rowColor(state) {
  if (state === 'found') return C.green;
  if (state === 'rival') return C.red;
  return C.muted;
}

export function drawResultSlips(ctx, s) {
  tx(ctx, 'EVERY SLIP ON THIS PLATE, NAMED BY KIND', 140, 264, 11, C.goldHi, 'left', 800);
  const rows = s.diffs.map((d) => {
    const tag = d.state === 'found' ? `${d.order}.` : d.state === 'rival' ? '×' : '·';
    const note = d.state === 'found' ? 'found' : d.state === 'rival' ? 'erased by Tide Clerk' : 'left open';
    return { tag, note, d };
  });
  const half = Math.ceil(rows.length / 2);
  for (let i = 0; i < rows.length; i += 1) {
    const col = i < half ? 0 : 1;
    const row = i < half ? i : i - half;
    const x = 140 + col * 382;
    const y = 288 + row * 23;
    const r = rows[i];
    const color = rowColor(r.d.state);
    tx(ctx, r.tag, x, y, 12, color, 'left', 800);
    tx(ctx, `${r.d.label} — ${r.note}`, x + 24, y, 12, color, 'left', 700);
  }
}
