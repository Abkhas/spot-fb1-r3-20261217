// Codex header: giant count in theme words, the codex name, scale totals and the
// unlocked counter.
import { VIEW } from '../../config/view.js';
import { C } from '../../config/palette.js';
import { SERIF } from '../../config/fonts.js';
import { THEME } from '../../config/names.js';
import { SCALE } from '../../config/scale.js';
import { KEY_HELP } from '../../config/keys.js';
import { FAMILIES } from '../../config/families.js';
import { comma } from '../../util/format.js';
import { unlockedKindCount } from '../../state/selectors.js';
import { tx } from '../../ui/draw.js';

export function drawCodexHeader(ctx, progress) {
  ctx.fillStyle = '#0b2530';
  ctx.fillRect(0, 0, VIEW.width, 86);
  ctx.fillStyle = C.gold;
  ctx.fillRect(0, 84, VIEW.width, 2);
  tx(ctx, THEME.codexHead, 16, 34, 34, C.goldHi, 'left', 800, SERIF);
  const sub = `${THEME.codex} · ${SCALE.kinds} kinds · ${FAMILIES.length} families · ${comma(SCALE.differences)} differences in the atlas`;
  tx(ctx, sub, 16, 66, 12, C.cream, 'left', 700);
  const unlocked = unlockedKindCount(progress);
  tx(ctx, `${unlocked} / ${SCALE.kinds} UNLOCKED`, 1008, 34, 15, unlocked >= SCALE.kinds ? C.green : C.teal, 'right', 800);
  tx(ctx, KEY_HELP.codex, 1008, 64, 11, C.muted, 'right', 700);
  tx(ctx, 'HINTS: 3 TO START · -10s EACH · BANK RESTOCKS +1 · MAX 5', 16, 80, 10, C.muted, 'left', 700);
}
