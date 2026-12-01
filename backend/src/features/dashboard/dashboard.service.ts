/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */

import { Injectable } from '@nestjs/common';
import { DatabaseService } from 'src/database/database.service';
import { Role } from 'src/utils/enums';
import {
  ActivityItemDto,
  RecentActivityResponseDto,
} from './dto/responses/recent-activity.dto';
import {
  UserActivityItemDto,
  UserActivityResponseDto,
} from './dto/responses/user-activity.dto';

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
  ): Promise<RecentActivityResponseDto> {
    const isAdmin = role === Role.ADMIN;

    const [recentOrders, recentCustomers, recentStatusChanges] =
      await Promise.all([
        this.databaseService.order.findMany({
          take: limit,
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
          take: limit,
          orderBy: { createdAt: 'desc' },
          select: { id: true, username: true, createdAt: true },
        }),
        isAdmin
          ? this.databaseService.orderStatusHistory.findMany({
              where: { status: { not: 'PENDING' } },
              take: limit,
              orderBy: { createdAt: 'desc' },
              select: {
                status: true,
                createdAt: true,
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
        actorType: 'SUPPORT' as const,
        username: h.order.user.username,
        userId: h.order.user.id,
        orderId: h.order.id,
        orderNumber: h.order.orderNumber,
        orderStatus: h.status,
        createdAt: h.createdAt,
      })),
    ];

    const sorted = items
      .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime())
      .slice(0, limit);

    return { items: sorted };
  }

  /* ======================== getUserActivity (specific internal user) ======================== */
  async getUserActivity(
    userId: string,
    limit = 15,
  ): Promise<UserActivityResponseDto> {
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
    ] = await Promise.all([
      this.databaseService.product.findMany({
        where: { createdById: userId },
        take: limit,
        orderBy: { createdAt: 'desc' },
        select: {
          id: true,
          createdAt: true,
          displayNameKey: translationSelect,
        },
      }),
      this.databaseService.product.findMany({
        where: { updatedById: userId },
        take: limit,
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
        take: limit,
        orderBy: { createdAt: 'desc' },
        select: {
          id: true,
          createdAt: true,
          displayNameKey: translationSelect,
        },
      }),
      this.databaseService.category.findMany({
        where: { updatedById: userId },
        take: limit,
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
        take: limit,
        orderBy: { createdAt: 'desc' },
        select: { id: true, name: true, createdAt: true },
      }),
      this.databaseService.discount.findMany({
        where: { updatedById: userId },
        take: limit,
        orderBy: { updatedAt: 'desc' },
        select: { id: true, name: true, createdAt: true, updatedAt: true },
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
    ];

    return {
      items: items
        .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime())
        .slice(0, limit),
    };
  }
}
