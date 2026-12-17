import { CATALOG } from '../catalog.js';
import { defineKind } from '../shared/defineKind.js';
import k0 from '../draw/compass-points.js';
import k1 from '../draw/compass-rays.js';
import k2 from '../draw/compass-rings.js';
import k3 from '../draw/compass-stars.js';
import k4 from '../draw/compass-ticks.js';
import k5 from '../draw/compass-needles.js';
import k6 from '../draw/compass-letters.js';
import k7 from '../draw/compass-arrows.js';
import k8 from '../draw/compass-dots.js';
import k9 from '../draw/compass-arcs.js';
import k10 from '../draw/compass-diamonds.js';
import k11 from '../draw/compass-spokes.js';
import k12 from '../draw/compass-petals.js';
import k13 from '../draw/compass-moons.js';
import k14 from '../draw/compass-suns.js';
import k15 from '../draw/compass-knots.js';
import k16 from '../draw/compass-chevrons.js';
import k17 from '../draw/compass-beads.js';
import k18 from '../draw/compass-fans.js';
import k19 from '../draw/compass-wings.js';

const IDS = [
  'compass-points', 'compass-rays', 'compass-rings', 'compass-stars', 'compass-ticks',
  'compass-needles', 'compass-letters', 'compass-arrows', 'compass-dots', 'compass-arcs',
  'compass-diamonds', 'compass-spokes', 'compass-petals', 'compass-moons', 'compass-suns',
  'compass-knots', 'compass-chevrons', 'compass-beads', 'compass-fans', 'compass-wings',
];
const MODS = [k0, k1, k2, k3, k4, k5, k6, k7, k8, k9, k10, k11, k12, k13, k14, k15, k16, k17, k18, k19];

export default Object.fromEntries(IDS.map((id, i) => [id, defineKind(CATALOG[id], ...MODS[i])]));
