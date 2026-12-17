// Compatibility shim: the old eight regions are replaced by the twelve sets.
import { setOfPlate } from '../sets/setIndex.js';

export function regionOf(index) {
  return setOfPlate(index);
}
