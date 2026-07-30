/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */
import type { CursorPageInfo, CursorPaginateResponse } from '@shared/types/pagination';

/* -------------------------------------------------------------------------- */
/*                                   Types                                    */
/* -------------------------------------------------------------------------- */
type MonthYearProps = { month: number; year: number };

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

type CategorySalesItem = {
  name: string;
  percentage: number;
};

type CategorySalesResponse = { data: { items: CategorySalesItem[] } };

type OverviewKpi = {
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

type ProductKpis = {
  lowStockAlerts: number;
  deadStock: number;
  avgRotation: number;
};

type ProductKpisResponse = { data: ProductKpis };

type OrderKpis = {
  totalOrders: number;
  totalOrdersGrowth: number;
  cancelled: number;
  cancelledGrowth: number;
  cancellationRate: number;
  cancellationRateGrowth: number;
  avgProcessingHours: number;
  avgProcessingHoursGrowth: number;
};

type OrderKpisResponse = { data: OrderKpis };

type OrdersByStatusItem = { status: string; count: number };
type OrdersByStatusResponse = { data: { items: OrdersByStatusItem[] } };

type OrdersTrendItem = { date: string; orders: number };
type OrdersTrendResponse = { data: { items: OrdersTrendItem[] } };

type OrdersByRegionItem = { region: string; orders: number };
type OrdersByRegionResponse = { data: { items: OrdersByRegionItem[] } };

type OrdersRushHoursItem = { hour: string; orders: number };
type OrdersRushHoursResponse = { data: { items: OrdersRushHoursItem[] } };

type CustomerKpis = {
  newCustomers: number;
  newGrowth: number;
  returningCustomers: number;
  returningGrowth: number;
  inactiveCustomers: number;
  inactiveGrowth: number;
};
type CustomerKpisResponse = { data: CustomerKpis };

type CustomerTrendItem = { date: string; new: number; returning: number };
type CustomerTrendResponse = { data: { items: CustomerTrendItem[] } };

type TopCustomerItem = {
  id: string;
  username: string;
  shopName: string | null;
  userImageUrl: string | null;
  isVerified: boolean;
  revenue: number;
  orders: number;
};
type TopCustomersResponse = { data: { items: TopCustomerItem[] } };

type GeoDistributionItem = { region: string; count: number; percentage: number };
type GeoDistributionResponse = { data: { items: GeoDistributionItem[] } };

type InactiveCustomerItem = {
  id: string;
  username: string;
  shopName: string | null;
  userImageUrl: string | null;
  isVerified: boolean;
  lastOrderDate: string;
  totalRevenue: number;
};
type InactiveCustomersResponse = { data: { items: InactiveCustomerItem[] } };

type PromoKpis = { totalUsage: number; totalRevenue: number; activePromos: number };
type PromoKpisResponse = { data: PromoKpis };

type PromoStatItem = {
  id: string;
  name: string;
  type: 'PERCENTAGE' | 'AMOUNT';
  discountValue: number;
  usageCount: number;
  revenue: number;
  avgBasketImpact: number;
};
type PromoStatsResponse = { data: { items: PromoStatItem[] } };

type StockRotationItem = {
  category: string;
  rotationDays: number;
};

type StockRotationResponse = { data: { items: StockRotationItem[] } };

type LowStockItem = {
  id: string;
  name: string;
  stock: number;
  lowStockThreshold: number;
  imageUrl: string | null;
};

type DeadStockItem = {
  id: string;
  name: string;
  stock: number;
  imageUrl: string | null;
  lastSaleDate: string | null;
};

type StockPanelResponse = {
  data: { lowStock: LowStockItem[]; deadStock: DeadStockItem[] };
};

type RevenueChartPoint = {
  date: string;
  revenue: number;
};

type RevenueChartResponse = { data: { items: RevenueChartPoint[] } };

type UpcomingEventItem = {
  id: string;
  type: 'NOTIFICATION' | 'PROMOTION';
  title: string;
  startsAt: string;
};

type UpcomingEventsResponse = { data: { items: UpcomingEventItem[] } };

type PopularProductItem = {
  id: string;
  name: string;
  price: number;
  imageUrl: string | null;
  category: string;
};

type PopularProductsResponse = CursorPaginateResponse<PopularProductItem>;

type TopProductItem = {
  id: string;
  name: string;
  imageUrl: string | null;
  sales: number;
  revenue: number;
};

type TopProductsResponse = { data: { items: TopProductItem[] } };

type DeadStockCursorItem = DeadStockItem & { category: string | null };

type DeadStockCursorResponse = {
  data: {
    pageInfo: CursorPageInfo;
    nodes: DeadStockCursorItem[];
    total: number;
  };
};

/* -------------------------------------------------------------------------- */
/*                                   Exports                                  */
/* -------------------------------------------------------------------------- */

export type {
  MonthYearProps,
  ActivityType,
  ActorType,
  ActivityItem,
  UserActivityType,
  UserActivityItem,
  CategorySalesItem,
  CategorySalesResponse,
  OverviewKpi,
  OverviewKpiResponse,
  RecentActivityResponse,
  UserActivityResponse,
  ProductKpis,
  ProductKpisResponse,
  OrderKpis,
  OrderKpisResponse,
  OrdersByStatusItem,
  OrdersByStatusResponse,
  OrdersTrendItem,
  OrdersTrendResponse,
  OrdersByRegionItem,
  OrdersByRegionResponse,
  OrdersRushHoursItem,
  OrdersRushHoursResponse,
  CustomerKpis,
  CustomerKpisResponse,
  CustomerTrendItem,
  CustomerTrendResponse,
  TopCustomerItem,
  TopCustomersResponse,
  GeoDistributionItem,
  GeoDistributionResponse,
  InactiveCustomerItem,
  InactiveCustomersResponse,
  PromoKpis,
  PromoKpisResponse,
  PromoStatItem,
  PromoStatsResponse,
  StockRotationItem,
  StockRotationResponse,
  LowStockItem,
  DeadStockItem,
  StockPanelResponse,
  RevenueChartPoint,
  RevenueChartResponse,
  UpcomingEventItem,
  UpcomingEventsResponse,
  PopularProductItem,
  PopularProductsResponse,
  TopProductItem,
  TopProductsResponse,
  DeadStockCursorItem,
  DeadStockCursorResponse,
};
