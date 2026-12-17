import { CATALOG } from '../catalog.js';
import { defineKind } from '../shared/defineKind.js';
import k0 from '../draw/sounding-marks.js';
import k1 from '../draw/sounding-wrecks.js';
import k2 from '../draw/sounding-flags.js';
import k3 from '../draw/sounding-shoals.js';
import k4 from '../draw/sounding-rings.js';
import k5 from '../draw/sounding-crosses.js';
import k6 from '../draw/sounding-dots.js';
import k7 from '../draw/sounding-labels.js';
import k8 from '../draw/sounding-arrows.js';
import k9 from '../draw/sounding-reefs.js';
import k10 from '../draw/sounding-sandbanks.js';
import k11 from '../draw/sounding-ledges.js';
import k12 from '../draw/sounding-trenches.js';
import k13 from '../draw/sounding-anchors.js';
import k14 from '../draw/sounding-bells.js';
import k15 from '../draw/sounding-chains.js';
import k16 from '../draw/sounding-weights.js';
import k17 from '../draw/sounding-floats.js';
import k18 from '../draw/sounding-logs.js';
import k19 from '../draw/sounding-charts.js';

const IDS = [
  'sounding-marks', 'sounding-wrecks', 'sounding-flags', 'sounding-shoals', 'sounding-rings',
  'sounding-crosses', 'sounding-dots', 'sounding-labels', 'sounding-arrows', 'sounding-reefs',
  'sounding-sandbanks', 'sounding-ledges', 'sounding-trenches', 'sounding-anchors', 'sounding-bells',
  'sounding-chains', 'sounding-weights', 'sounding-floats', 'sounding-logs', 'sounding-charts',
];
const MODS = [k0, k1, k2, k3, k4, k5, k6, k7, k8, k9, k10, k11, k12, k13, k14, k15, k16, k17, k18, k19];

export default Object.fromEntries(IDS.map((id, i) => [id, defineKind(CATALOG[id], ...MODS[i])]));
