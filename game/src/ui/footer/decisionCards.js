// Row 3 right: the BANK and CARRY cards side by side, each printing the exact gain and
// the exact loss. CARRY doubles the carry at once and puts the doubled sum at risk.
import { drawBankCard } from './bankCard.js';
import { drawCarryCard } from './carryCard.js';

export function drawDecisionCards(ctx, s) {
  drawBankCard(ctx, s);
  drawCarryCard(ctx, s);
}
