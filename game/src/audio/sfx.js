// Sound dispatcher: one entry point the game calls with a sound name. Each voice lives
// in its own module and every call is safe when audio is unavailable.
import { findChime } from './findChime.js';
import { wrongBonk } from './wrongBonk.js';
import { rivalTick } from './rivalTick.js';
import { bankLock } from './bankLock.js';
import { carryHeartbeat } from './carryHeartbeat.js';
import { hintUse } from './hintUse.js';
import { clearFanfare } from './clearFanfare.js';
import { timeoutSound } from './timeoutSound.js';
import { clickSound } from './clickSound.js';
import { tone } from './tone.js';

export function sfx(kind, opts = {}) {
  if (kind === 'find') findChime(opts.streak || 1);
  else if (kind === 'wrong') wrongBonk();
  else if (kind === 'rival') tone(300, 0.16, 'square', 0.05, 0, -110);
  else if (kind === 'rivalTick') rivalTick();
  else if (kind === 'bank') bankLock();
  else if (kind === 'carry') {
    tone(440, 0.08, 'triangle', 0.08);
    tone(880, 0.16, 'triangle', 0.08, 0.08);
  } else if (kind === 'heartbeat') carryHeartbeat();
  else if (kind === 'hint') hintUse();
  else if (kind === 'clear') clearFanfare();
  else if (kind === 'timeout') timeoutSound();
  else clickSound();
}
