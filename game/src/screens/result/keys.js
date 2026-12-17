// Result card key legend: Enter next plate, R retry, K codex, A atlas, plus the carried
// versus banked reminder.
import { C } from '../../config/palette.js';
import { KEY_HELP } from '../../config/keys.js';
import { tx } from '../../ui/draw.js';

export function drawResultKeys(ctx) {
  tx(ctx, KEY_HELP.result, 512, 548, 12, C.cream, 'center', 800);
  tx(ctx, 'STREAK LADDER ×1 → ×2 → ×3 → ×5 · FIND +2s · BANK locks the carry in · CARRY doubles it and risks it to the Tide Clerk.', 512, 572, 11, C.muted, 'center', 700);
}
