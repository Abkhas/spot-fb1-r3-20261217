// Atlas audit entry point: runs every check module over the generated atlas and returns
// { ok, errors, stats }. The CLI wrapper in tools/validate-atlas.mjs prints the summary.
import { plateAt } from '../plates/plateAt.js';
import { PLATE_COUNT } from '../plates/grid.js';
import { checkScale } from './checkScale.js';
import { checkKinds } from './checkKinds.js';
import { checkTiers } from './checkTiers.js';
import { checkSets } from './checkSets.js';
import { checkRules } from './checkRules.js';
import { checkBlindEv } from './checkBlindEv.js';
import { checkNames } from './checkNames.js';
import { auditUniqueness, selfTestUniqueness } from './checkUniqueness.js';
import { checkPlates } from './checkPlates.js';
import { checkPanelHashes } from './checkPanelHashes.js';

export function runAudit({ selfTest = false, hashes = true } = {}) {
  const errors = [];
  const fail = (m) => errors.push(m);
  const stats = { diffsByTier: [], blindEv: 0 };
  checkScale(fail, stats);
  checkKinds(fail, stats);
  checkTiers(fail, stats);
  checkSets(fail, stats);
  checkRules(fail, stats);
  checkBlindEv(fail, stats);
  checkNames(fail, stats);

  let selfTestMsg = null;
  if (selfTest) selfTestMsg = selfTestUniqueness(plateAt, fail);

  const plates = [];
  for (let i = 0; i < PLATE_COUNT; i += 1) plates.push(plateAt(i));
  auditUniqueness(plates, fail, stats, false);
  checkPlates(plates, fail, stats);
  if (hashes) checkPanelHashes(plates, fail, stats);
  else stats.uniqueBasePanels = stats.uniqueChangedPanels = 0;
  return { ok: errors.length === 0, errors, stats, selfTestMsg };
}
