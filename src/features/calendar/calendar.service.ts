import { Injectable } from '@nestjs/common';
import { DiscountStatus } from 'src/utils/enums';
import { DatabaseService } from 'src/database/database.service';
import { GetCalendarEventsDto } from './dto/requests/get-calendar-events.dto';
import type {
  CalendarDiscountDto,
  CalendarEventsDataDto,
  CalendarNotificationDto,
  CalendarOrderDto,
} from './dto/responses/get-calendar-events.dto';

@Injectable()
export class CalendarService {
  constructor(private readonly db: DatabaseService) {}

  async getEvents(dto: GetCalendarEventsDto): Promise<CalendarEventsDataDto> {
    const monthStart = new Date(dto.year, dto.month - 1, 1);
    const monthEnd = new Date(dto.year, dto.month, 0, 23, 59, 59, 999);

    const [discounts, orders, notifications] = await Promise.all([
      this.getDiscounts(monthStart, monthEnd),
      this.getOrders(monthStart, monthEnd),
      this.getCustomNotifications(monthStart, monthEnd),
    ]);

    return { discounts, orders, customNotifications: notifications };
  }

  private async getDiscounts(
    monthStart: Date,
    monthEnd: Date,
  ): Promise<CalendarDiscountDto[]> {
    const rows = await this.db.discount.findMany({
      where: {
        startDate: { lte: monthEnd },
        endDate: { gte: monthStart },
      },
      select: { id: true, name: true, startDate: true, endDate: true },
    });

    const today = new Date();
    return rows.map((d) => ({
      id: d.id,
      name: d.name,
      startDate: d.startDate,
      endDate: d.endDate,
      status: this.computeDiscountStatus(d.startDate, d.endDate, today),
    }));
  }

  private async getOrders(
    monthStart: Date,
    monthEnd: Date,
  ): Promise<CalendarOrderDto[]> {
    const rows = await this.db.order.findMany({
      where: { createdAt: { gte: monthStart, lte: monthEnd } },
      select: {
        id: true,
        orderNumber: true,
        status: true,
        createdAt: true,
        user: {
          select: {
            username: true,
            profile: {
              select: {
                phoneNumber: true,
                shopName: true,
                address: true,
                city: true,
                postalCode: true,
                mapsUrl: true,
              },
            },
          },
        },
      },
      orderBy: { createdAt: 'asc' },
    });

    return rows.map((o) => ({
      id: o.id,
      orderNumber: o.orderNumber,
      status: o.status,
      createdAt: o.createdAt,
      customerName: o.user.username,
      phoneNumber: o.user.profile?.phoneNumber ?? '—',
      shopName: o.user.profile?.shopName ?? null,
      address: o.user.profile?.address ?? null,
      city: o.user.profile?.city ?? null,
      postalCode: o.user.profile?.postalCode ?? null,
      mapsUrl: o.user.profile?.mapsUrl ?? null,
    }));
  }

  private async getCustomNotifications(
    monthStart: Date,
    monthEnd: Date,
  ): Promise<CalendarNotificationDto[]> {
    const rows = await this.db.customNotification.findMany({
      where: { scheduledAt: { gte: monthStart, lte: monthEnd } },
      select: {
        id: true,
        scheduledAt: true,
        status: true,
        titleKey: { include: { translations: true } },
      },
    });

    return rows.map((n) => {
      const translation = n.titleKey.translations[0];
      return {
        id: n.id,
        title: translation?.text ?? '—',
        scheduledAt: n.scheduledAt,
        status: n.status,
      };
    });
  }

  private computeDiscountStatus(
    startDate: Date,
    endDate: Date,
    today: Date,
  ): DiscountStatus {
    const start = new Date(startDate.toDateString());
    const end = new Date(endDate.toDateString());
    const now = new Date(today.toDateString());
    if (now < start) return DiscountStatus.SCHEDULED;
    if (now > end) return DiscountStatus.EXPIRED;
    return DiscountStatus.ACTIVE;
  }
}
