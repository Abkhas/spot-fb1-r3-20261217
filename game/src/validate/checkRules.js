// Rule check: the streak ladder, hint stock and cost, wrong-tap penalty and find bonus
// behind the printed HUD numbers.
import { START_TIME, WRONG_PENALTY, FIND_BONUS, HINT_COST, HINT_DURATION, HINT_START, HINT_MAX, BASE_REWARD, RIVAL_WAIT, LOUPE_ZOOM, HIT_RADIUS } from '../hunt/rules.js';
import { streakMult, nextStreak } from '../hunt/streak.js';

export function checkRules(fail, stats) {
  const ladder = [1, 2, 3, 5];
  for (let i = 0; i < ladder.length; i += 1) {
    if (streakMult(i + 1) !== ladder[i]) fail(`streak mult ${i + 1} != ${ladder[i]}`);
  }
  if (nextStreak(4) !== 4) fail('streak exceeds cap');
  if (WRONG_PENALTY !== 5) fail(`wrong penalty ${WRONG_PENALTY} != 5`);
  if (FIND_BONUS !== 2) fail(`find bonus ${FIND_BONUS} != 2`);
  if (HINT_COST !== 10) fail(`hint cost ${HINT_COST} != 10`);
  if (HINT_DURATION !== 8) fail(`hint duration ${HINT_DURATION} != 8`);
  if (!(HINT_START > 0 && HINT_MAX >= HINT_START)) fail('hint stock invalid');
  if (BASE_REWARD !== 120) fail(`base reward ${BASE_REWARD} != 120`);
  if (RIVAL_WAIT <= 0) fail('rival wait invalid');
  if (Math.abs(LOUPE_ZOOM - 2.2) > 1e-9) fail(`loupe zoom ${LOUPE_ZOOM} != 2.2`);
  if (HIT_RADIUS <= 0) fail('hit radius invalid');
  stats.startTime = START_TIME;
}
