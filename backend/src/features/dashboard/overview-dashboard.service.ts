/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */

import { Injectable } from '@nestjs/common';
import { DatabaseService } from 'src/database/database.service';
import { RevenueChartResponseDto } from './dto/responses/revenue-chart.dto';
import {
  UpcomingEventItemDto,
  UpcomingEventsResponseDto,
} from './dto/responses/upcoming-events.dto';
import {
  CategorySalesItemDto,
  CategorySalesResponseDto,
} from './dto/responses/category-sales.dto';
import { OverviewKpiDto } from './dto/responses/overview-kpi.dto';

/* -------------------------------------------------------------------------- */
/*                              Dashboard Service                              */
/* -------------------------------------------------------------------------- */
@Injectable()
export class OverviewDashboardService {
  constructor(private readonly databaseService: DatabaseService) {}

  /* ======================== getOverviewKpis ======================== */
  async getOverviewKpis(month: number, year: number): Promise<OverviewKpiDto> {
    const start = new Date(year, month - 1, 1);
    const end = new Date(year, month, 1);
    const prevStart = new Date(year, month - 2, 1);
    const prevEnd = new Date(year, month - 1, 1);

    const [
      revenueCurrent,
      revenuePrevious,
      ordersCurrent,
      ordersPrevious,
      activeCustomersCurrent,
      activeCustomersPrevious,
      totalActiveVerified,
      lowStock,
      activePromos,
      everDeliveredOverview,
    ] = await Promise.all([
      /* KPI 1 — total revenue month selection */
      this.databaseService.order.aggregate({
        _sum: { totalAmount: true },
        where: { status: 'DELIVERED', createdAt: { gte: start, lt: end } },
      }),
      /* KPI 1 — total revenue previous month */
      this.databaseService.order.aggregate({
        _sum: { totalAmount: true },
        where: {
          status: 'DELIVERED',
          createdAt: { gte: prevStart, lt: prevEnd },
        },
      }),
      /* KPI 2 —  Commandes mois sélectionné (hors annulées/remboursées) */
      this.databaseService.order.count({
        where: {
          status: { notIn: ['CANCELLED', 'REFUNDED'] },
          createdAt: { gte: start, lt: end },
        },
      }),
      /* KPI 2 — Commandes mois précédent */
      this.databaseService.order.count({
        where: {
          status: { notIn: ['CANCELLED', 'REFUNDED'] },
          createdAt: { gte: prevStart, lt: prevEnd },
        },
      }),
      /* KPI 4 — Clients distincts ayant commandé ce mois (pour filtrer actifs+vérifiés) */
      this.databaseService.order.findMany({
        distinct: ['userId'],
        where: { createdAt: { gte: start, lt: end } },
        select: { user: { select: { accountStatus: true, isVerified: true } } },
      }),
      /* KPI 4 — Même chose mois précédent */
      this.databaseService.order.findMany({
        distinct: ['userId'],
        where: { createdAt: { gte: prevStart, lt: prevEnd } },
        select: { user: { select: { accountStatus: true, isVerified: true } } },
      }),
      /* KPI 5 — Dénominateur conversion : tous clients actifs+vérifiés */
      this.databaseService.user.count({
        where: {
          role: 'CUSTOMER',
          accountStatus: 'ACTIVE',
          isVerified: true,
          deletedAt: null,
        },
      }),
      /* KPI 7 — Products below their low-stock threshold (current state, month-agnostic) */
      this.databaseService.product.findMany({
        where: { isActive: true, deletedAt: null },
        select: {
          id: true,
          stock: true,
          stockStatus: true,
          lowStockThreshold: true,
        },
      }),
      /* KPI 8 — Promotions actives (état actuel, ignore mois) */
      this.databaseService.discount.count({
        where: { startDate: { lte: new Date() }, endDate: { gte: new Date() } },
      }),
      /* KPI 7 helper — products ever sold in a delivered order */
      this.databaseService.orderItem.findMany({
        distinct: ['productId'],
        where: { order: { status: 'DELIVERED' } },
        select: { productId: true },
      }),
    ]);

    const calcGrowth = (curr: number, prev: number): number => {
      if (prev === 0) return 0;
      return +(((curr - prev) / prev) * 100).toFixed(1);
    };

    const filterActiveVerified = (
      orders: Array<{ user: { accountStatus: string; isVerified: boolean } }>,
    ) =>
      orders.filter(
        (o) => o.user.accountStatus === 'ACTIVE' && o.user.isVerified,
      ).length;

    const revCurr = revenueCurrent._sum.totalAmount ?? 0;
    const revPrev = revenuePrevious._sum.totalAmount ?? 0;

    const avgCurr = ordersCurrent > 0 ? revCurr / ordersCurrent : 0;
    const avgPrev = ordersPrevious > 0 ? revPrev / ordersPrevious : 0;

    const activeCustomersCurr = filterActiveVerified(activeCustomersCurrent);
    const activeCustomersPrev = filterActiveVerified(activeCustomersPrevious);

    const convCurr =
      totalActiveVerified > 0
        ? (activeCustomersCurr / totalActiveVerified) * 100
        : 0;
    const convPrev =
      totalActiveVerified > 0
        ? (activeCustomersPrev / totalActiveVerified) * 100
        : 0;

    return {
      totalRevenue: +revCurr.toFixed(2),
      revenueGrowth: calcGrowth(revCurr, revPrev),
      totalOrders: ordersCurrent,
      ordersGrowth: calcGrowth(ordersCurrent, ordersPrevious),
      avgBasket: +avgCurr.toFixed(2),
      avgBasketGrowth: calcGrowth(avgCurr, avgPrev),
      activeCustomers: activeCustomersCurr,
      customersGrowth: calcGrowth(activeCustomersCurr, activeCustomersPrev),
      conversionRate: +convCurr.toFixed(2),
      conversionGrowth: calcGrowth(convCurr, convPrev),
      revenuePerCustomer: +(
        activeCustomersCurr > 0 ? revCurr / activeCustomersCurr : 0
      ).toFixed(2),
      lowStockAlerts: (() => {
        const everSoldSet = new Set(
          everDeliveredOverview.map((i) => i.productId),
        );
        return lowStock.filter(
          (p) =>
            p.stockStatus === 'LOW_STOCK' &&
            p.stock < p.lowStockThreshold &&
            everSoldSet.has(p.id),
        ).length;
      })(),
      activePromotions: activePromos,
    };
  }

