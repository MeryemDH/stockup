/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */
import { Injectable } from '@nestjs/common';
import { OnEvent } from '@nestjs/event-emitter';
import { Role } from '@prisma/client';
import { NotificationType } from 'src/utils/enums';
import { DatabaseService } from 'src/database/database.service';
import { NOTIFICATION_EVENTS } from '../constants/notification-events.constant';
import type {
  LowStockEvent,
  NewOrderEvent,
  OrderPlacedEvent,
  OrderStatusChangedEvent,
  OutOfStockEvent,
  PromotionEvent,
} from '../events/notification-event.types';
import { NotificationsService } from '../notifications.service';

/* -------------------------------------------------------------------------- */
/*                          Notification Listener                             */
/* -------------------------------------------------------------------------- */

const ORDER_STATUS_LABELS: Record<
  string,
  { fr: string; en: string; ar: string }
> = {
  CONFIRMED: { fr: 'confirmée', en: 'confirmed', ar: 'مؤكد' },
  SHIPPED: { fr: 'expédiée', en: 'shipped', ar: 'تم الشحن' },
  DELIVERED: { fr: 'livrée', en: 'delivered', ar: 'تم التسليم' },
  CANCELLED: { fr: 'annulée', en: 'cancelled', ar: 'ملغى' },
  REFUNDED: { fr: 'remboursée', en: 'refunded', ar: 'تم الاسترداد' },
};

@Injectable()
export class NotificationListener {
  constructor(
    private readonly notificationsService: NotificationsService,
    private readonly db: DatabaseService,
  ) {}

  /* ─── Customer: order confirmed ─────────────────────────────────────────── */
  @OnEvent(NOTIFICATION_EVENTS.ORDER_PLACED)
  async handleOrderPlaced({
    userId,
    orderNumber,
    totalAmount,
  }: OrderPlacedEvent) {
    await this.notificationsService.send({
      userId,
      type: NotificationType.ORDER_PLACED,
      titleI18n: {
        fr: 'Commande confirmée',
        en: 'Order confirmed',
        ar: 'تم تأكيد الطلب',
      },
      bodyI18n: {
        fr: `Votre commande ${orderNumber} (${totalAmount.toFixed(2)} TND) a bien été reçue.`,
        en: `Your order ${orderNumber} (${totalAmount.toFixed(2)} TND) has been received.`,
        ar: `تم استلام طلبك ${orderNumber} (${totalAmount.toFixed(2)} دينار) بنجاح.`,
      },
      data: { orderNumber },
      channel: 'MOBILE',
      delivery: 'BOTH',
    });
  }

  /* ─── Customer: order status changed ────────────────────────────────────── */
  @OnEvent(NOTIFICATION_EVENTS.ORDER_STATUS_CHANGED)
  async handleOrderStatusChanged({
    userId,
    orderNumber,
    newStatus,
  }: OrderStatusChangedEvent) {
    const label = ORDER_STATUS_LABELS[newStatus] ?? {
      fr: newStatus.toLowerCase(),
      en: newStatus.toLowerCase(),
      ar: newStatus.toLowerCase(),
    };

    await this.notificationsService.send({
      userId,
      type: NotificationType.ORDER_STATUS_CHANGED,
      titleI18n: {
        fr: 'Statut de commande mis à jour',
        en: 'Order status updated',
        ar: 'تحديث حالة الطلب',
      },
      bodyI18n: {
        fr: `Votre commande ${orderNumber} est maintenant ${label.fr}.`,
        en: `Your order ${orderNumber} is now ${label.en}.`,
        ar: `طلبك ${orderNumber} أصبح الآن ${label.ar}.`,
      },
      data: { orderNumber, status: newStatus },
      channel: 'MOBILE',
      delivery: 'BOTH',
    });
  }

  /* ─── Staff: new order placed by customer ───────────────────────────────── */
  @OnEvent(NOTIFICATION_EVENTS.NEW_ORDER)
  async handleNewOrder({
    customerId,
    orderNumber,
    totalAmount,
  }: NewOrderEvent) {
    const [customer, staff] = await Promise.all([
      this.db.user.findUnique({
        where: { id: customerId },
        select: { username: true },
      }),
      this.db.user.findMany({
        where: {
          role: { in: [Role.ADMIN, Role.SUPPORT] },
          accountStatus: 'ACTIVE',
        },
        select: { id: true },
      }),
    ]);

    const name = customer?.username ?? 'Un client';
    const amount = totalAmount.toFixed(2);

    await Promise.all(
      staff.map((u) =>
        this.notificationsService.send({
          userId: u.id,
          type: NotificationType.NEW_ORDER,
          titleI18n: {
            fr: 'Nouvelle commande',
            en: 'New order',
            ar: 'طلب جديد',
          },
          bodyI18n: {
            fr: `${name} a passé la commande ${orderNumber} — ${amount} TND.`,
            en: `${name} placed order ${orderNumber} — ${amount} TND.`,
            ar: `قام ${name} بتقديم الطلب ${orderNumber} — ${amount} دينار.`,
          },
          data: { orderNumber },
          channel: 'WEB',
          delivery: 'BOTH',
        }),
      ),
    );
  }

