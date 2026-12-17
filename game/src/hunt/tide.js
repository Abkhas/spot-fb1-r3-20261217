// The tide twist: the right-hand copy's tide line rises and falls on a sine cycle. Any
// difference below the line is drowned, hidden under water and unclickable until it ebbs.
import { PANEL } from '../config/panels.js';
import { TIDE_MIN, TIDE_STEP } from './rules.js';
import { clamp } from '../util/math.js';

export function createTide(rules) {
  return {
    level: 0.18,
    phase: 0.15,
    period: rules.tidePeriod,
    max: rules.tideMax,
    min: TIDE_MIN,
  };
}

export function tideNatural(tide) {
  const mid = (tide.max + tide.min) / 2;
  const amp = (tide.max - tide.min) / 2;
  return mid + amp * Math.sin(tide.phase);
}

export function tickTide(tide, dt) {
  tide.phase += (dt * Math.PI * 2) / tide.period;
  const target = tideNatural(tide);
  tide.level += (target - tide.level) * Math.min(1, dt * 0.35);
  tide.level = clamp(tide.level, tide.min, tide.max);
}

export function ebbTide(tide) {
  tide.level = clamp(tide.level - TIDE_STEP, tide.min, tide.max);
}

export function floodTide(tide) {
  tide.level = clamp(tide.level + TIDE_STEP, tide.min, tide.max);
}

export function surfaceY(level, panelH = PANEL.h) {
  return panelH * (1 - level);
}

export function isDrowned(d, tide) {
  return d.y > surfaceY(tide.level);
}

export function exposedDiffs(s) {
  return s.diffs.filter((d) => d.state === 'open' && !isDrowned(d, s.tide));
}
