// src/features/recommendation/algorithms/user-based-cf.algorithm.ts

/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */

import { UserProductMatrix } from './item-based-cf.algorithm';

/* -------------------------------------------------------------------------- */
/*                         User-Based CF Algorithm                            */
/* -------------------------------------------------------------------------- */

export interface UserSimilarity {
  userId: string;
  similarity: number;
}

export interface UserBasedScore {
  productId: string;
  score: number;
  reason: string;
}

/**
 * User-Based Collaborative Filtering Algorithm
 *
 * Finds users with similar interaction patterns to the target user,
 * then recommends products they liked but the target user hasn't seen yet.
 *
 * Uses Pearson Correlation Coefficient to measure user similarity.
 *
 * Formula:
 *   pearson(A, B) = Σ((a - ā)(b - b̄)) / sqrt(Σ(a - ā)² × Σ(b - b̄)²)
 *
 * Where ā and b̄ are the mean scores of users A and B.
 *
 * Example:
 *   User A: prod_1=10, prod_2=5, prod_3=8
 *   User B: prod_1=9,  prod_2=6, prod_3=7  → high similarity with User A
 *   User B also interacted with prod_4
 *   → Recommend prod_4 to User A
 *
 * Steps:
 *   1. Compute Pearson Correlation between target user and all other users
 *   2. Select top K most similar users
 *   3. Collect products those users interacted with
 *   4. Exclude products the target user already knows
 *   5. Weight scores by similarity
 */

/**
 * Computes Pearson Correlation between two users based on shared products.
 * Returns a value between -1 and 1 — 1 means perfectly similar taste.
 */
function pearsonCorrelation(
  userA: Record<string, number>,
  userB: Record<string, number>,
): number {
  // Find products both users interacted with
  const sharedProducts = Object.keys(userA).filter((p) => userB[p] !== undefined);

  // Not enough shared interactions
  if (sharedProducts.length < 2) return 0;

  const n = sharedProducts.length;

  const sumA = sharedProducts.reduce((s, p) => s + userA[p], 0);
  const sumB = sharedProducts.reduce((s, p) => s + userB[p], 0);

  const meanA = sumA / n;
  const meanB = sumB / n;

  let numerator = 0;
  let denomA = 0;
  let denomB = 0;

  for (const p of sharedProducts) {
    const diffA = userA[p] - meanA;
    const diffB = userB[p] - meanB;
    numerator += diffA * diffB;
    denomA += diffA * diffA;
    denomB += diffB * diffB;
  }

  const denominator = Math.sqrt(denomA) * Math.sqrt(denomB);

  // Avoid division by zero
  if (denominator === 0) return 0;

  return numerator / denominator;
}

/**
 * Computes user-based CF recommendations for a target user.
 *
 * @param targetUserId - The user we are computing recommendations for
 * @param matrix       - Full user × product interaction matrix (all users)
 * @param topK         - Number of similar users to consider
 * @param topN         - Number of recommended products to return
 */
export function computeUserBasedScores(
  targetUserId: string,
  matrix: UserProductMatrix,
  topK: number = 3,
  topN: number = 5,
): UserBasedScore[] {
  const targetUserProducts = matrix[targetUserId] ?? {};

  // Not enough data → return empty
  if (Object.keys(targetUserProducts).length === 0) return [];

  // Step 1: Compute similarity with all other users
  const similarities: UserSimilarity[] = [];

  for (const [userId, products] of Object.entries(matrix)) {
    // Skip the target user himself
    if (userId === targetUserId) continue;

    const similarity = pearsonCorrelation(targetUserProducts, products);

    // Only consider positively correlated users
    if (similarity > 0) {
      similarities.push({ userId, similarity });
    }
  }

  // Step 2: Select top K most similar users
  const topKUsers = similarities
    .sort((a, b) => b.similarity - a.similarity)
    .slice(0, topK);

  // Not enough similar users → return empty
  if (topKUsers.length === 0) return [];

  // Step 3: Collect and weight products from similar users
  // scoreMap = { "prod_4": weightedScore, ... }
  const scoreMap: Record<string, number> = {};

  for (const { userId, similarity } of topKUsers) {
    const userProducts = matrix[userId] ?? {};

    for (const [productId, interactionScore] of Object.entries(userProducts)) {
      // Skip products the target user already interacted with
      if (targetUserProducts[productId]) continue;

      // Weight the score by how similar this user is
      scoreMap[productId] =
        (scoreMap[productId] ?? 0) + similarity * interactionScore;
    }
  }

  // Step 4: Sort and return topN
  return Object.entries(scoreMap)
    .sort(([, a], [, b]) => b - a)
    .slice(0, topN)
    .map(([productId, score]) => ({
      productId,
      score,
      reason: 'USER_BASED_CF',
    }));
}