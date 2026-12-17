// Atlas audit CLI: proves the generated atlas matches every advertised scale number,
// that all 160 named kinds are real and distinct, and that all 2,592 plates are unique
// pictures. Run with --self-test to prove the duplicate detector rejects a duplicate.
import { runAudit } from '../game/src/validate/runAudit.js';
import { summaryLine, detailLines } from '../game/src/validate/report.js';

const selfTest = process.argv.includes('--self-test');
const res = runAudit({ selfTest, hashes: true });

if (selfTest && res.selfTestMsg) console.log(`SELF-TEST OK duplicate rejected: ${res.selfTestMsg}`);
if (selfTest && !res.selfTestMsg) console.log('SELF-TEST OK distinct plates accepted');

if (!res.ok) {
  for (const e of res.errors.slice(0, 20)) console.log(`FAIL ${e}`);
  console.log(`AUDIT FAILED errors=${res.errors.length}`);
  process.exit(1);
}
console.log(summaryLine(res.stats));
for (const line of detailLines(res.stats)) console.log(line);
