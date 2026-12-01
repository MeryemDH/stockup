/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */

import { Injectable } from '@nestjs/common';
import { DatabaseService } from 'src/database/database.service';
import {
  OrdersRushHoursItemDto,
  OrdersRushHoursResponseDto,
} from './dto/responses/orders-rush-hours.dto';
import {
  OrdersByRegionItemDto,
  OrdersByRegionResponseDto,
} from './dto/responses/orders-by-region.dto';
import {
  OrdersByStatusItemDto,
  OrdersByStatusResponseDto,
} from './dto/responses/orders-by-status.dto';
import {
  OrdersTrendItemDto,
  OrdersTrendResponseDto,
} from './dto/responses/orders-trend.dto';
import { OrderKpisDto } from './dto/responses/order-kpis.dto';

/* -------------------------------------------------------------------------- */
/*                              Dashboard Service                              */
/* -------------------------------------------------------------------------- */
@Injectable()
export class OrderDashboardService {
  constructor(private readonly databaseService: DatabaseService) {}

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
}
