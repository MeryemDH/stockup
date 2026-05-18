
/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */

/* -------------------------------------------------------------------------- */
/*                         Item-Based CF Algorithm                            */
/* -------------------------------------------------------------------------- */

export interface UserProductMatrix {
  [userId: string]: {
    [productId: string]: number; // weighted score
  };
}

export interface ItemSimilarity {
  productId: string;
  score: number;
  reason: string;
}

/**
 * Item-Based Collaborative Filtering Algorithm
 *
 * Finds products that are frequently interacted with together across all users.
 * Uses Cosine Similarity to measure how similar two products are based on
 * the interaction patterns of all users.
 *
 * Formula:
 *   similarity(A, B) = (A · B) / (||A|| × ||B||)
 *
 * Where A and B are vectors of user interaction scores for each product.
 *
 * Example:
 *   User1: prod_1=10, prod_2=5
 *   User2: prod_1=8,  prod_2=6
 *   User3: prod_1=9,  prod_3=4
 *
 *   prod_1 and prod_2 have high similarity → if you liked prod_1, you'll like prod_2
 *
 * Steps:
 *   1. Build a product × user matrix from all interactions
 *   2. Compute cosine similarity between the target product and all others
 *   3. Return the most similar products as recommendations
 */

/**
 * Computes the cosine similarity between two product vectors.
 * Returns a value between 0 and 1 — 1 means identical interaction patterns.
 */
function cosineSimilarity(
  vectorA: Record<string, number>,
  vectorB: Record<string, number>,
): number {
  const allUsers = new Set([...Object.keys(vectorA), ...Object.keys(vectorB)]);

  let dotProduct = 0;
  let magnitudeA = 0;
  let magnitudeB = 0;

  for (const userId of allUsers) {
    const a = vectorA[userId] ?? 0;
    const b = vectorB[userId] ?? 0;
    dotProduct += a * b;
    magnitudeA += a * a;
    magnitudeB += b * b;
  }

  const magnitude = Math.sqrt(magnitudeA) * Math.sqrt(magnitudeB);

  // Avoid division by zero
  if (magnitude === 0) return 0;

  return dotProduct / magnitude;
}

/**
 * Computes item-based CF recommendations for a user.
 *
 * @param targetUserId   - The user we are computing recommendations for
 * @param matrix         - Full user × product interaction matrix (all users)
 * @param topN           - Number of similar products to return per interacted product
 */
export function computeItemBasedScores(
  targetUserId: string,
  matrix: UserProductMatrix,
  topN: number = 5,
): ItemSimilarity[] {
  const targetUserProducts = matrix[targetUserId] ?? {};
  const targetProductIds = Object.keys(targetUserProducts);

  // Not enough data → return empty
  if (targetProductIds.length === 0) return [];

  // Build product → user vector mapping
  // productVectors = { "prod_1": { "user1": 10, "user2": 8 }, ... }
  const productVectors: Record<string, Record<string, number>> = {};

  for (const [userId, products] of Object.entries(matrix)) {
    for (const [productId, score] of Object.entries(products)) {
      if (!productVectors[productId]) {
        productVectors[productId] = {};
      }
      productVectors[productId][userId] = score;
    }
  }

  // For each product the user interacted with, find similar products
  const similarityMap: Record<string, number> = {};

  for (const targetProductId of targetProductIds) {
    const targetVector = productVectors[targetProductId] ?? {};

    for (const [candidateProductId, candidateVector] of Object.entries(
      productVectors,
    )) {
      // Skip products the user already interacted with
      if (targetUserProducts[candidateProductId]) continue;

      const similarity = cosineSimilarity(targetVector, candidateVector);

      // Accumulate similarity scores across all target products
      similarityMap[candidateProductId] =
        (similarityMap[candidateProductId] ?? 0) + similarity;
    }
  }

  // Sort by similarity score descending and return topN
  return Object.entries(similarityMap)
    .sort(([, a], [, b]) => b - a)
    .slice(0, topN)
    .map(([productId, score]) => ({
      productId,
      score,
      reason: 'ITEM_BASED_CF',
    }));
}

/**
 * Computes item-based recommendations for a specific product.
 *
 * Use case:
 * Product Details page -> "People also bought"
 *
 * Logic:
 * Opened product -> compare it with all other products
 * based on users who interacted with both products.
 */
export function computeSimilarItemsForProduct(
  targetProductId: string,
  matrix: UserProductMatrix,
  topN: number = 5,
  minScore: number = 0.1,
  minCommonOrders: number = 1,
): ItemSimilarity[] {
  const productVectors: Record<string, Record<string, number>> = {};

  for (const [userId, products] of Object.entries(matrix)) {
    for (const [productId, score] of Object.entries(products)) {
      if (!productVectors[productId]) {
        productVectors[productId] = {};
      }

      productVectors[productId][userId] = score;
    }
  }

  const targetVector = productVectors[targetProductId];

  // Product has no interactions in the matrix
  if (!targetVector) {
    return [];
  }

  const similarities: ItemSimilarity[] = [];

  for (const [candidateProductId, candidateVector] of Object.entries(
    productVectors,
  )) {
    // Do not recommend the opened product itself
    if (candidateProductId === targetProductId) continue;

    const score = cosineSimilarity(targetVector, candidateVector);

    // Avoid returning products with no real relation
    if (score <= 0) continue;

    similarities.push({
      productId: candidateProductId,
      score,
      reason: 'ITEM_BASED_CF',
    });
  }

  return similarities
    .sort((a, b) => b.score - a.score)
    .slice(0, topN);
}