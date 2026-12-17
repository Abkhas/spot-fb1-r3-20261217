// BANK locks the carry at the affix's bank multiplier, resets the streak and restocks one
// hint. CARRY doubles the carry at once and puts the doubled sum at risk.
import { HINT_MAX } from '../rules.js';
import { pushLog } from '../log.js';

export function bank(s) {
  if (s.ended || s.carry <= 0) return null;
  const amount = Math.round(s.carry * s.rules.bankMul);
  s.banked += amount;
  s.carry = 0;
  s.armed = false;
  s.streak = 1;
  s.hints = Math.min(HINT_MAX, s.hints + 1);
  pushLog(s, `banked +${amount}`, 'bank');
  s.lastEvent = { type: 'bank', amount };
  return s.lastEvent;
}

export function carry(s) {
  if (s.ended || s.carry <= 0 || s.armed) return null;
  s.carry *= 2;
  s.armed = true;
  pushLog(s, `carry +${s.carry} at risk`, 'carry');
  s.lastEvent = { type: 'carry', amount: s.carry };
  return s.lastEvent;
}
