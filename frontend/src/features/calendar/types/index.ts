/* -------------------------------------------------------------------------- */
/*                                 Dependencies                              */
/* -------------------------------------------------------------------------- */
import {
  CustomNotificationStatus,
  DiscountStatus,
  DiscountType,
  OrderStatus
} from '@shared/types/enum';

/* -------------------------------------------------------------------------- */
/*                                   Types                                   */
/* -------------------------------------------------------------------------- */
export type CalendarDiscount = {
  id: string;
  name: string;
  startDate: string;
  endDate: string;
  status: DiscountStatus;
  discountType: DiscountType;
  discountValue: number;
};

export type CalendarOrder = {
  id: string;
  orderNumber: string;
  status: OrderStatus;
  createdAt: string;
  customerName: string;
  phoneNumber: string;
  shopName: string | null;
  address: string | null;
  city: string | null;
  postalCode: string | null;
  mapsUrl: string | null;
};

export type CalendarNotification = {
  id: string;
  title: string;
  scheduledAt: string;
  status: CustomNotificationStatus;
};

export type CalendarEventsData = {
  discounts: CalendarDiscount[];
  orders: CalendarOrder[];
  customNotifications: CalendarNotification[];
};

/* -------------------------------------------------------------------------- */
/*                                   API Types                               */
/* -------------------------------------------------------------------------- */
export type ApiGetCalendarEvents = {
  data: CalendarEventsData;
};
