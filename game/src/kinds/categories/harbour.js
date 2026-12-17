import { CATALOG } from '../catalog.js';
import { defineKind } from '../shared/defineKind.js';
import k0 from '../draw/harbour-buoys.js';
import k1 from '../draw/harbour-bollards.js';
import k2 from '../draw/harbour-crates.js';
import k3 from '../draw/harbour-barrels.js';
import k4 from '../draw/harbour-cranes.js';
import k5 from '../draw/harbour-lamps.js';
import k6 from '../draw/harbour-ladders.js';
import k7 from '../draw/harbour-nets.js';
import k8 from '../draw/harbour-anchors.js';
import k9 from '../draw/harbour-ropes.js';
import k10 from '../draw/harbour-planks.js';
import k11 from '../draw/harbour-flags.js';
import k12 from '../draw/harbour-pilings.js';
import k13 from '../draw/harbour-dinghies.js';
import k14 from '../draw/harbour-winches.js';
import k15 from '../draw/harbour-lanterns.js';
import k16 from '../draw/harbour-fenders.js';
import k17 from '../draw/harbour-oars.js';
import k18 from '../draw/harbour-buckets.js';
import k19 from '../draw/harbour-cleats.js';

const IDS = [
  'harbour-buoys', 'harbour-bollards', 'harbour-crates', 'harbour-barrels', 'harbour-cranes',
  'harbour-lamps', 'harbour-ladders', 'harbour-nets', 'harbour-anchors', 'harbour-ropes',
  'harbour-planks', 'harbour-flags', 'harbour-pilings', 'harbour-dinghies', 'harbour-winches',
  'harbour-lanterns', 'harbour-fenders', 'harbour-oars', 'harbour-buckets', 'harbour-cleats',
];
const MODS = [k0, k1, k2, k3, k4, k5, k6, k7, k8, k9, k10, k11, k12, k13, k14, k15, k16, k17, k18, k19];

export default Object.fromEntries(IDS.map((id, i) => [id, defineKind(CATALOG[id], ...MODS[i])]));
