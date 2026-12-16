// Tiny synthesized sound effects on a lazily created AudioContext. Every call is wrapped
// so a blocked or missing audio device never breaks the game.
let ac = null;

function audio() {
  if (ac) return ac;
  try {
    ac = new (window.AudioContext || window.webkitAudioContext)();
  } catch {
    ac = null;
  }
  return ac;
}

function tone(freq, dur, type, gain, delay = 0, slide = 0) {
  const a = audio();
  if (!a) return;
  try {
    if (a.state === 'suspended') a.resume();
    const t0 = a.currentTime + delay;
    const o = a.createOscillator();
    const g = a.createGain();
    o.type = type;
    o.frequency.setValueAtTime(freq, t0);
    if (slide) o.frequency.exponentialRampToValueAtTime(Math.max(30, freq + slide), t0 + dur);
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(gain, t0 + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    o.connect(g).connect(a.destination);
    o.start(t0);
    o.stop(t0 + dur + 0.03);
  } catch {
    /* audio is optional */
  }
}

export function sfx(kind) {
  if (kind === 'find') {
    tone(660, 0.09, 'triangle', 0.09);
    tone(990, 0.12, 'triangle', 0.08, 0.07);
  } else if (kind === 'wrong') {
    tone(180, 0.18, 'sawtooth', 0.07, 0, -70);
  } else if (kind === 'rival') {
    tone(300, 0.16, 'square', 0.05, 0, -110);
  } else if (kind === 'bank') {
    tone(520, 0.08, 'sine', 0.09);
    tone(780, 0.14, 'sine', 0.08, 0.06);
  } else if (kind === 'carry') {
    tone(440, 0.08, 'triangle', 0.08);
    tone(880, 0.16, 'triangle', 0.08, 0.08);
  } else if (kind === 'uv') {
    tone(1200, 0.22, 'sine', 0.05, 0, 500);
  } else if (kind === 'clear') {
    tone(523, 0.1, 'triangle', 0.09);
    tone(659, 0.1, 'triangle', 0.09, 0.09);
    tone(784, 0.1, 'triangle', 0.09, 0.18);
    tone(1047, 0.22, 'triangle', 0.09, 0.27);
  } else if (kind === 'timeout') {
    tone(330, 0.25, 'sawtooth', 0.06, 0, -220);
  } else {
    tone(700, 0.04, 'sine', 0.04);
  }
}
