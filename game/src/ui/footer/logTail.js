// Picks the tail of the shared sounding log that fits on one footer line, keeping at
// least four entries and never more than seven.
import { measure } from '../draw.js';

export const LOG_COLORS = {
  find: '#7ed957',
  rival: '#ff6b4a',
  wrong: '#ff6b4a',
  bank: '#f6c453',
  carry: '#ffe9a8',
  hint: '#39d0d8',
};

export function pickLogTail(ctx, entries, maxW) {
  const sepW = measure(ctx, ' · ', 12.5, 700);
  const picked = [];
  let w = 0;
  for (let i = entries.length - 1; i >= 0 && picked.length < 7; i -= 1) {
    const e = entries[i];
    const ew = measure(ctx, e.text, 12.5, 700);
    const add = ew + (picked.length ? sepW : 0);
    if (w + add > maxW && picked.length >= 4) break;
    picked.unshift({ ...e, w: ew });
    w += add;
  }
  return picked;
}
