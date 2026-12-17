// Loupe window geometry: a 190 x 156 rounded window that follows the cursor over either
// panel and stays inside the play area.
import { clamp } from '../../util/math.js';

export const LOUPE_W = 190;
export const LOUPE_H = 156;

export function loupeRect(mouse) {
  const x = clamp(mouse.x + 24, 6, 1024 - LOUPE_W - 6);
  const y = clamp(mouse.y - LOUPE_H - 20, 62, 520 - LOUPE_H - 4);
  return { x, y, w: LOUPE_W, h: LOUPE_H };
}
