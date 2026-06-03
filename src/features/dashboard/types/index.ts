/* -------------------------------------------------------------------------- */
/*                                 Types                                      */
/* -------------------------------------------------------------------------- */

type ActivityType = 'NEW_ORDER' | 'NEW_CUSTOMER' | 'ORDER_STATUS_CHANGED';

type ActorType = 'CUSTOMER' | 'SUPPORT' | 'ADMIN';

type UserActivityType =
  | 'CREATED_PRODUCT'
  | 'UPDATED_PRODUCT'
  | 'CREATED_CATEGORY'
  | 'UPDATED_CATEGORY'
  | 'CREATED_DISCOUNT'
  | 'UPDATED_DISCOUNT';

export type { ActivityType, ActorType, UserActivityType };
