
/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */

import { ACTION_WEIGHTS } from '../constants/action-weights.constant';

/* -------------------------------------------------------------------------- */
/*                         Weighted Scoring Algorithm                         */
/* -------------------------------------------------------------------------- */

export interface InteractionInput {
  productId: string;
  action: string;
}

export interface ProductScore {
  productId: string;
  score: number;
  reason: string;
}

/**
 User Interaction Weighted Scoring
 *
 * Computes a personalized score for each product based on the user's
 * own interaction history. Each action type carries a different weight
 * reflecting the intensity of interest:
 *   VIEW=1, CLICK=2, ADD_TO_CART=5, PURCHASE=10
 *
 * The final score per product is the sum of all weighted actions.
 * The reason is the highest-weight action performed on that product.
 *
 * Example:
 *   VIEW prod_1        → score += 1
 *   ADD_TO_CART prod_1 → score += 5
 *   ─────────────────────────────────
 *   prod_1 → score: 6, reason: "ADD_TO_CART"
 */
export function computeWeightedScores(
  interactions: InteractionInput[],
): ProductScore[] {
  const scores: Record<string, { score: number; reason: string }> = {};

  for (const interaction of interactions) {
    const weight = ACTION_WEIGHTS[interaction.action] ?? 0;

    // Initialize product entry on first encounter
    if (!scores[interaction.productId]) {
      scores[interaction.productId] = {
        score: 0,
        reason: interaction.action,
      };
    }

    // Accumulate weighted score
    scores[interaction.productId].score += weight;

    // Track the highest-weight action as the reason
    const currentReasonWeight =
      ACTION_WEIGHTS[scores[interaction.productId].reason] ?? 0;
    if (weight > currentReasonWeight) {
      scores[interaction.productId].reason = interaction.action;
    }
  }

  return Object.entries(scores).map(([productId, { score, reason }]) => ({
    productId,
    score,
    reason,
  }));
}