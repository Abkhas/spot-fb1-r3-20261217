// Panel hash check: for every plate the base and changed panels must differ, and no two
// plates may share a base panel. This is what proves every difference is really drawn.
import { composePanel } from '../scene/composePanel.js';
import { hashCommands } from '../util/hash.js';

export function checkPanelHashes(plates, fail, stats) {
  const baseHashes = new Set();
  const changedHashes = new Set();
  for (const plate of plates) {
    const hb = hashCommands(composePanel(plate, 'left'));
    const hc = hashCommands(composePanel(plate, 'right'));
    if (hb === hc) fail(`plate ${plate.index} base and changed panels are identical`);
    if (baseHashes.has(hb)) fail(`plate ${plate.index} base panel duplicates another plate`);
    if (changedHashes.has(hc)) fail(`plate ${plate.index} changed panel duplicates another plate`);
    baseHashes.add(hb);
    changedHashes.add(hc);
  }
  stats.uniqueBasePanels = baseHashes.size;
  stats.uniqueChangedPanels = changedHashes.size;
}
