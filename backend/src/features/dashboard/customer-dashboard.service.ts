/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */

import { Injectable } from '@nestjs/common';
import { DatabaseService } from 'src/database/database.service';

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

/* -------------------------------------------------------------------------- */
/*                              Dashboard Service                              */
/* -------------------------------------------------------------------------- */
@Injectable()
export class CustomerDashboardService {
  constructor(private readonly databaseService: DatabaseService) {}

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
}
