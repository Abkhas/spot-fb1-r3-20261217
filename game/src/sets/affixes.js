// Chart affixes: one per set, each changing a rule rather than just the scenery. Every
// affix states its rule in a short line printed in the atlas and on the codex footer.
// Each affix lives in its own module under sets/affix/.
import slack from './affix/slack.js';
import spring from './affix/spring.js';
import eclipse from './affix/eclipse.js';
import ledger from './affix/ledger.js';
import fairLantern from './affix/fairLantern.js';
import neap from './affix/neap.js';
import gildedCount from './affix/gildedCount.js';
import gildedMirror from './affix/gildedMirror.js';

export const AFFIXES = {
  slack,
  spring,
  eclipse,
  ledger,
  'fair-lantern': fairLantern,
  neap,
  'gilded-count': gildedCount,
  'gilded-mirror': gildedMirror,
};

export const AFFIX_LIST = Object.values(AFFIXES);
