// Small memo cache so revisiting a plate rebuilds nothing.
import { plateAt } from './plateAt.js';

const cache = new Map();

export function getPlate(index) {
  let plate = cache.get(index);
  if (!plate) {
    plate = plateAt(index);
    if (cache.size > 48) cache.clear();
    cache.set(index, plate);
  }
  return plate;
}

export function clearPlateCache() {
  cache.clear();
}
