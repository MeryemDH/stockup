/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */

import { Injectable } from '@nestjs/common';
import { DatabaseService } from 'src/database/database.service';
import { OrderStatus } from '@prisma/client';
import { Role, StockStatus } from 'src/utils/enums';
import {
  ActivityItemDto,
  RecentActivityResponseDto,
} from './dto/responses/recent-activity.dto';
import {
  UserActivityItemDto,
  UserActivityResponseDto,
} from './dto/responses/user-activity.dto';
import {
  StockAlertProductDto,
  StockAlertsResponseDto,
} from './dto/responses/stock-alerts.dto';
import { OverviewKpiDto } from './dto/responses/overview-kpi.dto';
import {
  CategorySalesItemDto,
  CategorySalesResponseDto,
} from './dto/responses/category-sales.dto';
import {
  UpcomingEventItemDto,
  UpcomingEventsResponseDto,
} from './dto/responses/upcoming-events.dto';
import { RevenueChartResponseDto } from './dto/responses/revenue-chart.dto';
import { ProductKpisDto } from './dto/responses/product-kpis.dto';
import { OrderKpisDto } from './dto/responses/order-kpis.dto';
import {
  OrdersByStatusItemDto,
  OrdersByStatusResponseDto,
} from './dto/responses/orders-by-status.dto';
import {
  OrdersTrendItemDto,
  OrdersTrendResponseDto,
} from './dto/responses/orders-trend.dto';
import {
  OrdersByRegionItemDto,
  OrdersByRegionResponseDto,
} from './dto/responses/orders-by-region.dto';
import {
  OrdersRushHoursItemDto,
  OrdersRushHoursResponseDto,
} from './dto/responses/orders-rush-hours.dto';
import { CustomerKpisDto } from './dto/responses/customer-kpis.dto';
import {
  CustomerTrendItemDto,
  CustomerTrendResponseDto,
} from './dto/responses/customer-trend.dto';
import {
  TopCustomerItemDto,
  TopCustomersResponseDto,
} from './dto/responses/top-customers.dto';
import {
  InactiveCustomerItemDto,
  InactiveCustomersResponseDto,
} from './dto/responses/inactive-customers.dto';
import {
  GeoDistributionItemDto,
  GeoDistributionResponseDto,
} from './dto/responses/geo-distribution.dto';
import { PromoKpisDto } from './dto/responses/promo-kpis.dto';
import {
  PromoStatItemDto,
  PromoStatsResponseDto,
} from './dto/responses/promo-stats.dto';
import {
  StockRotationItemDto,
  StockRotationResponseDto,
} from './dto/responses/stock-rotation.dto';
import {
  LowStockItemDto,
  StockPanelResponseDto,
} from './dto/responses/stock-panel.dto';
import {
  PopularProductItemDto,
  PopularProductsResponseDto,
} from './dto/responses/popular-products.dto';
import {
  TopProductItemDto,
  TopProductsResponseDto,
} from './dto/responses/top-products.dto';
import {
  DeadStockCursorItemDto,
  DeadStockCursorResponseDto,
} from './dto/responses/dead-stock-cursor.dto';
import { buildCursorResult } from 'src/utils/helpers/build-cursor-result.helper';
import { buildCursorPageInfo } from 'src/utils/helpers/build-page-info.helper';

/* -------------------------------------------------------------------------- */
/*                              Helpers                                        */
/* -------------------------------------------------------------------------- */
const getName = (translations: { text: string; language: string }[]) =>
  translations.find((t) => t.language === 'FR')?.text ??
  translations.find((t) => t.language === 'EN')?.text ??
  translations[0]?.text ??
  '—';

/* -------------------------------------------------------------------------- */
/*                              Dashboard Service                              */
/* -------------------------------------------------------------------------- */
@Injectable()
export class DashboardService {
  constructor(private readonly databaseService: DatabaseService) {}

  /* ======================== getRecentActivity (own profile) ======================== */
  async getRecentActivity(
    role: Role,
    limit = 15,
    page = 1,
    month?: number,
    year?: number,
  ): Promise<RecentActivityResponseDto> {
    const isAdmin = role === Role.ADMIN;
    const fetchCount = limit * page + 1;

    const dateFilter =
      month && year
        ? { gte: new Date(year, month - 1, 1), lt: new Date(year, month, 1) }
        : undefined;

    const [recentOrders, recentCustomers, recentStatusChanges] =
      await Promise.all([
        this.databaseService.order.findMany({
          where: dateFilter ? { createdAt: dateFilter } : undefined,
          take: fetchCount,
          orderBy: { createdAt: 'desc' },
          select: {
            id: true,
            orderNumber: true,
            status: true,
            createdAt: true,
            user: { select: { id: true, username: true } },
          },
        }),
        this.databaseService.user.findMany({
          where: {
            role: Role.CUSTOMER,
            deletedAt: null,
            ...(dateFilter ? { createdAt: dateFilter } : {}),
          },
          take: fetchCount,
          orderBy: { createdAt: 'desc' },
          select: { id: true, username: true, createdAt: true },
        }),
        isAdmin
          ? this.databaseService.orderStatusHistory.findMany({
              where: {
                status: { not: 'PENDING' },
                ...(dateFilter ? { createdAt: dateFilter } : {}),
              },
              take: fetchCount,
              orderBy: { createdAt: 'desc' },
              select: {
                status: true,
                createdAt: true,
                changedBy: { select: { role: true } },
                order: {
                  select: {
                    id: true,
                    orderNumber: true,
                    user: { select: { id: true, username: true } },
                  },
                },
              },
            })
          : Promise.resolve([]),
      ]);

    const items: ActivityItemDto[] = [
      ...recentOrders.map((o) => ({
        type: 'NEW_ORDER' as const,
        actorType: 'CUSTOMER' as const,
        username: o.user.username,
        userId: o.user.id,
        orderId: o.id,
        orderNumber: o.orderNumber,
        orderStatus: o.status,
        createdAt: o.createdAt,
      })),
      ...recentCustomers.map((u) => ({
        type: 'NEW_CUSTOMER' as const,
        actorType: 'CUSTOMER' as const,
        username: u.username,
        userId: u.id,
        createdAt: u.createdAt,
      })),
      ...recentStatusChanges.map((h) => ({
        type: 'ORDER_STATUS_CHANGED' as const,
        actorType: (h.changedBy?.role ?? 'SUPPORT') as 'ADMIN' | 'SUPPORT',
        username: h.order.user.username,
        userId: h.order.user.id,
        orderId: h.order.id,
        orderNumber: h.order.orderNumber,
        orderStatus: h.status,
        createdAt: h.createdAt,
      })),
    ];

    const sorted = items.sort(
      (a, b) => b.createdAt.getTime() - a.createdAt.getTime(),
    );

    const start = (page - 1) * limit;
    const pageItems = sorted.slice(start, start + limit);

    return { items: pageItems, hasNextPage: sorted.length > start + limit };
  }

