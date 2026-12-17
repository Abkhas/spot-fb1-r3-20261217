import { CATALOG } from '../catalog.js';
import { defineKind } from '../shared/defineKind.js';
import k0 from '../draw/coast-lighthouses.js';
import k1 from '../draw/coast-palms.js';
import k2 from '../draw/coast-rocks.js';
import k3 from '../draw/coast-cliffs.js';
import k4 from '../draw/coast-piers.js';
import k5 from '../draw/coast-dunes.js';
import k6 from '../draw/coast-tidepools.js';
import k7 from '../draw/coast-shells.js';
import k8 from '../draw/coast-breakwaters.js';
import k9 from '../draw/coast-watchposts.js';
import k10 from '../draw/coast-footpaths.js';
import k11 from '../draw/coast-fences.js';
import k12 from '../draw/coast-capes.js';
import k13 from '../draw/coast-inlets.js';
import k14 from '../draw/coast-islets.js';
import k15 from '../draw/coast-sandbars.js';
import k16 from '../draw/coast-groynes.js';
import k17 from '../draw/coast-beacons.js';
import k18 from '../draw/coast-caves.js';
import k19 from '../draw/coast-arches.js';

const IDS = [
  'coast-lighthouses', 'coast-palms', 'coast-rocks', 'coast-cliffs', 'coast-piers',
  'coast-dunes', 'coast-tidepools', 'coast-shells', 'coast-breakwaters', 'coast-watchposts',
  'coast-footpaths', 'coast-fences', 'coast-capes', 'coast-inlets', 'coast-islets',
  'coast-sandbars', 'coast-groynes', 'coast-beacons', 'coast-caves', 'coast-arches',
];
const MODS = [k0, k1, k2, k3, k4, k5, k6, k7, k8, k9, k10, k11, k12, k13, k14, k15, k16, k17, k18, k19];

export default Object.fromEntries(IDS.map((id, i) => [id, defineKind(CATALOG[id], ...MODS[i])]));
