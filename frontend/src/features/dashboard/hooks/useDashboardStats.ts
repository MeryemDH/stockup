import { useQuery } from '@tanstack/react-query';
import {
  mockOrders,
  mockProducts,
  mockPromos,
  mockDashboardStats,
  mockCalendarEvents
} from '../mock-data';

export interface DashboardOverview {
  totalRevenue: number;
  revenueGrowth: number;
  totalOrders: number;
  ordersGrowth: number;
  activeCustomers: number;
  customersGrowth: number;
  lowStockAlerts: number;
  activePromotions: number;
  conversionRate: number;
  conversionGrowth: number;
  totalProductsSold: number;
  productsSoldGrowth: number;
}

export interface RevenueDataPoint {
  date: string;
  revenue: number;
  orders: number;
}
export interface OrdersByStatus {
  status: string;
  count: number;
  color: string;
}
export interface TopProduct {
  id: string;
  name: string;
  imageUrl?: string;
  sales: number;
  revenue: number;
}
export interface RecentOrder {
  id: string;
  customerId: string;
  username: string;
  date: string;
  total: number;
  status: string;
}
export interface UpcomingEvent {
  id: string;
  title: string;
  type: string;
  startsIn: string;
  startDate: string;
}
export interface CategorySale {
  name: string;
  percentage: number;
  color: string;
}

const wrap = <T>(data: T) => Promise.resolve(data);

export const useDashboardOverview = () =>
  useQuery({
    queryKey: ['dashboard-overview'],
    queryFn: () =>
      wrap<DashboardOverview>({
        totalRevenue: mockDashboardStats.totalRevenue,
        revenueGrowth: 12.5,
        totalOrders: mockDashboardStats.totalOrders,
        ordersGrowth: 8.2,
        activeCustomers: mockDashboardStats.activeCustomers,
        customersGrowth: 5.1,
        lowStockAlerts: mockDashboardStats.lowStockProducts,
        activePromotions: mockPromos.filter((p) => p.status === 'ACTIVE')
          .length,
        conversionRate: 3.47,
        conversionGrowth: 0.6,
        totalProductsSold: 1842,
        productsSoldGrowth: 14.8
      }),
    staleTime: 60_000
  });

const REV_DAY: RevenueDataPoint[] = Array.from({ length: 24 }, (_, h) => ({
  date: `${String(h).padStart(2, '0')}h`,
  revenue: Math.round(200 + Math.sin(h / 3) * 600 + Math.random() * 400),
  orders: Math.round(2 + Math.abs(Math.sin(h / 4)) * 12)
}));
const REV_WEEK: RevenueDataPoint[] = [
  'Lun',
  'Mar',
  'Mer',
  'Jeu',
  'Ven',
  'Sam',
  'Dim'
].map((d, i) => ({
  date: d,
  revenue: 3200 + i * 450 + Math.round(Math.random() * 800),
  orders: 18 + i * 3 + Math.round(Math.random() * 5)
}));
const REV_MONTH: RevenueDataPoint[] = [
  'Avr',
  'Mai',
  'Jun',
  'Jul',
  'Aoû',
  'Sep',
  'Oct',
  'Nov',
  'Déc',
  'Jan',
  'Fév',
  'Mar'
].map((m, i) => ({
  date: m,
  revenue: 12000 + i * 1400 + Math.round(Math.random() * 3000),
  orders: 80 + i * 12
}));

export const useDashboardRevenue = (
  period: 'day' | 'week' | 'month' = 'month'
) =>
  useQuery({
    queryKey: ['dashboard-revenue', period],
    queryFn: () =>
      wrap<RevenueDataPoint[]>(
        period === 'day' ? REV_DAY : period === 'week' ? REV_WEEK : REV_MONTH
      ),
    staleTime: 60_000
  });

export const useDashboardOrdersByStatus = () =>
  useQuery({
    queryKey: ['dashboard-orders-status'],
    queryFn: () =>
      wrap<OrdersByStatus[]>(
        Object.entries(mockDashboardStats.ordersByStatus).map(
          ([status, count]) => ({
            status,
            count: count as number,
            color: ''
          })
        )
      ),
    staleTime: 60_000
  });

export const useDashboardTopProducts = () =>
  useQuery({
    queryKey: ['dashboard-top-products'],
    queryFn: () =>
      wrap<TopProduct[]>(
        mockProducts.slice(0, 5).map((p, i) => ({
          id: p.id,
          name: p.productDisplayName.originalText,
          imageUrl: p.images[0]?.url,
          sales: 120 - i * 18,
          revenue: (120 - i * 18) * p.price
        }))
      ),
    staleTime: 60_000
  });

export const useDashboardRecentOrders = () =>
  useQuery({
    queryKey: ['dashboard-recent-orders'],
    queryFn: () =>
      wrap<RecentOrder[]>(
        mockOrders.slice(0, 5).map((o) => ({
          id: o.id,
          customerId: '',
          username: o.username,
          date: o.createdAt instanceof Date ? o.createdAt.toISOString() : o.createdAt,
          total: o.totalAmount,
          status: o.status
        }))
      ),
    staleTime: 30_000
  });

function formatStartsIn(iso: string): string {
  const diffMs = new Date(iso).getTime() - Date.now();
  const days = Math.floor(diffMs / 86400000);
  const hours = Math.floor(diffMs / 3600000);
  if (days >= 1) return `Dans ${days} jour${days > 1 ? 's' : ''}`;
  if (hours >= 1) return `Dans ${hours} heure${hours > 1 ? 's' : ''}`;
  if (diffMs > 0) return "Dans moins d'1h";
  return 'En cours';
}

export const useDashboardUpcomingEvents = () =>
  useQuery({
    queryKey: ['dashboard-upcoming-events'],
    queryFn: () =>
      wrap<UpcomingEvent[]>(
        mockCalendarEvents
          .filter((e) => new Date(e.startDate).getTime() >= Date.now())
          .sort(
            (a, b) =>
              new Date(a.startDate).getTime() - new Date(b.startDate).getTime()
          )
          .slice(0, 5)
          .map((e) => ({
            id: e.id,
            title: e.title,
            type: e.type,
            startsIn: formatStartsIn(e.startDate),
            startDate: e.startDate
          }))
      ),
    staleTime: 60_000
  });

export const useDashboardCategorySales = () =>
  useQuery({
    queryKey: ['dashboard-category-sales'],
    queryFn: () =>
      wrap<CategorySale[]>([
        { name: 'Électronique', percentage: 38, color: '' },
        { name: 'Vêtements', percentage: 24, color: '' },
        { name: 'Sport', percentage: 18, color: '' },
        { name: 'Maison & Déco', percentage: 12, color: '' },
        { name: 'Autres', percentage: 8, color: '' }
      ]),
    staleTime: 60_000
  });
