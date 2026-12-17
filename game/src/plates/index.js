// Barrel for the plate generator: geometry, naming, deterministic plate construction.
export { ANCHOR_COLS, ANCHOR_ROWS, SLOT_COUNT, JITTER_X, JITTER_Y, TOP_RESERVED } from './anchors.js';
export { PLATE_COLS, PLATE_ROWS, PLATE_COUNT, plateName } from './grid.js';
export { plateSeed } from './seed.js';
export { pickSlots, slotPosition } from './slots.js';
export { pickKinds } from './plateKinds.js';
export { plateAt } from './plateAt.js';
export { getPlate, clearPlateCache } from './cache.js';
export { plateSummary } from './plateSummary.js';
