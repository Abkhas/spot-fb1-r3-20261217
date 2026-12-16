// Atlas audit: proves the generated atlas matches every advertised scale number, that all
// 160 named kinds are real and distinct, and that all 2,592 plates are unique pictures.
// Run with --self-test to prove the duplicate detector actually rejects a duplicate.
import { SCALE } from '../game/src/config/scale.js';
import { CATALOG, KIND_IDS, KIND_COUNT, CATEGORIES } from '../game/src/kinds/catalog.js';
import { KIND_BY_ID } from '../game/src/kinds/index.js';
import { PLATE_COUNT, PLATE_COLS, PLATE_ROWS, DIFFS_PER_PLATE, plateAt } from '../game/src/plates/atlas.js';
import { REGIONS } from '../game/src/plates/regions.js';
import { composePanel, PANEL_W, PANEL_H } from '../game/src/scene/compose.js';
import { hashCommands } from '../game/src/util/hash.js';
import { BLIND_EV, WRONG_PENALTY, FIND_BONUS } from '../game/src/hunt/rules.js';

const TOP = 80;

function auditKinds(fail) {
  if (KIND_COUNT !== SCALE.kinds) fail(`kind count ${KIND_COUNT} != SCALE.kinds ${SCALE.kinds}`);
  if (KIND_IDS.length !== KIND_COUNT) fail('KIND_IDS length mismatch');
  if (CATEGORIES.length !== SCALE.regions) fail(`categories ${CATEGORIES.length} != ${SCALE.regions}`);
  const cats = new Set(CATEGORIES.map((c) => c.id));
  const labels = new Set();
  const ids = new Set();
  for (const id of KIND_IDS) {
    const k = CATALOG[id];
    if (!k) { fail(`missing catalog entry ${id}`); continue; }
    if (ids.has(id)) fail(`duplicate kind id ${id}`);
    ids.add(id);
    if (!cats.has(k.category)) fail(`kind ${id} has unknown category ${k.category}`);
    if (labels.has(k.label)) fail(`duplicate kind label "${k.label}"`);
    labels.add(k.label);
    if (!(k.from > k.to) || k.to < 1) fail(`kind ${id} bad counts ${k.from} -> ${k.to}`);
    const kind = KIND_BY_ID[id];
    if (!kind || !kind.base || !kind.changed) { fail(`kind ${id} has no draw pair`); continue; }
    const hb = hashCommands(kind.base);
    const hc = hashCommands(kind.changed);
    if (hb === hc) fail(`kind ${id} base and changed draw identically`);
  }
  for (const id of Object.keys(KIND_BY_ID)) {
    if (!CATALOG[id]) fail(`draw-only kind ${id} not in catalog`);
  }
}

function auditPlates(plates, fail, partial = false) {
  const names = new Set();
  const sigs = new Set();
  const baseHashes = new Set();
  const used = new Set();
  let totalDiffs = 0;
  for (const plate of plates) {
    if (names.has(plate.name)) fail(`duplicate plate name "${plate.name}"`);
    names.add(plate.name);
    if (plate.diffs.length !== DIFFS_PER_PLATE) fail(`plate ${plate.index} has ${plate.diffs.length} slips`);
    const kinds = new Set();
    const sig = [];
    for (const d of plate.diffs) {
      if (kinds.has(d.id)) fail(`plate ${plate.index} repeats kind ${d.id}`);
      kinds.add(d.id);
      used.add(d.id);
      sig.push(d.id);
      if (d.from === d.to) fail(`plate ${plate.index} slip ${d.id} has equal counts`);
      if (d.x - 28 < 0 || d.x + 28 > PANEL_W) fail(`plate ${plate.index} slip ${d.id} x out of panel: ${d.x}`);
      if (d.y - 24 < TOP || d.y + 24 > PANEL_H) fail(`plate ${plate.index} slip ${d.id} y out of chip zone: ${d.y}`);
      totalDiffs += 1;
    }
    sig.sort();
    const sigKey = sig.join('|');
    if (sigs.has(sigKey)) fail(`plate ${plate.index} duplicates another plate's kind set`);
    sigs.add(sigKey);
    const baseCmds = composePanel(plate, 'left');
    const changedCmds = composePanel(plate, 'right');
    const hb = hashCommands(baseCmds);
    const hc = hashCommands(changedCmds);
    if (hb === hc) fail(`plate ${plate.index} base and changed panels are identical`);
    if (baseHashes.has(hb)) fail(`plate ${plate.index} base panel duplicates another plate`);
    baseHashes.add(hb);
  }
  if (!partial) {
    for (const id of KIND_IDS) {
      if (!used.has(id)) fail(`kind ${id} is never used on any plate`);
    }
  }
  return { totalDiffs, sigs: sigs.size, baseHashes: baseHashes.size, used: used.size };
}

