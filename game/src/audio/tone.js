// One synthesized tone: oscillator plus gain envelope, optional pitch slide. All game
// sounds are built from this, so there are no external audio files.
import { audio } from './context.js';

export function tone(freq, dur, type, gain, delay = 0, slide = 0) {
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
