/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */

import { Injectable } from '@nestjs/common';
import { DatabaseService } from 'src/database/database.service';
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
  ): Promise<RecentActivityResponseDto> {
    const isAdmin = role === Role.ADMIN;
    const fetchCount = limit * page + 1;

    const [recentOrders, recentCustomers, recentStatusChanges] =
      await Promise.all([
        this.databaseService.order.findMany({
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
          where: { role: Role.CUSTOMER, deletedAt: null },
          take: fetchCount,
          orderBy: { createdAt: 'desc' },
          select: { id: true, username: true, createdAt: true },
        }),
        isAdmin
          ? this.databaseService.orderStatusHistory.findMany({
              where: { status: { not: 'PENDING' } },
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