  /* ─── Admin: product low on stock ───────────────────────────────────────── */
  @OnEvent(NOTIFICATION_EVENTS.LOW_STOCK)
  async handleLowStock({ productId, stock }: LowStockEvent) {
    const [product, admins] = await Promise.all([
      this.db.product.findUnique({
        where: { id: productId },
        select: {
          displayNameKey: {
            select: {
              translations: { select: { text: true, language: true } },
            },
          },
        },
      }),
      this.db.user.findMany({
        where: { role: Role.ADMIN, accountStatus: 'ACTIVE' },
        select: { id: true },
      }),
    ]);

    const name = this.resolveProductName(
      product?.displayNameKey?.translations ?? [],
    );

    await Promise.all(
      admins.map((u) =>
        this.notificationsService.send({
          userId: u.id,
          type: NotificationType.LOW_STOCK,
          titleI18n: {
            fr: 'Stock faible',
            en: 'Low stock alert',
            ar: 'تحذير: مخزون منخفض',
          },
          bodyI18n: {
            fr: `"${name.fr}" — seulement ${stock} unité(s) restante(s).`,
            en: `"${name.en}" — only ${stock} unit(s) remaining.`,
            ar: `"${name.ar}" — لم يتبق سوى ${stock} وحدة.`,
          },
          data: { productId },
          channel: 'WEB',
          delivery: 'BOTH',
        }),
      ),
    );
  }

  /* ─── Admin: product out of stock (rupture) ─────────────────────────────── */
  @OnEvent(NOTIFICATION_EVENTS.OUT_OF_STOCK)
  async handleOutOfStock({ productId }: OutOfStockEvent) {
    const [product, admins] = await Promise.all([
      this.db.product.findUnique({
        where: { id: productId },
        select: {
          displayNameKey: {
            select: {
              translations: { select: { text: true, language: true } },
            },
          },
        },
      }),
      this.db.user.findMany({
        where: { role: Role.ADMIN, accountStatus: 'ACTIVE' },
        select: { id: true },
      }),
    ]);

    const name = this.resolveProductName(
      product?.displayNameKey?.translations ?? [],
    );

    await Promise.all(
      admins.map((u) =>
        this.notificationsService.send({
          userId: u.id,
          type: NotificationType.OUT_OF_STOCK,
          titleI18n: {
            fr: 'Rupture de stock',
            en: 'Out of stock',
            ar: 'نفاد المخزون',
          },
          bodyI18n: {
            fr: `"${name.fr}" est en rupture de stock.`,
            en: `"${name.en}" is out of stock.`,
            ar: `"${name.ar}" نفد من المخزون.`,
          },
          data: { productId },
          channel: 'WEB',
          delivery: 'BOTH',
        }),
      ),
    );
  }

  /* ─── Customers: new promotion activated (push-only, no DB storage) ─────── */
  @OnEvent(NOTIFICATION_EVENTS.PROMOTION)
  async handlePromotion({
    discountId,
    discountName,
    discountValue,
    discountType,
  }: PromotionEvent) {
    const customers = await this.db.user.findMany({
      where: { role: Role.CUSTOMER, accountStatus: 'ACTIVE' },
      select: { id: true },
    });

    const isPct = discountType === 'PERCENTAGE';
    const valueFr = isPct
      ? `${discountValue}%`
      : `${discountValue.toFixed(2)} TND`;
    const valueEn = valueFr;
    const valueAr = isPct
      ? `${discountValue}%`
      : `${discountValue.toFixed(2)} دينار`;

    await Promise.all(
      customers.map((u) =>
        this.notificationsService.send({
          userId: u.id,
          type: NotificationType.PROMOTION,
          titleI18n: {
            fr: 'Nouvelle promotion',
            en: 'New promotion',
            ar: 'عرض جديد',
          },
          bodyI18n: {
            fr: `Profitez de "${discountName}" — ${valueFr} de réduction !`,
            en: `Enjoy "${discountName}" — ${valueEn} off!`,
            ar: `استفد من "${discountName}" — خصم ${valueAr}!`,
          },
          data: { discountId },
          channel: 'MOBILE',
          delivery: 'PUSH', // broadcast via FCM only — no per-user DB row
        }),
      ),
    );
  }

  /* ─── Helper: resolve product display name in all 3 languages ───────────── */
  private resolveProductName(
    translations: Array<{ text: string; language: string }>,
  ): { fr: string; en: string; ar: string } {
    const get = (lang: string) =>
      translations.find((t) => t.language === lang)?.text ?? '—';
    return { fr: get('FR'), en: get('EN'), ar: get('AR') };
  }
}
