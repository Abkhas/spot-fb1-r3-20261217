// Every tunable number behind the hunt. The blind-tap EV printed on the miss pill is
// derived from these constants, so the printed math and the real penalty never disagree.
export const START_TIME = 280;
export const WRONG_PENALTY = 5;
export const FIND_BONUS = 2;
export const HINT_COST = 10;
export const HINT_DURATION = 8;
export const HINT_START = 3;
export const HINT_MAX = 5;
export const BASE_REWARD = 120;
export const STREAK_CAP = 4;
export const LOUPE_ZOOM = 2.2;
export const HIT_RADIUS = 26;
export const TIDE_MIN = 0.08;
export const TIDE_START = 0.18;
export const TIDE_STEP = 0.26;
export const RIVAL_WAIT = 1.2;
export const BLIND_EV = (FIND_BONUS + (14 - 1) * -WRONG_PENALTY) / 14;
