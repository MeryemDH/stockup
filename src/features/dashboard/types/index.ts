/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */
import type { CursorPageInfo, CursorPaginateResponse } from '@shared/types/pagination';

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
  | 'UPDATED_DISCOUNT'
  | 'CHANGED_ORDER_STATUS';

type UserActivityItem = {
  type: UserActivityType;
  entityId: string;
  entityName: string;
  createdAt: string;
};

/* -------------------------------------------------------------------------- */
/*                                    Api types                               */
/* -------------------------------------------------------------------------- */

export type CategorySalesItem = {
  name: string;
  percentage: number;
};

type CategorySalesResponse = { data: { items: CategorySalesItem[] } };

export type OverviewKpi = {
  totalRevenue: number;
  revenueGrowth: number;
  totalOrders: number;
  ordersGrowth: number;
  avgBasket: number;
  avgBasketGrowth: number;
  activeCustomers: number;
  customersGrowth: number;
  conversionRate: number;
  conversionGrowth: number;
  revenuePerCustomer: number;
  lowStockAlerts: number;
  activePromotions: number;
};

type OverviewKpiResponse = { data: OverviewKpi };

type RecentActivityResponse = {
  data: { items: ActivityItem[]; hasNextPage: boolean };
};

type UserActivityResponse = { data: { items: UserActivityItem[]; hasNextPage: boolean } };

export type ProductKpis = {
  lowStockAlerts: number;
  deadStock: number;
  avgRotation: number;
};

type ProductKpisResponse = { data: ProductKpis };

export type OrderKpis = {
  totalOrders: number;
  totalOrdersGrowth: number;
  cancelled: number;
  cancelledGrowth: number;
  cancellationRate: number;
  cancellationRateGrowth: number;
  avgProcessingHours: number;
  avgProcessingHoursGrowth: number;
};

export type OrderKpisResponse = { data: OrderKpis };

export type OrdersByStatusItem = { status: string; count: number };
export type OrdersByStatusResponse = { data: { items: OrdersByStatusItem[] } };

export type OrdersTrendItem = { date: string; orders: number };
export type OrdersTrendResponse = { data: { items: OrdersTrendItem[] } };

export type OrdersByRegionItem = { region: string; orders: number };
export type OrdersByRegionResponse = { data: { items: OrdersByRegionItem[] } };

export type OrdersRushHoursItem = { hour: string; orders: number };
export type OrdersRushHoursResponse = { data: { items: OrdersRushHoursItem[] } };

export type CustomerKpis = {
  newCustomers: number;
  newGrowth: number;
  returningCustomers: number;
  returningGrowth: number;
  inactiveCustomers: number;
  inactiveGrowth: number;
};
export type CustomerKpisResponse = { data: CustomerKpis };

export type CustomerTrendItem = { date: string; new: number; returning: number };
export type CustomerTrendResponse = { data: { items: CustomerTrendItem[] } };

export type TopCustomerItem = {
  id: string;
  username: string;
  shopName: string | null;
  userImageUrl: string | null;
  isVerified: boolean;
  revenue: number;
  orders: number;
};
export type TopCustomersResponse = { data: { items: TopCustomerItem[] } };

export type GeoDistributionItem = { region: string; count: number; percentage: number };
export type GeoDistributionResponse = { data: { items: GeoDistributionItem[] } };

export type InactiveCustomerItem = {
  id: string;
  username: string;
  shopName: string | null;
  userImageUrl: string | null;
  isVerified: boolean;
  lastOrderDate: string;
  totalRevenue: number;
};
export type InactiveCustomersResponse = { data: { items: InactiveCustomerItem[] } };

export type PromoKpis = { totalUsage: number; totalRevenue: number; activePromos: number };
export type PromoKpisResponse = { data: PromoKpis };

export type PromoStatItem = {
  id: string;
  name: string;
  type: 'PERCENTAGE' | 'AMOUNT';
  discountValue: number;
  usageCount: number;
  revenue: number;
  avgBasketImpact: number;
};
export type PromoStatsResponse = { data: { items: PromoStatItem[] } };

export type StockRotationItem = {
  category: string;
  rotationDays: number;
};

type StockRotationResponse = { data: { items: StockRotationItem[] } };

export type LowStockItem = {
  id: string;
  name: string;
  stock: number;
  lowStockThreshold: number;
  imageUrl: string | null;
};

export type DeadStockItem = {
  id: string;
  name: string;
  stock: number;
  imageUrl: string | null;
  lastSaleDate: string | null;
};

type StockPanelResponse = {
  data: { lowStock: LowStockItem[]; deadStock: DeadStockItem[] };
};

export type RevenueChartPoint = {
  date: string;
  revenue: number;
};

type RevenueChartResponse = { data: { items: RevenueChartPoint[] } };

export type UpcomingEventItem = {
  id: string;
  type: 'NOTIFICATION' | 'PROMOTION';
  title: string;
  startsAt: string;
};

type UpcomingEventsResponse = { data: { items: UpcomingEventItem[] } };

export type PopularProductItem = {
  id: string;
  name: string;
  price: number;
  imageUrl: string | null;
  category: string;
};

type PopularProductsResponse = CursorPaginateResponse<PopularProductItem>;

export type TopProductItem = {
  id: string;
  name: string;
  imageUrl: string | null;
  sales: number;
  revenue: number;
};

type TopProductsResponse = { data: { items: TopProductItem[] } };

export type DeadStockCursorItem = DeadStockItem & { category: string | null };

type DeadStockCursorResponse = {
  data: {
    pageInfo: CursorPageInfo;
    nodes: DeadStockCursorItem[];
    total: number;
  };
};

export type {
  ProductKpisResponse,
  StockRotationResponse,
  StockPanelResponse,
  ActivityItem,
  UserActivityItem,
  RecentActivityResponse,
  UserActivityResponse,
  ActivityType,
  ActorType,
  UserActivityType,
  OverviewKpiResponse,
  CategorySalesResponse,
  UpcomingEventsResponse,
  RevenueChartResponse,
  PopularProductsResponse,
  TopProductsResponse,
  DeadStockCursorResponse,
};
