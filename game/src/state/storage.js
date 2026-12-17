// localStorage persistence for atlas stars, codex unlocks and best streaks. Every access
// is guarded so a blocked storage API never breaks the game, and shots never save.
export const STORAGE_KEY = 'atlas.progress.v1';

export function readRaw() {
  try {
    return window.localStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
}

export function writeRaw(value) {
  try {
    window.localStorage.setItem(STORAGE_KEY, value);
  } catch {
    /* storage is optional */
  }
}

export function clearRaw() {
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    /* storage is optional */
  }
}
