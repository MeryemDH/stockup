/* -------------------------------------------------------------------------- */
/*                               Dependencies                                 */
/* -------------------------------------------------------------------------- */
import type { CursorPaginateResponse } from '@shared/types/pagination';

/* -------------------------------------------------------------------------- */
/*                                   Types                                    */
/* -------------------------------------------------------------------------- */

export type AnalyticsSummary = {
  totalSessions: number;
  avgSessionDuration: number;
  avgSessionDurationLabel: string;
  totalUsers: number;
  newUsers: number;
  returningUsers: number;
};

export type RushHourItem = {
  dayOfWeek: number;
  dayName: string;
  hour: number;
  hourLabel: string;
  sessions: number;
  orders: number;
};

export type ConversionFunnelStep = {
  step: 'VIEWED' | 'ADDED_TO_CART' | 'CHECKOUT' | 'PURCHASED';
  count: number;
  percentage: number;
};

export type ProductRankingItem = {
  productId: string;
  name: string;
  count: number;
};

export type DevicePlatformItem = {
  platform: 'ANDROID' | 'IOS' | 'OTHER';
  users: number;
  percentage: number;
};

export type SearchTermItem = {
  term: string;
  count: number;
  results: number;
  source: string;
};

export type ZeroResultItem = {
  term: string;
  count: number;
  source: string;
};

export type ViewedNotPurchasedItem = {
  productId: string;
  name: string;
  views: number;
  addedToCart: number;
  purchases: number;
  conversionRate: number;
};

export type ActiveUsersSessionItem = {
  eventDate: string;
  activeUsers: number;
  sessions: number;
};

export type TopCategoryItem = {
  categoryName: string;
  clicks: number;
};

export type OverviewItem = {
  eventName: string;
  total: number;
};

/* -------------------------------------------------------------------------- */
/*                                   API Types                               */
/* -------------------------------------------------------------------------- */

export type RawSummary = {
  total_sessions: number;
  average_session_duration_seconds: number;
  average_session_duration_label: string;
  total_users: number;
  new_users: number;
  returning_users: number;
};

export type RawRushHourNode = {
  day_of_week: number;
  day_name: string;
  hour: number;
  hour_label: string;
  sessions: number;
  commandes: number;
};

export type RawConversionFunnelNode = {
  event_name: string;
  total: number;
};

export type RawDeviceBreakdownNode = {
  platform: string;
  users: number;
  percentage: number;
};

export type RawTopViewedProductNode = {
  product_id: string;
  product_name: string;
  views: number;
};

export type RawTopAddedToCartProductNode = {
  product_id: string;
  product_name: string;
  add_to_cart_count: number;
};

export type RawTopPurchasedProductNode = {
  product_id: string;
  product_name: string;
  purchase_count: number;
};

export type RawViewedNotPurchasedNode = {
  product_id: string;
  product_name: string;
  views: number;
  add_to_cart_count: number;
  purchases: number;
  conversion_rate: number;
};

export type RawTopSearchTermNode = {
  search_term: string;
  source: string;
  average_results_count: number;
  searches: number;
};

export type RawZeroResultSearchNode = {
  search_term: string;
  source: string;
  zero_result_count: number;
};

export type RawActiveUsersSessionNode = {
  event_date: string;
  active_users: number;
  sessions: number;
};

export type RawOverviewNode = {
  event_name: string;
  total: number;
};

export type RawTopCategoryNode = {
  category_name: string;
  clicks: number;
};

/* -------------------------------------------------------------------------- */
/*                             API Response Types                             */
/* -------------------------------------------------------------------------- */

export type ApiGetAnalyticsSummary = { data: RawSummary };
export type ApiGetAvailableDates = { data: { event_date: string }[] };
export type ApiGetRushHours = { data: RawRushHourNode[] };
export type ApiGetConversionFunnel = { data: RawConversionFunnelNode[] };
export type ApiGetDeviceBreakdown = { data: RawDeviceBreakdownNode[] };
export type ApiGetTopCategories = CursorPaginateResponse<RawTopCategoryNode>;
export type ApiGetTopViewedProducts = CursorPaginateResponse<RawTopViewedProductNode>;
export type ApiGetTopAddedToCartProducts = CursorPaginateResponse<RawTopAddedToCartProductNode>;
export type ApiGetTopPurchasedProducts = CursorPaginateResponse<RawTopPurchasedProductNode>;
export type ApiGetViewedNotPurchasedProducts = CursorPaginateResponse<RawViewedNotPurchasedNode>;
export type ApiGetTopSearchTerms = CursorPaginateResponse<RawTopSearchTermNode>;
export type ApiGetZeroResultSearches = CursorPaginateResponse<RawZeroResultSearchNode>;
export type ApiGetActiveUsersSessions = CursorPaginateResponse<RawActiveUsersSessionNode>;
export type ApiGetOverview = CursorPaginateResponse<RawOverviewNode>;
