/* -------------------------------------------------------------------------- */
/*                                   Types                                    */
/* -------------------------------------------------------------------------- */
type ActivityType = 'NEW_ORDER' | 'NEW_CUSTOMER' | 'ORDER_STATUS_CHANGED';
type ActorType = 'CUSTOMER' | 'SUPPORT' | 'ADMIN';

type ActivityItem = {
  type: ActivityType;
  actorType: ActorType;
  username: string;
  userId: string;
  orderId?: string;
  orderNumber?: string;
  orderStatus?: string;
  createdAt: string;
};

type UserActivityType =
  | 'CREATED_PRODUCT'
  | 'UPDATED_PRODUCT'
  | 'CREATED_CATEGORY'
  | 'UPDATED_CATEGORY'
  | 'CREATED_DISCOUNT'
  | 'UPDATED_DISCOUNT';

type UserActivityItem = {
  type: UserActivityType;
  entityId: string;
  entityName: string;
  createdAt: string;
};

/* -------------------------------------------------------------------------- */
/*                                    Api types                               */
/* -------------------------------------------------------------------------- */
type RecentActivityResponse = {
  data: { items: ActivityItem[]; hasNextPage: boolean };
};

type UserActivityResponse = { data: { items: UserActivityItem[]; hasNextPage: boolean } };

export type { ActivityItem, UserActivityItem, RecentActivityResponse, UserActivityResponse , ActivityType, ActorType, UserActivityType };
