// Names a slip the way the log, toasts and win card print it. Count and extra families
// print their before -> after counts; the other families print the family verb.
import { FAMILY_BY_ID } from '../config/families.js';

export function slipText(d) {
  if (d.family === 'count' || d.family === 'extra') {
    return `${d.label} ${d.from} -> ${d.to}`;
  }
  const fam = FAMILY_BY_ID[d.family];
  return `${d.label}: ${fam ? fam.verb : 'changed'}`;
}