  /* ======================== getUserActivity (specific internal user) ======================== */
  async getUserActivity(
    userId: string,
    limit = 15,
    page = 1,
  ): Promise<UserActivityResponseDto> {
    const fetchCount = limit * page + 1;
    const translationSelect = {
      select: {
        translations: { select: { text: true, language: true } },
      },
    };

    const [
      createdProducts,
      updatedProducts,
      createdCategories,
      updatedCategories,
      createdDiscounts,
      updatedDiscounts,
      statusChanges,
    ] = await Promise.all([
      this.databaseService.product.findMany({
        where: { createdById: userId },
        take: fetchCount,
        orderBy: { createdAt: 'desc' },
        select: {
          id: true,
          createdAt: true,
          displayNameKey: translationSelect,
        },
      }),
      this.databaseService.product.findMany({
        where: { updatedById: userId },
        take: fetchCount,
        orderBy: { updatedAt: 'desc' },
        select: {
          id: true,
          createdAt: true,
          updatedAt: true,
          displayNameKey: translationSelect,
        },
      }),
      this.databaseService.category.findMany({
        where: { createdById: userId },
        take: fetchCount,
        orderBy: { createdAt: 'desc' },
        select: {
          id: true,
          createdAt: true,
          displayNameKey: translationSelect,
        },
      }),
      this.databaseService.category.findMany({
        where: { updatedById: userId },
        take: fetchCount,
        orderBy: { updatedAt: 'desc' },
        select: {
          id: true,
          createdAt: true,
          updatedAt: true,
          displayNameKey: translationSelect,
        },
      }),
      this.databaseService.discount.findMany({
        where: { createdById: userId },
        take: fetchCount,
        orderBy: { createdAt: 'desc' },
        select: { id: true, name: true, createdAt: true },
      }),
      this.databaseService.discount.findMany({
        where: { updatedById: userId },
        take: fetchCount,
        orderBy: { updatedAt: 'desc' },
        select: { id: true, name: true, createdAt: true, updatedAt: true },
      }),
      this.databaseService.orderStatusHistory.findMany({
        where: { changedById: userId },
        take: fetchCount,
        orderBy: { createdAt: 'desc' },
        select: {
          createdAt: true,
          status: true,
          order: { select: { id: true, orderNumber: true } },
        },
      }),
    ]);

    const getDisplayName = (
      translations: Array<{ text: string; language: string }>,
    ) =>
      translations.find((t) => t.language === 'EN')?.text ??
      translations.find((t) => t.language === 'FR')?.text ??
      translations[0]?.text ??
      '—';

    const items: UserActivityItemDto[] = [
      ...createdProducts.map((p) => ({
        type: 'CREATED_PRODUCT' as const,
        entityId: p.id,
        entityName: getDisplayName(p.displayNameKey.translations),
        createdAt: p.createdAt,
      })),
      ...updatedProducts
        .filter((p) => p.updatedAt.getTime() > p.createdAt.getTime())
        .map((p) => ({
          type: 'UPDATED_PRODUCT' as const,
          entityId: p.id,
          entityName: getDisplayName(p.displayNameKey.translations),
          createdAt: p.updatedAt,
        })),
      ...createdCategories.map((c) => ({
        type: 'CREATED_CATEGORY' as const,
        entityId: c.id,
        entityName: getDisplayName(c.displayNameKey.translations),
        createdAt: c.createdAt,
      })),
      ...updatedCategories
        .filter((c) => c.updatedAt.getTime() > c.createdAt.getTime())
        .map((c) => ({
          type: 'UPDATED_CATEGORY' as const,
          entityId: c.id,
          entityName: getDisplayName(c.displayNameKey.translations),
          createdAt: c.updatedAt,
        })),
      ...createdDiscounts.map((d) => ({
        type: 'CREATED_DISCOUNT' as const,
        entityId: d.id,
        entityName: d.name,
        createdAt: d.createdAt,
      })),
      ...updatedDiscounts
        .filter((d) => d.updatedAt.getTime() > d.createdAt.getTime())
        .map((d) => ({
          type: 'UPDATED_DISCOUNT' as const,
          entityId: d.id,
          entityName: d.name,
          createdAt: d.updatedAt,
        })),
      ...statusChanges.map((h) => ({
        type: 'CHANGED_ORDER_STATUS' as const,
        entityId: h.order.id,
        entityName: `#${h.order.orderNumber} → ${h.status}`,
        createdAt: h.createdAt,
      })),
    ];

    const sorted = items.sort(
      (a, b) => b.createdAt.getTime() - a.createdAt.getTime(),
    );
    const start = (page - 1) * limit;
    const pageItems = sorted.slice(start, start + limit);

    return { items: pageItems, hasNextPage: sorted.length > start + limit };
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

  /* ======================== getProductKpis ======================== */
  async getProductKpis(month: number, year: number): Promise<ProductKpisDto> {
    const start = new Date(year, month - 1, 1);
    const end = new Date(year, month, 1);
    const daysInMonth = new Date(year, month, 0).getDate();

    const now = new Date();
    const sinceLastMonth = new Date(now.getFullYear(), now.getMonth() - 1, 1);

    const regularProduct = {
      isActive: true,
      deletedAt: null,
      categories: { none: { OR: [{ isNew: true }, { isPopular: true }] } },
    };

    const [
      deadStock,
      activeProducts,
      orderItemsThis,
      everDeliveredKpi,
      allActiveForAlerts,
    ] = await Promise.all([
      this.databaseService.product.count({
        where: {
          ...regularProduct,
          orderItems: {
            none: {
              order: {
                is: {
                  status: OrderStatus.DELIVERED,
                  createdAt: { gte: sinceLastMonth },
                },
              },
            },
          },
        },
      }),
      this.databaseService.product.findMany({
        where: regularProduct,
        select: {
          id: true,
          stock: true,
          stockStatus: true,
          lowStockThreshold: true,
          categories: {
            where: { isActive: true, isNew: false, isPopular: false },
            select: { id: true },
          },
        },
      }),
      this.databaseService.orderItem.findMany({
        where: {
          order: { status: 'DELIVERED', createdAt: { gte: start, lt: end } },
        },
        select: { productId: true, quantity: true },
      }),
      this.databaseService.orderItem.findMany({
        distinct: ['productId'],
        where: { order: { status: 'DELIVERED' } },
        select: { productId: true },
      }),
      this.databaseService.product.findMany({
        where: { isActive: true, deletedAt: null },
        select: {
          id: true,
          stock: true,
          stockStatus: true,
          lowStockThreshold: true,
        },
      }),
    ]);

    const everSoldIdsKpi = new Set(everDeliveredKpi.map((i) => i.productId));

    const lowStockAlerts = allActiveForAlerts.filter(
      (p) =>
        p.stockStatus === 'LOW_STOCK' &&
        p.stock < p.lowStockThreshold &&
        everSoldIdsKpi.has(p.id),
    ).length;

    const salesByProduct = new Map<string, number>();
    for (const item of orderItemsThis) {
      salesByProduct.set(
        item.productId,
        (salesByProduct.get(item.productId) ?? 0) + item.quantity,
      );
    }

    const categoryStock = new Map<string, { stock: number; sold: number }>();
    for (const product of activeProducts) {
      for (const category of product.categories) {
        const sold = salesByProduct.get(product.id) ?? 0;
        const existing = categoryStock.get(category.id);
        if (existing) {
          existing.stock += product.stock;
          existing.sold += sold;
        } else {
          categoryStock.set(category.id, { stock: product.stock, sold });
        }
      }
    }

    const rotations = Array.from(categoryStock.values())
      .map((cat) => {
        const dailySales = cat.sold / daysInMonth;
        return dailySales > 0 ? Math.round(cat.stock / dailySales) : null;
      })
      .filter((r): r is number => r !== null);

    const avgRotation =
      rotations.length > 0
        ? Math.round(rotations.reduce((s, r) => s + r, 0) / rotations.length)
        : 0;

    return { lowStockAlerts, deadStock, avgRotation };
  }

  /* ======================== getStockRotation ======================== */
  async getStockRotation(
    month: number,
    year: number,
  ): Promise<StockRotationResponseDto> {
    const start = new Date(year, month - 1, 1);
    const end = new Date(year, month, 1);
    const daysInMonth = new Date(year, month, 0).getDate();

    const [activeProducts, orderItems] = await Promise.all([
      this.databaseService.product.findMany({
        where: { isActive: true, deletedAt: null },
        select: {
          id: true,
          stock: true,
          categories: {
            where: { isActive: true, isNew: false, isPopular: false },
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
      }),
      this.databaseService.orderItem.findMany({
        where: {
          order: { status: 'DELIVERED', createdAt: { gte: start, lt: end } },
        },
        select: { productId: true, quantity: true },
      }),
    ]);

    const salesByProduct = new Map<string, number>();
    for (const item of orderItems) {
      salesByProduct.set(
        item.productId,
        (salesByProduct.get(item.productId) ?? 0) + item.quantity,
      );
    }

    const categoryMap = new Map<
      string,
      { name: string; stock: number; sold: number }
    >();
    for (const product of activeProducts) {
      for (const cat of product.categories) {
        const name =
          cat.displayNameKey.translations.find((t) => t.language === 'FR')
            ?.text ??
          cat.displayNameKey.translations.find((t) => t.language === 'EN')
            ?.text ??
          cat.displayNameKey.translations[0]?.text ??
          '—';
        const sold = salesByProduct.get(product.id) ?? 0;
        const existing = categoryMap.get(cat.id);
        if (existing) {
          existing.stock += product.stock;
          existing.sold += sold;
        } else {
          categoryMap.set(cat.id, { name, stock: product.stock, sold });
        }
      }
    }

    const items: StockRotationItemDto[] = Array.from(categoryMap.values())
      .map((cat) => {
        const dailySales = cat.sold / daysInMonth;
        if (dailySales === 0) return null;
        return {
          category: cat.name,
          rotationDays: Math.round(cat.stock / dailySales),
        };
      })
      .filter((item): item is StockRotationItemDto => item !== null)
      .sort((a, b) => a.rotationDays - b.rotationDays);

    return { items };
  }

  /* ======================== getStockPanel ======================== */
  async getStockPanel(): Promise<StockPanelResponseDto> {
    const [allActive, everDelivered] = await Promise.all([
      this.databaseService.product.findMany({
        where: { isActive: true, deletedAt: null },
        select: {
          id: true,
          stock: true,
          stockStatus: true,
          lowStockThreshold: true,
          images: { take: 1, select: { url: true } },
          displayNameKey: {
            select: {
              translations: { select: { text: true, language: true } },
            },
          },
        },
      }),
      this.databaseService.orderItem.findMany({
        distinct: ['productId'],
        where: { order: { status: 'DELIVERED' } },
        select: { productId: true },
      }),
    ]);

    const everSoldIds = new Set(everDelivered.map((i) => i.productId));

    const lowStock: LowStockItemDto[] = allActive
      .filter(
        (p) =>
          p.stockStatus === 'LOW_STOCK' &&
          p.stock < p.lowStockThreshold &&
          everSoldIds.has(p.id),
      )
      .map((p) => ({
        id: p.id,
        name: getName(p.displayNameKey.translations),
        stock: p.stock,
        lowStockThreshold: p.lowStockThreshold,
        imageUrl: p.images[0]?.url ?? null,
      }));

    return { lowStock, deadStock: [] };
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

  /* ======================== getPopularProducts ======================== */
  async getPopularProducts(
    limit: number,
    cursor?: string,
  ): Promise<PopularProductsResponseDto> {
    const getFr = (translations: { text: string; language: string }[]) =>
      translations.find((t) => t.language === 'FR')?.text ?? '—';

    const products = await this.databaseService.product.findMany({
      where: {
        isActive: true,
        deletedAt: null,
        categories: { some: { isPopular: true, isActive: true } },
      },
      take: limit + 1,
      ...(cursor && { cursor: { id: cursor }, skip: 1 }),
      orderBy: [{ createdAt: 'desc' }, { id: 'desc' }],
      select: {
        id: true,
        price: true,
        createdAt: true,
        displayNameKey: {
          select: {
            translations: {
              where: { language: 'FR' },
              select: { text: true, language: true },
            },
          },
        },
        images: {
          select: { url: true },
          orderBy: { order: 'asc' },
          take: 1,
        },
        categories: {
          where: { isPopular: true, isActive: true },
          select: {
            displayNameKey: {
              select: {
                translations: {
                  where: { language: 'FR' },
                  select: { text: true, language: true },
                },
              },
            },
          },
          take: 1,
        },
      },
    });

    const { nodes, hasNextPage, nextCursor } = buildCursorResult(
      products,
      limit,
    );

    const mapped: PopularProductItemDto[] = nodes.map((p) => {
      const cat = p.categories[0];
      return {
        id: p.id,
        name: getFr(p.displayNameKey.translations),
        price: p.price,
        imageUrl: p.images[0]?.url ?? null,
        category: cat ? getFr(cat.displayNameKey.translations) : '—',
      };
    });

    return {
      pageInfo: buildCursorPageInfo(nextCursor, hasNextPage),
      nodes: mapped,
    };
  }

  /* ======================== getTopProducts ======================== */
  async getTopProducts(
    limit: number,
    month: number,
    year: number,
  ): Promise<TopProductsResponseDto> {
    const start = new Date(year, month - 1, 1);
    const end = new Date(year, month, 1);

    const grouped = await this.databaseService.orderItem.groupBy({
      by: ['productId'],
      where: {
        order: { status: 'DELIVERED', createdAt: { gte: start, lt: end } },
        product: { isActive: true, deletedAt: null },
      },
      _sum: { quantity: true, subtotalAfterDiscount: true },
      orderBy: { _sum: { quantity: 'desc' } },
      take: limit,
    });

    if (grouped.length === 0) return { items: [] };

    const productIds = grouped.map((g) => g.productId);

    const products = await this.databaseService.product.findMany({
      where: { id: { in: productIds } },
      select: {
        id: true,
        displayNameKey: {
          select: {
            translations: {
              where: { language: 'FR' },
              select: { text: true, language: true },
            },
          },
        },
        images: { select: { url: true }, orderBy: { order: 'asc' }, take: 1 },
      },
    });

    const productMap = new Map(products.map((p) => [p.id, p]));

    const items: TopProductItemDto[] = grouped
      .filter((g) => productMap.has(g.productId))
      .map((g) => {
        const p = productMap.get(g.productId)!;
        return {
          id: p.id,
          name: getName(p.displayNameKey.translations),
          imageUrl: p.images[0]?.url ?? null,
          sales: g._sum.quantity ?? 0,
          revenue: +(g._sum.subtotalAfterDiscount ?? 0).toFixed(2),
        };
      });

    return { items };
  }

  /* ======================== getDeadStock ======================== */
  async getDeadStock(
    limit: number,
    cursor?: string,
  ): Promise<DeadStockCursorResponseDto> {
    const now = new Date();
    const sinceLastMonth = new Date(now.getFullYear(), now.getMonth() - 1, 1);

    const deadWhere = {
      isActive: true,
      deletedAt: null,
      orderItems: {
        none: {
          order: {
            is: {
              status: OrderStatus.DELIVERED,
              createdAt: { gte: sinceLastMonth },
            },
          },
        },
      },
      categories: { none: { OR: [{ isNew: true }, { isPopular: true }] } },
    };

    const [total, rawProducts] = await Promise.all([
      this.databaseService.product.count({ where: deadWhere }),
      this.databaseService.product.findMany({
        where: deadWhere,
        take: limit + 1,
        ...(cursor && { cursor: { id: cursor }, skip: 1 }),
        orderBy: [{ createdAt: 'desc' }, { id: 'desc' }],
        select: {
          id: true,
          stock: true,
          displayNameKey: {
            select: {
              translations: {
                where: { language: 'FR' },
                select: { text: true, language: true },
              },
            },
          },
          images: { take: 1, select: { url: true } },
          categories: {
            where: { isActive: true },
            select: {
              displayNameKey: {
                select: {
                  translations: {
                    where: { language: 'FR' },
                    select: { text: true, language: true },
                  },
                },
              },
            },
            take: 1,
          },
        },
      }),
    ]);

    const { nodes, hasNextPage, nextCursor } = buildCursorResult(
      rawProducts,
      limit,
    );

    if (nodes.length === 0) {
      return { pageInfo: buildCursorPageInfo(null, false), nodes: [], total };
    }

    const lastSales = await this.databaseService.orderItem.findMany({
      where: {
        productId: { in: nodes.map((p) => p.id) },
        order: { status: 'DELIVERED' },
      },
      select: { productId: true, order: { select: { createdAt: true } } },
      orderBy: { order: { createdAt: 'desc' } },
      distinct: ['productId'],
    });

    const lastSaleMap = new Map(
      lastSales.map((ls) => [ls.productId, ls.order.createdAt]),
    );

    return {
      pageInfo: buildCursorPageInfo(nextCursor, hasNextPage),
      nodes: nodes.map((p) => ({
        id: p.id,
        name: getName(p.displayNameKey.translations),
        stock: p.stock,
        imageUrl: p.images[0]?.url ?? null,
        lastSaleDate: lastSaleMap.get(p.id) ?? null,
        category: p.categories[0]
          ? getName(p.categories[0].displayNameKey.translations)
          : null,
      })),
      total,
    };
  }

  /* ======================== getDeadStockList (no pagination, for agent) ======================== */
  async getDeadStockList(
    month: number,
    year: number,
  ): Promise<DeadStockCursorItemDto[]> {
    const start = new Date(year, month - 1, 1);

    const deadWhere = {
      isActive: true,
      deletedAt: null,
      orderItems: {
        none: {
          order: {
            is: {
              status: OrderStatus.DELIVERED,
              createdAt: { gte: start },
            },
          },
        },
      },
      categories: { none: { OR: [{ isNew: true }, { isPopular: true }] } },
    };

    const rawProducts = await this.databaseService.product.findMany({
      where: deadWhere,
      orderBy: [{ createdAt: 'desc' }, { id: 'desc' }],
      select: {
        id: true,
        stock: true,
        displayNameKey: {
          select: {
            translations: {
              where: { language: 'FR' },
              select: { text: true, language: true },
            },
          },
        },
        images: { take: 1, select: { url: true } },
        categories: {
          where: { isActive: true },
          select: {
            displayNameKey: {
              select: {
                translations: {
                  where: { language: 'FR' },
                  select: { text: true, language: true },
                },
              },
            },
          },
          take: 1,
        },
      },
    });

    if (rawProducts.length === 0) return [];

    const lastSales = await this.databaseService.orderItem.findMany({
      where: {
        productId: { in: rawProducts.map((p) => p.id) },
        order: { status: 'DELIVERED' },
      },
      select: { productId: true, order: { select: { createdAt: true } } },
      orderBy: { order: { createdAt: 'desc' } },
      distinct: ['productId'],
    });

    const lastSaleMap = new Map(
      lastSales.map((ls) => [ls.productId, ls.order.createdAt]),
    );

    return rawProducts.map((p) => ({
      id: p.id,
      name: getName(p.displayNameKey.translations),
      stock: p.stock,
      imageUrl: p.images[0]?.url ?? null,
      lastSaleDate: lastSaleMap.get(p.id) ?? null,
      category: p.categories[0]
        ? getName(p.categories[0].displayNameKey.translations)
        : null,
    }));
  }

  /* ======================== getOrdersTrend ======================== */
  async getOrdersTrend(
    month: number,
    year: number,
  ): Promise<OrdersTrendResponseDto> {
    const start = new Date(year, month - 1, 1);
    const end = new Date(year, month, 1);
    const daysInMonth = new Date(year, month, 0).getDate();

    const orders = await this.databaseService.order.findMany({
      where: { status: 'DELIVERED', createdAt: { gte: start, lt: end } },
      select: { createdAt: true },
    });

    const map = new Map<number, number>();
    for (let d = 1; d <= daysInMonth; d++) map.set(d, 0);
    for (const order of orders) {
      const day = order.createdAt.getDate();
      map.set(day, (map.get(day) ?? 0) + 1);
    }

    const items: OrdersTrendItemDto[] = Array.from(map.entries()).map(
      ([day, count]) => ({
        date: String(day).padStart(2, '0'),
        orders: count,
      }),
    );

    return { items };
  }

  /* ======================== getOrdersByStatus ======================== */
  async getOrdersByStatus(
    month: number,
    year: number,
  ): Promise<OrdersByStatusResponseDto> {
    const start = new Date(year, month - 1, 1);
    const end = new Date(year, month, 1);

    const grouped = await this.databaseService.order.groupBy({
      by: ['status'],
      where: { createdAt: { gte: start, lt: end } },
      _count: { _all: true },
      orderBy: { _count: { status: 'desc' } },
    });

    const items: OrdersByStatusItemDto[] = grouped.map((g) => ({
      status: g.status,
      count: g._count._all,
    }));

    return { items };
  }

  /* ======================== getOrdersByRegion ======================== */
  async getOrdersByRegion(
    month: number,
    year: number,
  ): Promise<OrdersByRegionResponseDto> {
    const start = new Date(year, month - 1, 1);
    const end = new Date(year, month, 1);

    const orders = await this.databaseService.order.findMany({
      where: { status: 'DELIVERED', createdAt: { gte: start, lt: end } },
      select: {
        user: { select: { profile: { select: { city: true } } } },
      },
    });

    const map = new Map<string, number>();
    for (const order of orders) {
      const city = order.user?.profile?.city;
      if (!city) continue;
      const normalized = city.trim().toUpperCase();
      map.set(normalized, (map.get(normalized) ?? 0) + 1);
    }

    const items: OrdersByRegionItemDto[] = Array.from(map.entries())
      .sort((a, b) => b[1] - a[1])
      .map(([region, count]) => ({ region, orders: count }));

    return { items };
  }

  /* ======================== getOrdersRushHours ======================== */
  async getOrdersRushHours(
    month: number,
    year: number,
  ): Promise<OrdersRushHoursResponseDto> {
    const start = new Date(year, month - 1, 1);
    const end = new Date(year, month, 1);

    const orders = await this.databaseService.order.findMany({
      where: { createdAt: { gte: start, lt: end } },
      select: { createdAt: true },
    });

    const map = new Map<number, number>();
    for (let h = 0; h < 24; h++) map.set(h, 0);
    for (const order of orders) {
      const hour = order.createdAt.getHours();
      map.set(hour, (map.get(hour) ?? 0) + 1);
    }

    const items: OrdersRushHoursItemDto[] = Array.from(map.entries()).map(
      ([hour, count]) => ({ hour: `${hour}h`, orders: count }),
    );

    return { items };
  }

  /* ======================== getCustomerKpis ======================== */
  async getCustomerKpis(month: number, year: number): Promise<CustomerKpisDto> {
    const start = new Date(year, month - 1, 1);
    const end = new Date(year, month, 1);
    const prevStart = new Date(year, month - 2, 1);
    const prevEnd = new Date(year, month - 1, 1);

    const newBase = {
      role: 'CUSTOMER' as const,
      accountStatus: 'ACTIVE' as const,
      isVerified: true,
      deletedAt: null,
    };

    const [
      newCurrent,
      newPrev,
      orderedCurrent,
      orderedPrev,
      everBeforeStart,
      everBeforePrevStart,
    ] = await Promise.all([
      // New = active + verified CUSTOMER accounts registered this month
      this.databaseService.user.count({
        where: { ...newBase, createdAt: { gte: start, lt: end } },
      }),
      this.databaseService.user.count({
        where: { ...newBase, createdAt: { gte: prevStart, lt: prevEnd } },
      }),
      // Ordered this month
      this.databaseService.order.groupBy({
        by: ['userId'],
        where: { createdAt: { gte: start, lt: end } },
      }),
      this.databaseService.order.groupBy({
        by: ['userId'],
        where: { createdAt: { gte: prevStart, lt: prevEnd } },
      }),
      // Ever ordered before this month (returning + inactive base)
      this.databaseService.order.groupBy({
        by: ['userId'],
        where: { createdAt: { lt: start } },
      }),
      this.databaseService.order.groupBy({
        by: ['userId'],
        where: { createdAt: { lt: prevStart } },
      }),
    ]);

    const currentIds = new Set(orderedCurrent.map((r) => r.userId));
    const prevIds = new Set(orderedPrev.map((r) => r.userId));
    const beforeStartIds = new Set(everBeforeStart.map((r) => r.userId));
    const beforePrevIds = new Set(everBeforePrevStart.map((r) => r.userId));

    // Returning = ordered this month AND had ordered before
    const returningCurrent = [...currentIds].filter((id) =>
      beforeStartIds.has(id),
    ).length;
    const returningPrev = [...prevIds].filter((id) =>
      beforePrevIds.has(id),
    ).length;

    // Inactive = had ordered before but skipped this month
    const inactiveCurrent = [...beforeStartIds].filter(
      (id) => !currentIds.has(id),
    ).length;
    const inactivePrev = [...beforePrevIds].filter(
      (id) => !prevIds.has(id),
    ).length;

    const calcGrowth = (curr: number, prev: number): number =>
      prev === 0 ? 0 : +(((curr - prev) / prev) * 100).toFixed(1);

    return {
      newCustomers: newCurrent,
      newGrowth: calcGrowth(newCurrent, newPrev),
      returningCustomers: returningCurrent,
      returningGrowth: calcGrowth(returningCurrent, returningPrev),
      inactiveCustomers: inactiveCurrent,
      inactiveGrowth: calcGrowth(inactiveCurrent, inactivePrev),
    };
  }

  /* ======================== getPromoStats ======================== */
  async getPromoStats(
    month: number,
    year: number,
  ): Promise<PromoStatsResponseDto> {
    const start = new Date(year, month - 1, 1);
    const end = new Date(year, month, 1);

    const [discounts, discountedItems, globalAgg] = await Promise.all([
      this.databaseService.discount.findMany({
        where: { startDate: { lt: end }, endDate: { gte: start } },
        select: {
          id: true,
          name: true,
          discountType: true,
          discountValue: true,
          startDate: true,
          endDate: true,
          products: { select: { productId: true } },
        },
      }),
      this.databaseService.orderItem.findMany({
        where: {
          discountAmountPerUnit: { gt: 0 },
          order: {
            status: 'DELIVERED',
            createdAt: { gte: start, lt: end },
          },
        },
        select: {
          productId: true,
          orderId: true,
          unitPrice: true,
          discountAmountPerUnit: true,
          subtotalAfterDiscount: true,
          order: { select: { totalAmount: true, createdAt: true } },
        },
      }),
      this.databaseService.order.aggregate({
        where: { status: 'DELIVERED', createdAt: { gte: start, lt: end } },
        _avg: { totalAmount: true },
      }),
    ]);

    const globalAvg = globalAgg._avg.totalAmount ?? 0;

    const items: PromoStatItemDto[] = discounts
      .map((discount) => {
        const productIds = new Set(discount.products.map((p) => p.productId));

        const discountEndOfDay = new Date(discount.endDate);
        discountEndOfDay.setUTCHours(23, 59, 59, 999);

        const matched = discountedItems.filter(
          (item) =>
            productIds.has(item.productId) &&
            item.order.createdAt >= discount.startDate &&
            item.order.createdAt <= discountEndOfDay,
        );

        const uniqueOrderIds = new Set(matched.map((i) => i.orderId));
        const revenue = matched.reduce(
          (s, i) => s + i.subtotalAfterDiscount,
          0,
        );

        const orderTotals = [...uniqueOrderIds].map((orderId) => {
          const item = matched.find((i) => i.orderId === orderId);
          return item?.order.totalAmount ?? 0;
        });
        const avgOrderTotal =
          uniqueOrderIds.size > 0
            ? orderTotals.reduce((s, v) => s + v, 0) / orderTotals.length
            : 0;
        const avgBasketImpact =
          globalAvg > 0 && uniqueOrderIds.size > 0
            ? ((avgOrderTotal - globalAvg) / globalAvg) * 100
            : 0;

        return {
          id: discount.id,
          name: discount.name,
          type: discount.discountType as string,
          discountValue: discount.discountValue,
          usageCount: uniqueOrderIds.size,
          revenue: +revenue.toFixed(2),
          avgBasketImpact: +avgBasketImpact.toFixed(1),
        };
      })
      .sort((a, b) => b.revenue - a.revenue);

    return { items };
  }

  /* ======================== getPromoKpis ======================== */
  async getPromoKpis(month: number, year: number): Promise<PromoKpisDto> {
    const start = new Date(year, month - 1, 1);
    const end = new Date(year, month, 1);

    const [discountedItems, discounts, activePromos] = await Promise.all([
      this.databaseService.orderItem.findMany({
        where: {
          discountAmountPerUnit: { gt: 0 },
          order: { status: 'DELIVERED', createdAt: { gte: start, lt: end } },
        },
        select: {
          productId: true,
          orderId: true,
          subtotalAfterDiscount: true,
          order: { select: { createdAt: true } },
        },
      }),
      this.databaseService.discount.findMany({
        where: { startDate: { lt: end }, endDate: { gte: start } },
        select: {
          startDate: true,
          endDate: true,
          products: { select: { productId: true } },
        },
      }),
      this.databaseService.discount.count({
        where: { startDate: { lt: end }, endDate: { gte: start } },
      }),
    ]);

    const matchedOrderIds = new Set<string>();
    let totalRevenue = 0;
    const countedKeys = new Set<string>();

    for (const discount of discounts) {
      const productIds = new Set(discount.products.map((p) => p.productId));
      const endOfDay = new Date(discount.endDate);
      endOfDay.setUTCHours(23, 59, 59, 999);

      for (const item of discountedItems) {
        const key = `${item.orderId}-${item.productId}`;
        if (
          !countedKeys.has(key) &&
          productIds.has(item.productId) &&
          item.order.createdAt >= discount.startDate &&
          item.order.createdAt <= endOfDay
        ) {
          countedKeys.add(key);
          totalRevenue += item.subtotalAfterDiscount;
          matchedOrderIds.add(item.orderId);
        }
      }
    }

    return {
      totalUsage: matchedOrderIds.size,
      totalRevenue: +totalRevenue.toFixed(2),
      activePromos,
    };
  }

  /* ======================== getCustomerGeoDistribution ======================== */
  async getCustomerGeoDistribution(
    month: number,
    year: number,
  ): Promise<GeoDistributionResponseDto> {
    const start = new Date(year, month - 1, 1);
    const end = new Date(year, month, 1);

    const orderedUsers = await this.databaseService.order.groupBy({
      by: ['userId'],
      where: { createdAt: { gte: start, lt: end } },
    });

    const userIds = orderedUsers.map((r) => r.userId);
    if (userIds.length === 0) return { items: [] };

    const profiles = await this.databaseService.profile.findMany({
      where: {
        city: { not: null },
        userId: { in: userIds },
      },
      select: { city: true },
    });

    const cityMap = new Map<string, number>();
    for (const p of profiles) {
      const city = p.city!.trim().toUpperCase();
      cityMap.set(city, (cityMap.get(city) ?? 0) + 1);
    }

    const total = profiles.length;
    if (total === 0) return { items: [] };

    const sorted = Array.from(cityMap.entries()).sort((a, b) => b[1] - a[1]);

    const top5 = sorted.slice(0, 5);
    const rest = sorted.slice(5);

    const items: GeoDistributionItemDto[] = top5.map(([region, count]) => ({
      region,
      count,
      percentage: +((count / total) * 100).toFixed(1),
    }));

    if (rest.length > 0) {
      const otherCount = rest.reduce((sum, [, c]) => sum + c, 0);
      items.push({
        region: 'Autre',
        count: otherCount,
        percentage: +((otherCount / total) * 100).toFixed(1),
      });
    }

    return { items };
  }

  /* ======================== getInactiveCustomers ======================== */
  async getInactiveCustomers(
    month: number,
    year: number,
  ): Promise<InactiveCustomersResponseDto> {
    const start = new Date(year, month - 1, 1);
    const end = new Date(year, month, 1);

    const [orderedBefore, orderedThisMonth] = await Promise.all([
      this.databaseService.order.groupBy({
        by: ['userId'],
        where: { createdAt: { lt: start } },
      }),
      this.databaseService.order.groupBy({
        by: ['userId'],
        where: { createdAt: { gte: start, lt: end } },
      }),
    ]);

    const currentIds = new Set(orderedThisMonth.map((r) => r.userId));
    const inactiveIds = orderedBefore
      .map((r) => r.userId)
      .filter((id) => !currentIds.has(id));

    if (inactiveIds.length === 0) return { items: [] };

    // Most overdue first (oldest last order), limit to 7
    const lastOrders = await this.databaseService.order.groupBy({
      by: ['userId'],
      where: { userId: { in: inactiveIds } },
      _max: { createdAt: true },
      orderBy: { _max: { createdAt: 'asc' } },
      take: 7,
    });

    const top7Ids = lastOrders.map((r) => r.userId);

    const [revenueStats, users] = await Promise.all([
      this.databaseService.order.groupBy({
        by: ['userId'],
        where: { userId: { in: top7Ids }, status: 'DELIVERED' },
        _sum: { totalAmount: true },
      }),
      this.databaseService.user.findMany({
        where: { id: { in: top7Ids } },
        select: {
          id: true,
          username: true,
          isVerified: true,
          profile: { select: { shopName: true, userImageUrl: true } },
        },
      }),
    ]);

    const revenueMap = new Map(
      revenueStats.map((r) => [r.userId, r._sum.totalAmount ?? 0]),
    );
    const userMap = new Map(users.map((u) => [u.id, u]));

    const items: InactiveCustomerItemDto[] = lastOrders
      .filter((r) => userMap.has(r.userId))
      .map((r) => {
        const u = userMap.get(r.userId)!;
        return {
          id: u.id,
          username: u.username,
          shopName: u.profile?.shopName ?? null,
          userImageUrl: u.profile?.userImageUrl ?? null,
          isVerified: u.isVerified,
          lastOrderDate: r._max.createdAt!.toISOString(),
          totalRevenue: +(revenueMap.get(r.userId) ?? 0).toFixed(2),
        };
      });

    return { items };
  }

  /* ======================== getTopCustomersBySpending ======================== */
  async getTopCustomersBySpending(
    month: number,
    year: number,
  ): Promise<TopCustomersResponseDto> {
    const start = new Date(year, month - 1, 1);
    const end = new Date(year, month, 1);

    const grouped = await this.databaseService.order.groupBy({
      by: ['userId'],
      where: { status: 'DELIVERED', createdAt: { gte: start, lt: end } },
      _sum: { totalAmount: true },
      _count: { _all: true },
      orderBy: { _sum: { totalAmount: 'desc' } },
      take: 5,
    });

    if (grouped.length === 0) return { items: [] };

    const userIds = grouped.map((g) => g.userId);

    const users = await this.databaseService.user.findMany({
      where: { id: { in: userIds } },
      select: {
        id: true,
        username: true,
        isVerified: true,
        profile: { select: { shopName: true, userImageUrl: true } },
      },
    });

    const userMap = new Map(users.map((u) => [u.id, u]));

    const items: TopCustomerItemDto[] = grouped
      .filter((g) => userMap.has(g.userId))
      .map((g) => {
        const u = userMap.get(g.userId)!;
        return {
          id: u.id,
          username: u.username,
          shopName: u.profile?.shopName ?? null,
          userImageUrl: u.profile?.userImageUrl ?? null,
          isVerified: u.isVerified,
          revenue: +(g._sum.totalAmount ?? 0).toFixed(2),
          orders: g._count._all,
        };
      });

    return { items };
  }

  /* ======================== getCustomerTrend ======================== */
  async getCustomerTrend(
    month: number,
    year: number,
  ): Promise<CustomerTrendResponseDto> {
    const start = new Date(year, month - 1, 1);
    const end = new Date(year, month, 1);
    const daysInMonth = new Date(year, month, 0).getDate();

    const [newUsers, ordersInMonth, everBefore] = await Promise.all([
      // New customers registered this month (active + verified)
      this.databaseService.user.findMany({
        where: {
          role: 'CUSTOMER',
          accountStatus: 'ACTIVE',
          isVerified: true,
          deletedAt: null,
          createdAt: { gte: start, lt: end },
        },
        select: { createdAt: true },
      }),
      // All orders placed this month
      this.databaseService.order.findMany({
        where: { createdAt: { gte: start, lt: end } },
        select: { userId: true, createdAt: true },
      }),
      // Users who had ever ordered before this month (returning base)
      this.databaseService.order.groupBy({
        by: ['userId'],
        where: { createdAt: { lt: start } },
      }),
    ]);

    const beforeIds = new Set(everBefore.map((r) => r.userId));

    const newMap = new Map<number, number>();
    for (let d = 1; d <= daysInMonth; d++) newMap.set(d, 0);
    for (const u of newUsers) {
      const day = u.createdAt.getDate();
      newMap.set(day, (newMap.get(day) ?? 0) + 1);
    }

    // returning per day: distinct users who ordered that day AND had ordered before
    const returningMap = new Map<number, Set<string>>();
    for (let d = 1; d <= daysInMonth; d++) returningMap.set(d, new Set());
    for (const o of ordersInMonth) {
      if (!beforeIds.has(o.userId)) continue;
      const day = o.createdAt.getDate();
      returningMap.get(day)!.add(o.userId);
    }

    const items: CustomerTrendItemDto[] = Array.from(newMap.entries()).map(
      ([day, newCount]) => ({
        date: String(day).padStart(2, '0'),
        new: newCount,
        returning: returningMap.get(day)!.size,
      }),
    );

    return { items };
  }

  /* ======================== getOrderKpis ======================== */
  async getOrderKpis(month: number, year: number): Promise<OrderKpisDto> {
    const start = new Date(year, month - 1, 1);
    const end = new Date(year, month, 1);
    const prevStart = new Date(year, month - 2, 1);
    const prevEnd = new Date(year, month - 1, 1);

    const [
      totalCurrent,
      totalPrevious,
      cancelledCurrent,
      cancelledPrevious,
      deliveredWithHistory,
      deliveredWithHistoryPrev,
    ] = await Promise.all([
      this.databaseService.order.count({
        where: {
          status: { notIn: ['CANCELLED', 'REFUNDED'] },
          createdAt: { gte: start, lt: end },
        },
      }),
      this.databaseService.order.count({
        where: {
          status: { notIn: ['CANCELLED', 'REFUNDED'] },
          createdAt: { gte: prevStart, lt: prevEnd },
        },
      }),
      this.databaseService.order.count({
        where: {
          status: { in: ['CANCELLED', 'REFUNDED'] },
          createdAt: { gte: start, lt: end },
        },
      }),
      this.databaseService.order.count({
        where: {
          status: { in: ['CANCELLED', 'REFUNDED'] },
          createdAt: { gte: prevStart, lt: prevEnd },
        },
      }),
      this.databaseService.orderStatusHistory.findMany({
        where: {
          status: 'DELIVERED',
          order: { createdAt: { gte: start, lt: end } },
        },
        select: {
          createdAt: true,
          order: { select: { createdAt: true } },
        },
      }),
      this.databaseService.orderStatusHistory.findMany({
        where: {
          status: 'DELIVERED',
          order: { createdAt: { gte: prevStart, lt: prevEnd } },
        },
        select: {
          createdAt: true,
          order: { select: { createdAt: true } },
        },
      }),
    ]);

    const calcGrowth = (curr: number, prev: number): number =>
      prev === 0 ? 0 : +(((curr - prev) / prev) * 100).toFixed(1);

    const calcAvgHours = (
      histories: { createdAt: Date; order: { createdAt: Date } }[],
    ): number => {
      if (histories.length === 0) return 0;
      const totalMs = histories.reduce(
        (sum, h) => sum + (h.createdAt.getTime() - h.order.createdAt.getTime()),
        0,
      );
      return +(totalMs / histories.length / (1000 * 60 * 60)).toFixed(1);
    };

    const totalAll = totalCurrent + cancelledCurrent;
    const totalAllPrev = totalPrevious + cancelledPrevious;

    const cancellationRate =
      totalAll > 0 ? +((cancelledCurrent / totalAll) * 100).toFixed(1) : 0;
    const cancellationRatePrev =
      totalAllPrev > 0
        ? +((cancelledPrevious / totalAllPrev) * 100).toFixed(1)
        : 0;

    const avgProcessingHours = calcAvgHours(deliveredWithHistory);
    const avgProcessingHoursPrev = calcAvgHours(deliveredWithHistoryPrev);

    return {
      totalOrders: totalCurrent,
      totalOrdersGrowth: calcGrowth(totalCurrent, totalPrevious),
      cancelled: cancelledCurrent,
      cancelledGrowth: calcGrowth(cancelledCurrent, cancelledPrevious),
      cancellationRate,
      cancellationRateGrowth: calcGrowth(
        cancellationRate,
        cancellationRatePrev,
      ),
      avgProcessingHours,
      avgProcessingHoursGrowth: calcGrowth(
        avgProcessingHours,
        avgProcessingHoursPrev,
      ),
    };
  }

  /* ======================== getStockAlerts ======================== */
  async getStockAlerts(): Promise<StockAlertsResponseDto> {
    const products = await this.databaseService.product.findMany({
      where: {
        stockStatus: {
          in: [
            StockStatus.LOW_STOCK,
            StockStatus.OUT_OF_STOCK,
          ] as StockStatus[],
        },
        isActive: true,
      },
      orderBy: [{ stockStatus: 'asc' }, { stock: 'asc' }],
      select: {
        id: true,
        stock: true,
        stockStatus: true,
        images: { take: 1, select: { url: true } },
        displayNameKey: {
          select: { translations: { select: { text: true, language: true } } },
        },
      },
    });

    const mapped: StockAlertProductDto[] = products.map((p) => {
      const name =
        p.displayNameKey.translations.find((t) => t.language === 'FR')?.text ??
        p.displayNameKey.translations.find((t) => t.language === 'EN')?.text ??
        p.displayNameKey.translations[0]?.text ??
        '—';

      return {
        id: p.id,
        name,
        stock: p.stock,
        stockStatus: p.stockStatus as 'LOW_STOCK' | 'OUT_OF_STOCK',
        imageUrl: p.images[0]?.url ?? null,
      };
    });

    const lowStock = mapped.filter(
      (p) => p.stockStatus === StockStatus.LOW_STOCK,
    ).length;
    const outOfStock = mapped.filter(
      (p) => p.stockStatus === StockStatus.OUT_OF_STOCK,
    ).length;

    return {
      totalAlerts: mapped.length,
      lowStock,
      outOfStock,
      products: mapped,
    };
  }
}