  /* ======================== getCategorySales ======================== */
  async getCategorySales(
    month: number,
    year: number,
  ): Promise<CategorySalesResponseDto> {
    const start = new Date(year, month - 1, 1);
    const end = new Date(year, month, 1);

    const orderItems = await this.databaseService.orderItem.findMany({
      where: {
        order: {
          status: 'DELIVERED',
          createdAt: { gte: start, lt: end },
        },
      },
      select: {
        subtotalAfterDiscount: true,
        product: {
          select: {
            categories: {
              where: { isActive: true, isPopular: false, isNew: false },
              select: {
                id: true,
                displayNameKey: {
                  select: {
                    translations: { select: { text: true, language: true } },
                  },
                },
              },
            },
          },
        },
      },
    });

    const categoryMap = new Map<string, { name: string; revenue: number }>();

    for (const item of orderItems) {
      for (const category of item.product.categories) {
        const name =
          category.displayNameKey.translations.find((t) => t.language === 'FR')
            ?.text ??
          category.displayNameKey.translations.find((t) => t.language === 'EN')
            ?.text ??
          category.displayNameKey.translations[0]?.text ??
          '—';

        const existing = categoryMap.get(category.id);
        if (existing) {
          existing.revenue += item.subtotalAfterDiscount;
        } else {
          categoryMap.set(category.id, {
            name,
            revenue: item.subtotalAfterDiscount,
          });
        }
      }
    }

    const totalRevenue = Array.from(categoryMap.values()).reduce(
      (sum, c) => sum + c.revenue,
      0,
    );

    const items: CategorySalesItemDto[] = Array.from(categoryMap.values())
      .sort((a, b) => b.revenue - a.revenue)
      .slice(0, 5)
      .map((c) => ({
        name: c.name,
        percentage:
          totalRevenue > 0 ? +((c.revenue / totalRevenue) * 100).toFixed(1) : 0,
      }));

    return { items };
  }

  /* ======================== getRevenueChart ======================== */
  async getRevenueChart(
    month: number,
    year: number,
  ): Promise<RevenueChartResponseDto> {
    const start = new Date(year, month - 1, 1);
    const end = new Date(year, month, 1);
    const daysInMonth = new Date(year, month, 0).getDate();

    const orders = await this.databaseService.order.findMany({
      where: { status: 'DELIVERED', createdAt: { gte: start, lt: end } },
      select: { totalAmount: true, createdAt: true },
    });

    const map = new Map<number, number>();
    for (let d = 1; d <= daysInMonth; d++) map.set(d, 0);
    for (const order of orders) {
      const day = order.createdAt.getDate();
      map.set(day, (map.get(day) ?? 0) + order.totalAmount);
    }

    const items = Array.from(map.entries()).map(([day, revenue]) => ({
      date: String(day).padStart(2, '0'),
      revenue: +revenue.toFixed(2),
    }));

    return { items };
  }

  /* ======================== getUpcomingEvents ======================== */
  async getUpcomingEvents(
    month?: number,
    year?: number,
  ): Promise<UpcomingEventsResponseDto> {
    const now = new Date();

    const dateFilter =
      month && year
        ? { gte: new Date(year, month - 1, 1), lt: new Date(year, month, 1) }
        : { gt: now };

    const [notifications, discounts] = await Promise.all([
      this.databaseService.customNotification.findMany({
        where: { status: 'SCHEDULED', scheduledAt: dateFilter },
        orderBy: { scheduledAt: 'asc' },
        take: 10,
        select: {
          id: true,
          scheduledAt: true,
          titleKey: {
            select: {
              translations: { select: { text: true, language: true } },
            },
          },
        },
      }),
      this.databaseService.discount.findMany({
        where: { startDate: dateFilter },
        orderBy: { startDate: 'asc' },
        take: 10,
        select: { id: true, name: true, startDate: true },
      }),
    ]);

    const items: UpcomingEventItemDto[] = [
      ...notifications.map((n) => ({
        id: n.id,
        type: 'NOTIFICATION' as const,
        title:
          n.titleKey.translations.find((t) => t.language === 'FR')?.text ??
          n.titleKey.translations.find((t) => t.language === 'EN')?.text ??
          n.titleKey.translations[0]?.text ??
          '—',
        startsAt: n.scheduledAt,
      })),
      ...discounts.map((d) => ({
        id: d.id,
        type: 'PROMOTION' as const,
        title: d.name,
        startsAt: d.startDate,
      })),
    ];

    items.sort((a, b) => a.startsAt.getTime() - b.startsAt.getTime());

    return { items: items.slice(0, 10) };
  }
}
