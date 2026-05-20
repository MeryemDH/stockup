/* ************************************************************************** */
/*                                Types                                       */
/* ************************************************************************** */

export interface FrequentlyReorderedOrderItem {
  productId: string;
  orderId: string;
  quantity?: number | null;
  orderedAt: Date;
}

export interface FrequentlyReorderedScore {
  productId: string;
  score: number;
  reason: string;
}

/* -------------------------------------------------------------------------- */
/*                    Frequently Reordered Algorithm                          */
/* -------------------------------------------------------------------------- */

/**
 * Products often reordered by the same client.
 *
 * Logic:
 * 1. Get all order items of the current user.
 * 2. Group items by product.
 * 3. Count in how many different orders each product appears.
 * 4. Compute recency from the last order date.
 * 5. Use total quantity only as a small bonus.
 * 6. Return the most frequently and recently reordered products.
 *
 * Formula:
 * score = F * 10 + R * 3 + Q * 0.01
 *
 * F = frequency: number of different orders containing this product.
 * R = recency score between 0 and 5.
 * Q = total quantity ordered.
 */
export function computeFrequentlyReorderedScores(
  orderItems: FrequentlyReorderedOrderItem[],
  topN: number = 20,
): FrequentlyReorderedScore[] {
  if (orderItems.length === 0) {
    return [];
  }

  const productOrdersMap: Record<string, Set<string>> = {};
  const quantityMap: Record<string, number> = {};
  const lastOrderedAtMap: Record<string, Date> = {};

  for (const item of orderItems) {
    if (!productOrdersMap[item.productId]) {
      productOrdersMap[item.productId] = new Set<string>();
    }

    productOrdersMap[item.productId].add(item.orderId);

    quantityMap[item.productId] =
      (quantityMap[item.productId] ?? 0) + (item.quantity ?? 1);

    const currentLastOrderedAt = lastOrderedAtMap[item.productId];

    if (!currentLastOrderedAt || item.orderedAt > currentLastOrderedAt) {
      lastOrderedAtMap[item.productId] = item.orderedAt;
    }
  }

  return Object.entries(productOrdersMap)
    .map(([productId, orderIds]) => {
      const frequency = orderIds.size;
      const totalQuantity = quantityMap[productId] ?? 0;
      const lastOrderedAt = lastOrderedAtMap[productId];

      const frequencyScore = frequency * 10;
      const recencyScore = computeRecencyScore(lastOrderedAt) * 3;
      const quantityBonus = totalQuantity * 0.01;

      return {
        productId,
        score: frequencyScore + recencyScore + quantityBonus,
        reason: 'FREQUENTLY_REORDERED',
      };
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, topN);
}

/**
 * Recency score between 0 and 5.
 *
 * Recent purchase = higher score.
 * Old purchase = lower score.
 */    
function computeRecencyScore(lastOrderedAt: Date): number {
  const now = new Date();

  const diffInMs = now.getTime() - lastOrderedAt.getTime();
  const diffInDays = diffInMs / (1000 * 60 * 60 * 24);

  if (diffInDays <= 7) return 5;
  if (diffInDays <= 30) return 4;
  if (diffInDays <= 90) return 3;
  if (diffInDays <= 180) return 2;
  if (diffInDays <= 365) return 1;

  return 0;
}