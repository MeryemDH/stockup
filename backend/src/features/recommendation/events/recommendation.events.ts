/* ************************************************************************** */
/*                          Recommendation Events                             */
/* ************************************************************************** */

export const RECOMMENDATION_EVENTS = {
  ORDER_CONFIRMED: 'recommendation.order.confirmed',
} as const;

export interface RecommendationOrderConfirmedEvent {
  userId: string;
  orderId: string;
}