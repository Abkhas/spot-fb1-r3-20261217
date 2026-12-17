// Builds one hunt's live state from a plate: its differences marked open, the tier's
// rival countdown and tide cycle, hint stock, streak, carry and the shared sounding log.
import { START_TIME, HINT_START, HINT_MAX } from '../rules.js';
import { rivalFor } from '../rival.js';
import { createTide } from '../tide.js';

export function createSession(plate, sharedLog = []) {
  const rules = plate.rules;
  return {
    plateIndex: plate.index,
    rival: rivalFor(plate.index),
    rules,
    diffs: plate.diffs.map((d, i) => ({ ...d, idx: i, state: 'open', order: 0 })),
    total: plate.diffs.length,
    found: 0,
    taken: 0,
    remaining: plate.diffs.length,
    startTime: START_TIME,
    time: 0,
    streak: 1,
    bestStreak: 1,
    carry: 0,
    banked: 0,
    armed: false,
    carriedLost: 0,
    hints: Math.min(HINT_MAX, HINT_START + rules.hintBonus),
    hintIdx: -1,
    hintUntil: 0,
    wrongMarks: [],
    rivalNext: rules.rivalInterval,
    rivalInterval: rules.rivalInterval,
    tide: createTide(rules),
    log: sharedLog,
    cleared: false,
    ended: false,
    endReason: null,
    lastEvent: null,
  };
}
