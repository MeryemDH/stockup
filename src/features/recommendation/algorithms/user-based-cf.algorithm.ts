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
 * Cosine similarity between two users.
 *
 * Why cosine instead of Pearson here?
 * In your app, many interactions have the same score, especially PURCHASE = 10.
 * Pearson can return 0 when values are too similar or there is no variance.
 * Cosine is better for this MVP because it detects users with common products.
 */
function cosineSimilarity(
  userA: Record<string, number>,
  userB: Record<string, number>,
): number {
  const allProducts = new Set([
    ...Object.keys(userA),
    ...Object.keys(userB),
  ]);

  let dotProduct = 0;
  let magnitudeA = 0;
  let magnitudeB = 0;

  for (const productId of allProducts) {
    const a = userA[productId] ?? 0;
    const b = userB[productId] ?? 0;

    dotProduct += a * b;
    magnitudeA += a * a;
    magnitudeB += b * b;
  }

  const magnitude = Math.sqrt(magnitudeA) * Math.sqrt(magnitudeB);

  if (magnitude === 0) return 0;

  return dotProduct / magnitude;
}

/**
 * User-Based Collaborative Filtering.
 *
 * Logic:
 * 1. Take the current user.
 * 2. Find users with similar interaction patterns.
 * 3. Look at products those similar users interacted with.
 * 4. Exclude products already known by the current user.
 * 5. Recommend the remaining products.
 */
export function computeUserBasedScores(
  targetUserId: string,
  matrix: UserProductMatrix,
  topK: number = 20,
  topN: number = 10,
  minSimilarity: number = 0.2,
  minCommonProducts: number = 2,
): UserBasedScore[] {
  const targetUserProducts = matrix[targetUserId] ?? {};

  if (Object.keys(targetUserProducts).length === 0) {
    return [];
  }

  const targetProductIds = new Set(Object.keys(targetUserProducts));
  const similarities: UserSimilarity[] = [];

  for (const [userId, products] of Object.entries(matrix)) {
    if (userId === targetUserId) continue;

    const otherProductIds = Object.keys(products);

    const commonProducts = otherProductIds.filter((productId) =>
      targetProductIds.has(productId),
    );

    if (commonProducts.length < minCommonProducts) {
      continue;
    }

    const similarity = cosineSimilarity(targetUserProducts, products);

    if (similarity >= minSimilarity) {
      similarities.push({
        userId,
        similarity,
      });
    }
  }

  const similarUsers = similarities
    .sort((a, b) => b.similarity - a.similarity)
    .slice(0, topK);

  if (similarUsers.length === 0) {
    return [];
  }

  const scoreMap: Record<string, number> = {};
  const similaritySumMap: Record<string, number> = {};

  for (const { userId, similarity } of similarUsers) {
    const similarUserProducts = matrix[userId] ?? {};

    for (const [productId, interactionScore] of Object.entries(
      similarUserProducts,
    )) {
      if (targetProductIds.has(productId)) continue;

      scoreMap[productId] =
        (scoreMap[productId] ?? 0) + similarity * interactionScore;

      similaritySumMap[productId] =
        (similaritySumMap[productId] ?? 0) + similarity;
    }
  }

  return Object.entries(scoreMap)
    .map(([productId, score]) => ({
      productId,
      score: score / (similaritySumMap[productId] || 1),
      reason: 'USER_BASED_CF',
    }))
    .sort((a, b) => b.score - a.score)
    .slice(0, topN);
}