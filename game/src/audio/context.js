// Lazily created Web Audio context. Returns null when audio is blocked or unavailable so
// every sound call can fail silently without breaking the game.
let ac = null;

export function audio() {
  if (ac) return ac;
  try {
    ac = new (window.AudioContext || window.webkitAudioContext)();
  } catch {
    ac = null;
  }
  return ac;
}

export function resumeAudio() {
  const a = audio();
  if (a && a.state === 'suspended') a.resume();
}
