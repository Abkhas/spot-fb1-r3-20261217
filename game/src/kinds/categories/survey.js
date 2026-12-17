import { CATALOG } from '../catalog.js';
import { defineKind } from '../shared/defineKind.js';
import k0 from '../draw/survey-towers.js';
import k1 from '../draw/survey-flags.js';
import k2 from '../draw/survey-tripods.js';
import k3 from '../draw/survey-stakes.js';
import k4 from '../draw/survey-scopes.js';
import k5 from '../draw/survey-tents.js';
import k6 from '../draw/survey-beacons.js';
import k7 from '../draw/survey-poles.js';
import k8 from '../draw/survey-marks.js';
import k9 from '../draw/survey-ladders.js';
import k10 from '../draw/survey-lamps.js';
import k11 from '../draw/survey-chains.js';
import k12 from '../draw/survey-wheels.js';
import k13 from '../draw/survey-posts.js';
import k14 from '../draw/survey-cairns.js';
import k15 from '../draw/survey-drums.js';
import k16 from '../draw/survey-crates.js';
import k17 from '../draw/survey-ramps.js';
import k18 from '../draw/survey-rails.js';
import k19 from '../draw/survey-plots.js';

const IDS = [
  'survey-towers', 'survey-flags', 'survey-tripods', 'survey-stakes', 'survey-scopes',
  'survey-tents', 'survey-beacons', 'survey-poles', 'survey-marks', 'survey-ladders',
  'survey-lamps', 'survey-chains', 'survey-wheels', 'survey-posts', 'survey-cairns',
  'survey-drums', 'survey-crates', 'survey-ramps', 'survey-rails', 'survey-plots',
];
const MODS = [k0, k1, k2, k3, k4, k5, k6, k7, k8, k9, k10, k11, k12, k13, k14, k15, k16, k17, k18, k19];

export default Object.fromEntries(IDS.map((id, i) => [id, defineKind(CATALOG[id], ...MODS[i])]));
