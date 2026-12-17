// 5 x 5 anchor grid inside each 458 x 457 panel. A plate uses 14 to 20 of the 25 slots
// depending on its tier. The top 68 px stay clear so the rival pill never hides a slip.
export const ANCHOR_COLS = [76, 152, 229, 305, 382];
export const ANCHOR_ROWS = [102, 172, 242, 312, 382];
export const SLOT_COUNT = 25;
export const JITTER_X = 10;
export const JITTER_Y = 7;
export const TOP_RESERVED = 68;
export const PROP_HALF = 22;
export const SLOT_ORDER = Array.from({ length: SLOT_COUNT }, (_, i) => i);