function auditScale() {
  const fail = [];
  if (PLATE_COUNT !== SCALE.plates) fail.push(`PLATE_COUNT ${PLATE_COUNT} != SCALE.plates ${SCALE.plates}`);
  if (PLATE_COLS !== SCALE.plateCols || PLATE_ROWS !== SCALE.plateRows) fail.push('grid dims != SCALE');
  if (PLATE_COLS * PLATE_ROWS !== PLATE_COUNT) fail.push('PLATE_COLS * PLATE_ROWS != PLATE_COUNT');
  if (DIFFS_PER_PLATE !== SCALE.diffsPerPlate) fail.push('DIFFS_PER_PLATE != SCALE.diffsPerPlate');
  if (PLATE_COUNT * DIFFS_PER_PLATE !== SCALE.differences) fail.push('plates * diffs != SCALE.differences');
  if (REGIONS.length !== SCALE.regions) fail.push('REGIONS length != SCALE.regions');
  if (Math.abs(BLIND_EV - -4.5) > 1e-9) fail.push(`BLIND_EV ${BLIND_EV} != -4.5`);
  if (BLIND_EV !== (FIND_BONUS + (DIFFS_PER_PLATE - 1) * -WRONG_PENALTY) / DIFFS_PER_PLATE) fail.push('BLIND_EV formula drift');
  return fail;
}

const selfTest = process.argv.includes('--self-test');
const errors = [];
const fail = (msg) => errors.push(msg);
const scaleErrors = auditScale();
scaleErrors.forEach(fail);
auditKinds(fail);

if (selfTest) {
  const a = plateAt(0);
  const b = plateAt(1);
  const forged = { ...b, diffs: b.diffs.map((d, i) => ({ ...a.diffs[i], x: d.x, y: d.y, seed: d.seed })) };
  const dupErrors = [];
  auditPlates([a, forged], (m) => dupErrors.push(m), true);
  if (!dupErrors.some((m) => m.includes('duplicates another plate'))) {
    fail('self-test: duplicate plate was not rejected');
  } else {
    console.log(`SELF-TEST OK duplicate rejected: ${dupErrors[0]}`);
  }
  const realErrors = [];
  auditPlates([a, b], (m) => realErrors.push(m), true);
  if (realErrors.length) fail(`self-test: distinct plates rejected: ${realErrors[0]}`);
  else console.log('SELF-TEST OK distinct plates accepted');
}

const plates = [];
for (let i = 0; i < PLATE_COUNT; i += 1) plates.push(plateAt(i));
const stats = auditPlates(plates, fail);

if (errors.length) {
  for (const e of errors.slice(0, 20)) console.log(`FAIL ${e}`);
  console.log(`AUDIT FAILED errors=${errors.length}`);
  process.exit(1);
}
console.log(`AUDIT OK plates=${plates.length} differences=${stats.totalDiffs} kinds=${KIND_COUNT} categories=${CATEGORIES.length} unique_names=${plates.length} unique_signatures=${stats.sigs} unique_base_panels=${stats.baseHashes} kinds_used=${stats.used} blind_ev=${BLIND_EV.toFixed(1)}`);
