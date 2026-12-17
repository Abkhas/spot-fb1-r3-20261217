import { CATALOG } from '../catalog.js';
import { defineKind } from '../shared/defineKind.js';
import k0 from '../draw/cartouche-seals.js';
import k1 from '../draw/cartouche-ribbons.js';
import k2 from '../draw/cartouche-crowns.js';
import k3 from '../draw/cartouche-keys.js';
import k4 from '../draw/cartouche-feathers.js';
import k5 from '../draw/cartouche-leaves.js';
import k6 from '../draw/cartouche-coins.js';
import k7 from '../draw/cartouche-stamps.js';
import k8 from '../draw/cartouche-scrolls.js';
import k9 from '../draw/cartouche-tassels.js';
import k10 from '../draw/cartouche-medallions.js';
import k11 from '../draw/cartouche-borders.js';
import k12 from '../draw/cartouche-corners.js';
import k13 from '../draw/cartouche-roses.js';
import k14 from '../draw/cartouche-shields.js';
import k15 from '../draw/cartouche-bells.js';
import k16 from '../draw/cartouche-books.js';
import k17 from '../draw/cartouche-quills.js';
import k18 from '../draw/cartouche-inkwells.js';
import k19 from '../draw/cartouche-crests.js';

const IDS = [
  'cartouche-seals', 'cartouche-ribbons', 'cartouche-crowns', 'cartouche-keys', 'cartouche-feathers',
  'cartouche-leaves', 'cartouche-coins', 'cartouche-stamps', 'cartouche-scrolls', 'cartouche-tassels',
  'cartouche-medallions', 'cartouche-borders', 'cartouche-corners', 'cartouche-roses', 'cartouche-shields',
  'cartouche-bells', 'cartouche-books', 'cartouche-quills', 'cartouche-inkwells', 'cartouche-crests',
];
const MODS = [k0, k1, k2, k3, k4, k5, k6, k7, k8, k9, k10, k11, k12, k13, k14, k15, k16, k17, k18, k19];

export default Object.fromEntries(IDS.map((id, i) => [id, defineKind(CATALOG[id], ...MODS[i])]));
