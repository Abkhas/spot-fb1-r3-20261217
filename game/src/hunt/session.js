// One hunt's live state and every rule transition: ticking clock, rival theft, finds,
// wrong taps, BANK, CARRY and the UV lamp. Pure functions over a session object.
import {
  START_TIME, RIVAL_INTERVAL, MAX_STREAK, BASE_REWARD, FIND_BONUS, WRONG_PENALTY,
  UV_COST, UV_DURATION, DIFFS_PER_PLATE,
} from './rules.js';
import { rivalFor } from './rivals.js';

export function slipText(d) {
  return `${d.label} ${d.from} -> ${d.to}`;
}

export function timeLeft(s) {
  return Math.max(0, START_TIME - s.time);
}

export function uvActive(s) {
  return s.time < s.uvUntil;
}

export function createSession(plate) {
  return {
    plateIndex: plate.index,
    rival: rivalFor(plate.index),
    diffs: plate.diffs.map((d, i) => ({ ...d, idx: i, state: 'open', order: 0 })),
    found: 0,
    taken: 0,
    remaining: DIFFS_PER_PLATE,
    time: 0,
    streak: 1,
    bestStreak: 1,
    carry: 0,
    banked: 0,
    armed: false,
    uvUntil: 0,
    rivalNext: RIVAL_INTERVAL,
    log: [],
    cleared: false,
    ended: false,
    lastEvent: null,
  };
}

function pushLog(s, text, kind, struck = false) {
  s.log.push({ text, kind, struck });
  if (s.log.length > 24) s.log.shift();
}

function endByTime(s) {
  s.ended = true;
  s.cleared = false;
  s.lastEvent = { type: 'timeout' };
}

export function rivalTake(s) {
  s.rivalNext = RIVAL_INTERVAL;
  const d = s.diffs.find((x) => x.state === 'open');
  if (!d) return null;
  d.state = 'rival';
  s.taken += 1;
  s.remaining -= 1;
  pushLog(s, slipText(d), 'rival', true);
  s.lastEvent = { type: 'rival', idx: d.idx };
  if (s.remaining === 0) {
    s.ended = true;
    s.cleared = false;
  }
  return s.lastEvent;
}

export function tick(s, dt) {
  if (s.ended) return;
  s.time += dt;
  s.rivalNext -= dt;
  if (s.rivalNext <= 0) rivalTake(s);
  if (!s.ended && timeLeft(s) <= 0) endByTime(s);
}

export function findSlip(s, idx) {
  const d = s.diffs[idx];
  if (!d || d.state !== 'open' || s.ended) return null;
  d.state = 'found';
  s.found += 1;
  d.order = s.found;
  s.remaining -= 1;
  const reward = BASE_REWARD * s.streak * (s.armed ? 2 : 1);
  s.carry += reward;
  s.time = Math.max(0, s.time - FIND_BONUS);
  s.streak = Math.min(MAX_STREAK, s.streak + 1);
  if (s.streak > s.bestStreak) s.bestStreak = s.streak;
  s.armed = false;
  pushLog(s, slipText(d), 'find');
  s.lastEvent = { type: 'find', idx, reward };
  if (s.remaining === 0) {
    s.banked += s.carry;
    s.carry = 0;
    s.cleared = true;
    s.ended = true;
    s.lastEvent = { type: 'clear' };
  }
  return s.lastEvent;
}

export function wrongTap(s) {
  if (s.ended) return null;
  s.time += WRONG_PENALTY;
  s.streak = 1;
  s.carry = 0;
  s.armed = false;
  pushLog(s, `wrong tap -${WRONG_PENALTY}s`, 'wrong');
  s.lastEvent = { type: 'wrong' };
  if (timeLeft(s) <= 0) endByTime(s);
  return s.lastEvent;
}

export function bank(s) {
  if (s.ended || s.carry <= 0) return null;
  const amount = s.carry;
  s.banked += amount;
  s.carry = 0;
  s.streak = 1;
  s.armed = false;
  pushLog(s, `banked +${amount}`, 'bank');
  s.lastEvent = { type: 'bank', amount };
  return s.lastEvent;
}

export function carry(s) {
  if (s.ended || s.carry <= 0 || s.armed) return null;
  s.armed = true;
  pushLog(s, 'carry x2 armed', 'carry');
  s.lastEvent = { type: 'carry' };
  return s.lastEvent;
}

export function useUv(s) {
  if (s.ended) return null;
  s.time += UV_COST;
  s.uvUntil = s.time + UV_DURATION;
  pushLog(s, `UV lamp -${UV_COST}s`, 'uv');
  s.lastEvent = { type: 'uv' };
  if (timeLeft(s) <= 0) endByTime(s);
  return s.lastEvent;
}
