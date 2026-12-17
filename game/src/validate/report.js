// Audit report formatting: one summary line the CLI prints and the JSON stats block.
export function summaryLine(stats) {
  const diffs = `${stats.diffsByTier[0]}..${stats.diffsByTier[stats.diffsByTier.length - 1]}`;
  return `AUDIT OK plates=${stats.plates} differences=${stats.differences} kinds=${stats.kinds} families=${stats.families} sets=${stats.sets} tiers=${stats.tiers} diffs_per_plate=${diffs} blind_ev=${stats.blindEv.toFixed(1)}`;
}

export function detailLines(stats) {
  return [
    `unique_names=${stats.uniqueNames} unique_signatures=${stats.uniqueSignatures} unique_base_panels=${stats.uniqueBasePanels} unique_changed_panels=${stats.uniqueChangedPanels} kinds_used=${stats.kindsUsed}`,
  ];
}
