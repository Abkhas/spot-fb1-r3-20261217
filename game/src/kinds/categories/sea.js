import { CATALOG } from '../catalog.js';
import { defineKind } from '../shared/defineKind.js';
import k0 from '../draw/sea-gulls.js';
import k1 from '../draw/sea-fish.js';
import k2 from '../draw/sea-crabs.js';
import k3 from '../draw/sea-turtles.js';
import k4 from '../draw/sea-whales.js';
import k5 from '../draw/sea-dolphins.js';
import k6 from '../draw/sea-starfish.js';
import k7 from '../draw/sea-jellyfish.js';
import k8 from '../draw/sea-seahorses.js';
import k9 from '../draw/sea-rays.js';
import k10 from '../draw/sea-eels.js';
import k11 from '../draw/sea-urchins.js';
import k12 from '../draw/sea-kelp.js';
import k13 from '../draw/sea-coral.js';
import k14 from '../draw/sea-pelicans.js';
import k15 from '../draw/sea-otters.js';
import k16 from '../draw/sea-shoals.js';
import k17 from '../draw/sea-skates.js';
import k18 from '../draw/sea-sponges.js';
import k19 from '../draw/sea-barnacles.js';

const IDS = [
  'sea-gulls', 'sea-fish', 'sea-crabs', 'sea-turtles', 'sea-whales',
  'sea-dolphins', 'sea-starfish', 'sea-jellyfish', 'sea-seahorses', 'sea-rays',
  'sea-eels', 'sea-urchins', 'sea-kelp', 'sea-coral', 'sea-pelicans',
  'sea-otters', 'sea-shoals', 'sea-skates', 'sea-sponges', 'sea-barnacles',
];
const MODS = [k0, k1, k2, k3, k4, k5, k6, k7, k8, k9, k10, k11, k12, k13, k14, k15, k16, k17, k18, k19];

export default Object.fromEntries(IDS.map((id, i) => [id, defineKind(CATALOG[id], ...MODS[i])]));
