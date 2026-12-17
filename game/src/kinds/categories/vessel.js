import { CATALOG } from '../catalog.js';
import { defineKind } from '../shared/defineKind.js';
import k0 from '../draw/vessel-sails.js';
import k1 from '../draw/vessel-masts.js';
import k2 from '../draw/vessel-hulls.js';
import k3 from '../draw/vessel-pennants.js';
import k4 from '../draw/vessel-portholes.js';
import k5 from '../draw/vessel-oars.js';
import k6 from '../draw/vessel-rudders.js';
import k7 from '../draw/vessel-cabins.js';
import k8 from '../draw/vessel-funnels.js';
import k9 from '../draw/vessel-lifeboats.js';
import k10 from '../draw/vessel-cargo.js';
import k11 from '../draw/vessel-lanterns.js';
import k12 from '../draw/vessel-nets.js';
import k13 from '../draw/vessel-floats.js';
import k14 from '../draw/vessel-flags.js';
import k15 from '../draw/vessel-anchors.js';
import k16 from '../draw/vessel-decks.js';
import k17 from '../draw/vessel-wheels.js';
import k18 from '../draw/vessel-lines.js';
import k19 from '../draw/vessel-keels.js';

const IDS = [
  'vessel-sails', 'vessel-masts', 'vessel-hulls', 'vessel-pennants', 'vessel-portholes',
  'vessel-oars', 'vessel-rudders', 'vessel-cabins', 'vessel-funnels', 'vessel-lifeboats',
  'vessel-cargo', 'vessel-lanterns', 'vessel-nets', 'vessel-floats', 'vessel-flags',
  'vessel-anchors', 'vessel-decks', 'vessel-wheels', 'vessel-lines', 'vessel-keels',
];
const MODS = [k0, k1, k2, k3, k4, k5, k6, k7, k8, k9, k10, k11, k12, k13, k14, k15, k16, k17, k18, k19];

export default Object.fromEntries(IDS.map((id, i) => [id, defineKind(CATALOG[id], ...MODS[i])]));
