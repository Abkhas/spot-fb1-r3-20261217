// In-game validator: runs the cheap checks plus one plate per set at boot and prints the
// same "AUDIT OK" line the CLI prints, so the browser console proves the loaded atlas.
import { SCALE } from '../config/scale.js';
import { PLATE_COUNT } from '../plates/grid.js';
import { plateAt } from '../plates/plateAt.js';
import { composePanel } from '../scene/composePanel.js';
import { hashCommands } from '../util/hash.js';
import { checkScale } from './checkScale.js';
import { checkKinds } from './checkKinds.js';
import { checkTiers } from './checkTiers.js';
import { checkSets } from './checkSets.js';
import { checkRules } from './checkRules.js';
import { checkBlindEv } from './checkBlindEv.js';
import { checkNames } from './checkNames.js';
import { auditUniqueness } from './checkUniqueness.js';
import { checkPlates } from './checkPlates.js';
import { summaryLine } from './report.js';

let done = false;

export function runRuntimeAudit() {
  if (done) return null;
  done = true;
  try {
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
    const sample = [];
    for (let s = 0; s < SCALE.sets; s += 1) {
      sample.push(plateAt(s * SCALE.platesPerSet));
      sample.push(plateAt(s * SCALE.platesPerSet + SCALE.platesPerSet - 1));
    }
    auditUniqueness(sample, fail, stats, true);
    checkPlates(sample, fail, stats);
    for (const p of sample) {
      if (hashCommands(composePanel(p, 'left')) === hashCommands(composePanel(p, 'right'))) {
        fail(`plate ${p.index} base and changed panels are identical`);
      }
    }
    stats.plates = PLATE_COUNT;
    stats.differences = SCALE.differences;
    if (errors.length) {
      console.error(`AUDIT FAILED ${errors.slice(0, 3).join(' | ')}`);
      return { ok: false, errors };
    }
    console.log(`${summaryLine(stats)} (runtime sample ${sample.length} plates)`);
    return { ok: true, errors };
  } catch (err) {
    console.error(`AUDIT ERROR ${err && err.message}`);
    return null;
  }
}
