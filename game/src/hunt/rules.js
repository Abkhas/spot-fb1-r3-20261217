// Every tunable number behind the hunt. The decision box derives its blind-tap EV text
// from these constants, so the printed math and the real penalty can never disagree.
export const START_TIME = 280;
export const WRONG_PENALTY = 5;
export const FIND_BONUS = 2;
export const UV_COST = 10;
export const UV_DURATION = 8;
export const BASE_REWARD = 120;
export const MAX_STREAK = 9;
export const RIVAL_INTERVAL = 18;
export const DIFFS_PER_PLATE = 14;
export const LOUPE_ZOOM = 2.2;
export const HIT_RADIUS = 26;
export const BLIND_EV = (FIND_BONUS + (DIFFS_PER_PLATE - 1) * -WRONG_PENALTY) / DIFFS_PER_PLATE;
