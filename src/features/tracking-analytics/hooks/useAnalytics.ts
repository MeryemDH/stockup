/* -------------------------------------------------------------------------- */
/*                               Dependencies                                 */
/* -------------------------------------------------------------------------- */
import { useGetAnalyticsSummary } from '../api/get-analytics-summary';
import { useGetOverview } from '../api/get-overview';
import { useGetRushHours } from '../api/get-rush-hours';
import { useGetConversionFunnel } from '../api/get-conversion-funnel';
import { useGetDeviceBreakdown } from '../api/get-device-breakdown';
import { useGetTopViewedProducts } from '../api/get-top-viewed-products';
import { useGetTopAddedToCartProducts } from '../api/get-top-added-to-cart-products';
import { useGetTopPurchasedProducts } from '../api/get-top-purchased-products';
import { useGetViewedNotPurchasedProducts } from '../api/get-viewed-not-purchased-products';
import { useGetTopSearchTerms } from '../api/get-top-search-terms';
import { useGetZeroResultSearches } from '../api/get-zero-result-searches';
import { useGetTopCategories } from '../api/get-top-categories';
import { useGetAvailableDates } from '../api/get-available-dates';
import type {
  AnalyticsSummary,
  RushHourItem,
  ConversionFunnelStep,
  ProductRankingItem,
  DevicePlatformItem,
  SearchTermItem,
  ZeroResultItem,
  ViewedNotPurchasedItem,
  OverviewItem,
  TopCategoryItem,
} from '../types';
import { EVENT_NAME_TO_STEP, FUNNEL_EVENT_ORDER } from '../constants/tracking-analytics';

/* -------------------------------------------------------------------------- */
/*                            Normalized Hooks                                */
/* -------------------------------------------------------------------------- */

export const useAvailableDates = () => {
  const query = useGetAvailableDates();
  const dates: string[] = query.data?.data.map((d) => d.event_date) ?? [];
  return { ...query, dates };
};

export const useAnalyticsOverview = ({ date }: { date?: string } = {}) => {
  const query = useGetAnalyticsSummary({ date });
  const raw = query.data?.data;
  const data: AnalyticsSummary | undefined = raw
    ? {
        totalSessions: raw.total_sessions,
        avgSessionDuration: raw.average_session_duration_seconds,
        avgSessionDurationLabel: raw.average_session_duration_label,
        totalUsers: raw.total_users,
        newUsers: raw.new_users,
        returningUsers: raw.returning_users,
      }
    : undefined;
  return { ...query, data };
};

export const useRushHours = ({ date }: { date?: string } = {}) => {
  const query = useGetRushHours({ date });
  const data: RushHourItem[] =
    query.data?.data.map((item) => ({
      dayOfWeek: item.day_of_week,
      dayName: item.day_name,
      hour: item.hour,
      hourLabel: item.hour_label,
      sessions: item.sessions,
      orders: item.commandes,
    })) ?? [];
  return { ...query, data };
};

export const useConversionFunnel = ({ date }: { date?: string } = {}) => {
  const query = useGetConversionFunnel({ date });
  const rows = query.data?.data ?? [];
  const viewedTotal = rows.find((r) => r.event_name === 'view_item')?.total ?? 0;
  const data: ConversionFunnelStep[] = FUNNEL_EVENT_ORDER.map((eventName) => {
    const count = rows.find((r) => r.event_name === eventName)?.total ?? 0;
    return {
      step: EVENT_NAME_TO_STEP[eventName],
      count,
      percentage: viewedTotal > 0 ? Math.round((count / viewedTotal) * 100) : 0,
    };
  });
  return { ...query, data };
};

export const useDeviceBreakdown = ({ date }: { date?: string } = {}) => {
  const query = useGetDeviceBreakdown({ date });
  const data: DevicePlatformItem[] =
    query.data?.data.map((item) => ({
      platform: item.platform as DevicePlatformItem['platform'],
      users: item.users,
      percentage: item.percentage,
    })) ?? [];
  return { ...query, data };
};

export const useTopViewedProducts = () => {
  const query = useGetTopViewedProducts();
  const data: ProductRankingItem[] =
    query.data?.data.nodes.map((item) => ({
      productId: item.product_id,
      name: item.product_name,
      count: item.views,
    })) ?? [];
  return { ...query, data };
};

export const useTopAddedToCartProducts = () => {
  const query = useGetTopAddedToCartProducts();
  const data: ProductRankingItem[] =
    query.data?.data.nodes.map((item) => ({
      productId: item.product_id,
      name: item.product_name,
      count: item.add_to_cart_count,
    })) ?? [];
  return { ...query, data };
};

export const useTopPurchasedProducts = () => {
  const query = useGetTopPurchasedProducts();
  const data: ProductRankingItem[] =
    query.data?.data.nodes.map((item) => ({
      productId: item.product_id,
      name: item.product_name,
      count: item.purchase_count,
    })) ?? [];
  return { ...query, data };
};

export const useViewedNotPurchasedProducts = () => {
  const query = useGetViewedNotPurchasedProducts();
  const data: ViewedNotPurchasedItem[] =
    query.data?.data.nodes.map((item) => ({
      productId: item.product_id,
      name: item.product_name,
      views: item.views,
      addedToCart: item.add_to_cart_count,
      purchases: item.purchases,
      conversionRate: item.conversion_rate,
    })) ?? [];
  return { ...query, data };
};

export const useTopSearchTerms = () => {
  const query = useGetTopSearchTerms();
  const data: SearchTermItem[] =
    query.data?.data.nodes.map((item) => ({
      term: item.search_term,
      count: item.searches,
      results: Math.round(item.average_results_count ?? 0),
      source: item.source,
    })) ?? [];
  return { ...query, data };
};

export const useZeroResultSearches = () => {
  const query = useGetZeroResultSearches();
  const data: ZeroResultItem[] =
    query.data?.data.nodes.map((item) => ({
      term: item.search_term,
      count: item.zero_result_count,
      source: item.source,
    })) ?? [];
  return { ...query, data };
};

export const useOverview = ({
  queryParamsInput,
}: { queryParamsInput?: { limit?: number; cursor?: string; date?: string } } = {}) => {
  const query = useGetOverview({ queryParamsInput });
  const data: OverviewItem[] =
    query.data?.data.nodes.map((item) => ({
      eventName: item.event_name,
      total: item.total,
    })) ?? [];
  const pageInfo = query.data?.data.pageInfo;
  return { ...query, data, pageInfo };
};

export const useTopCategories = ({ date }: { date?: string } = {}) => {
  const query = useGetTopCategories({ queryParamsInput: { limit: 20, date } });
  const data: TopCategoryItem[] =
    query.data?.data.nodes.map((item) => ({
      categoryName: item.category_name,
      clicks: item.clicks,
    })) ?? [];
  return { ...query, data };
};
