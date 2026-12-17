// Patches the right panel where a difference is drowned: the base chip is painted over
// the changed chip so the tide's copy matches the master chart under water.
import { chipCmds } from './chip.js';
import { execute } from './execute.js';

export function patchDrowned(ctx, drowned) {
  for (const d of drowned) execute(ctx, chipCmds(d, 'left'));
}
