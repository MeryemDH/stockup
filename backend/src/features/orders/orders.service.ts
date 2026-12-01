/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */
import { Injectable } from '@nestjs/common';
import { EventEmitter2 } from '@nestjs/event-emitter';
import { DatabaseService } from 'src/database/database.service';
import { I18nService } from 'src/common/modules/i18n/i18n.service';
import { AppException } from 'src/common/exceptions/app.exception';
import { LanguageCode, StockStatus } from 'src/utils/enums';
import { ERRORS } from 'src/utils/constants';
import { applyDiscount } from 'src/utils/helpers/apply-discount.helper';
import { SettingsService } from '../settings/settings.service';
import {
  CART_INCLUDE,
  CartItemWithProduct,
} from '../cart/constants/cart.selects';
import {
  ORDER_INCLUDE,
  ORDER_INCLUDE_WITH_USER,
  ORDER_ITEM_INCLUDE,
  OrderItemWithProduct,
  OrderWithItems,
} from './constants/order.selects';
import { CreateOrderDto } from './dto/requests/create-order.dto';
import { UpdateOrderStatusDto } from './dto/requests/update-order-status.dto';
import {
  CreateOrderResponseDto,
  OrderItemProductDto,
  OrderItemResponseDto,
  OrderSummaryDto,
} from './dto/responses/create-order.dto';
import { UpdateOrderStatusResponseDto } from './dto/responses/update-order-status.dto';
import {
  GetMyOrderQueryDto,
  GetMyOrdersQueryDto,
  GetOrdersDashboardQueryDto,
} from './dto/requests/get-orders.dto';
import {
  DashboardOrderCardDto,
  DashboardOrderCustomerDto,
  GetMyOrderResponseDto,
  GetMyOrdersResponseDto,
  GetOrderDashboardResponseDto,
  GetOrdersDashboardResponseDto,
  OrderCardDto,
  OrderItemsPageDto,
  OrderStatusResponseDto,
} from './dto/responses/get-orders.dto';
import { OrdersStatsResponseDto } from './dto/responses/get-orders-stats.dto';
import { buildCursorResult } from 'src/utils/helpers/build-cursor-result.helper';
import {
  buildCursorPageInfo,
  buildPageInfo,
} from 'src/utils/helpers/build-page-info.helper';
import { RECOMMENDATION_EVENTS } from '../recommendation/events/recommendation.events';
import { NOTIFICATION_EVENTS } from '../notifications/constants/notification-events.constant';
import { OrderStatus } from '@prisma/client';
/* -------------------------------------------------------------------------- */
/*                              Orders Service                                */
/* -------------------------------------------------------------------------- */
@Injectable()
export class OrdersService {
  constructor(
    private readonly databaseService: DatabaseService,
    private readonly i18nService: I18nService,
    private readonly settingsService: SettingsService,
    private readonly eventEmitter: EventEmitter2,
  ) {}
  /*******************************createOrder*********************************** */
  async createOrder(
    userId: string,
    dto: CreateOrderDto,
    lang?: LanguageCode,
  ): Promise<CreateOrderResponseDto> {
    const cart = await this.databaseService.cart.findUnique({
      where: { userId },
      include: CART_INCLUDE,
    });

    if (!cart || cart.items.length === 0) {
      throw new AppException(ERRORS.cart.empty);
    }

    const [lineItems, { minOrderAmount }] = await Promise.all([
      this.buildLineItems(cart.items),
      this.settingsService.getSettings(),
    ]);

    const totalOriginal = +lineItems
      .reduce((sum, l) => sum + l.subtotalOriginal, 0)
      .toFixed(2);
    const totalDiscount = +lineItems
      .reduce(
        (sum, l) => sum + (l.subtotalOriginal - l.subtotalAfterDiscount),
        0,
      )
      .toFixed(2);
    const totalAmount = +(totalOriginal - totalDiscount).toFixed(2);

    if (minOrderAmount !== null && totalAmount < minOrderAmount) {
      throw new AppException(
        ERRORS.order.belowMinAmount,
        `Order total is below the minimum required amount of ${minOrderAmount} TND.`,
      );
    }

    //generate order number + create order + decrement stock + clear cart
    const order = await this.databaseService.$transaction(async (tx) => {
      const orderNumber = await this.generateOrderNumber(tx);

      const created = await tx.order.create({
        data: {
          orderNumber,
          userId,
          internalNote: dto.internalNote ?? null,
          totalOriginal,
          totalDiscount,
          totalAmount,
          items: {
            create: lineItems.map((l) => ({
              productId: l.productId,
              quantity: l.quantity,
              unitPrice: l.unitPrice,
              unitPriceAfterDiscount: l.unitPriceAfterDiscount,
              discountAmountPerUnit: l.discountAmountPerUnit,
              subtotalOriginal: l.subtotalOriginal,
              subtotalAfterDiscount: l.subtotalAfterDiscount,
            })),
          },
        },
        include: ORDER_INCLUDE,
      });

      await Promise.all(
        lineItems.map((l) => {
          const newStock = l.currentStock - l.quantity;
          const stockStatus =
            newStock <= 0
              ? StockStatus.OUT_OF_STOCK
              : newStock <= l.lowStockThreshold
                ? StockStatus.LOW_STOCK
                : StockStatus.IN_STOCK;
          return tx.product.update({
            where: { id: l.productId },
            data: { stock: { decrement: l.quantity }, stockStatus },
          });
        }),
      );

      await tx.orderStatusHistory.create({
        data: { orderId: created.id, status: created.status },
      });

      await tx.cartItem.deleteMany({ where: { cartId: cart.id } });

      return created;
    });

    this.eventEmitter.emit(NOTIFICATION_EVENTS.ORDER_PLACED, {
      userId,
      orderNumber: order.orderNumber,
      totalAmount: order.totalAmount,
    });
    this.eventEmitter.emit(NOTIFICATION_EVENTS.NEW_ORDER, {
      customerId: userId,
      orderNumber: order.orderNumber,
      totalAmount: order.totalAmount,
    });

    return this.formatOrder(order, lang);
  }

  /*******************************updateOrderStatus*********************************** */
  async updateOrderStatus(
    orderId: string,
    dto: UpdateOrderStatusDto,
    callerId: string,
  ): Promise<UpdateOrderStatusResponseDto> {
    const existing = await this.databaseService.order.findUnique({
      where: { id: orderId },
      select: { id: true, userId: true, orderNumber: true },
    });

    if (!existing) throw new AppException(ERRORS.order.notFound);

    const updated = await this.databaseService.$transaction(async (tx) => {
      const order = await tx.order.update({
        where: { id: orderId },
        data: { status: dto.status },
        select: { id: true, orderNumber: true, status: true, updatedAt: true },
      });
      await tx.orderStatusHistory.create({
        data: { orderId, status: dto.status, changedById: callerId },
      });
      return order;
    });

    this.eventEmitter.emit(NOTIFICATION_EVENTS.ORDER_STATUS_CHANGED, {
      userId: existing.userId,
      orderNumber: existing.orderNumber,
      newStatus: dto.status,
    });
    if (dto.status === OrderStatus.CONFIRMED) {
      await this.eventEmitter.emitAsync(RECOMMENDATION_EVENTS.ORDER_CONFIRMED, {
        userId: existing.userId,
        orderId: existing.id,
      });
    }
    if (dto.status === OrderStatus.DELIVERED) {
      const items = await this.databaseService.orderItem.findMany({
        where: { orderId },
        select: {
          product: { select: { id: true, stock: true, stockStatus: true } },
        },
      });
      for (const { product: p } of items) {
        if (p.stockStatus === StockStatus.OUT_OF_STOCK) {
          this.eventEmitter.emit(NOTIFICATION_EVENTS.OUT_OF_STOCK, {
            productId: p.id,
          });
        } else if (p.stockStatus === StockStatus.LOW_STOCK) {
          this.eventEmitter.emit(NOTIFICATION_EVENTS.LOW_STOCK, {
            productId: p.id,
            stock: p.stock,
          });
        }
      }
    }
    return updated;
  }

  /*******************************findMyOrderStatus (mobile)*********************************** */
  async findMyOrderStatus(
    userId: string,
    orderId: string,
  ): Promise<OrderStatusResponseDto> {
    const order = await this.databaseService.order.findFirst({
      where: { id: orderId, userId },
      select: {
        orderNumber: true,
        status: true,
        updatedAt: true,
        statusHistory: {
          select: { status: true, createdAt: true },
          orderBy: { createdAt: 'asc' },
        },
      },
    });

    if (!order) throw new AppException(ERRORS.order.notFound);

    return {
      orderNumber: order.orderNumber,
      status: order.status,
      updatedAt: order.updatedAt,
      history: order.statusHistory,
    };
  }

  /*******************************findMyOrders (mobile)*********************************** */
  async findMyOrders(
    userId: string,
    query: GetMyOrdersQueryDto,
  ): Promise<GetMyOrdersResponseDto> {
    const { cursor, limit } = query;

    const raw = await this.databaseService.order.findMany({
      where: { userId },
      take: limit + 1,
      ...(cursor && { cursor: { id: cursor }, skip: 1 }),
      orderBy: [{ createdAt: 'desc' }, { id: 'desc' }],
      select: {
        id: true,
        orderNumber: true,
        status: true,
        createdAt: true,
      },
    });

    const { nodes, hasNextPage, nextCursor } = buildCursorResult(raw, limit);

    return {
      pageInfo: buildCursorPageInfo(nextCursor, hasNextPage),
      nodes: nodes.map(
        (o): OrderCardDto => ({
          id: o.id,
          orderNumber: o.orderNumber,
          status: o.status,
          createdAt: o.createdAt,
        }),
      ),
    };
  }

  /*******************************findMyOrder (mobile)*********************************** */
  async findMyOrder(
    userId: string,
    orderId: string,
    query: GetMyOrderQueryDto,
    lang?: LanguageCode,
  ): Promise<GetMyOrderResponseDto> {
    const order = await this.databaseService.order.findFirst({
      where: { id: orderId, userId },
      select: {
        id: true,
        orderNumber: true,
        status: true,
        internalNote: true,
        totalOriginal: true,
        totalDiscount: true,
        totalAmount: true,
        createdAt: true,
        updatedAt: true,
        _count: { select: { items: true } },
      },
    });

    if (!order) throw new AppException(ERRORS.order.notFound);

    const { cursor, limit } = query;

    const rawItems = await this.databaseService.orderItem.findMany({
      where: { orderId },
      take: limit + 1,
      ...(cursor && { cursor: { id: cursor }, skip: 1 }),
      orderBy: [{ createdAt: 'asc' }, { id: 'asc' }],
      include: ORDER_ITEM_INCLUDE,
    });

    const { nodes, hasNextPage, nextCursor } = buildCursorResult(
      rawItems,
      limit,
    );

    const summary: OrderSummaryDto = {
      totalOriginal: order.totalOriginal,
      totalDiscount: order.totalDiscount,
      totalAmount: order.totalAmount,
      itemCount: order._count.items,
    };

    const items: OrderItemsPageDto = {
      pageInfo: buildCursorPageInfo(nextCursor, hasNextPage),
      nodes: nodes.map((item) => this.formatItem(item, lang)),
    };

    return {
      id: order.id,
      orderNumber: order.orderNumber,
      status: order.status,
      internalNote: order.internalNote,
      summary,
      items,
      createdAt: order.createdAt,
      updatedAt: order.updatedAt,
    };
  }

  /*******************************findAllOrders (dashboard)*********************************** */
  async findAllOrders(
    query: GetOrdersDashboardQueryDto,
  ): Promise<GetOrdersDashboardResponseDto> {
    const { page, limit, status, search } = query;
    const skip = (page - 1) * limit;

    const where = {
      ...(status && { status }),
      ...(search && {
        OR: [
          { orderNumber: { contains: search, mode: 'insensitive' as const } },
          {
            user: {
              username: { contains: search, mode: 'insensitive' as const },
            },
          },
        ],
      }),
    };

    const [orders, total] = await Promise.all([
      this.databaseService.order.findMany({
        where,
        skip,
        take: limit,
        orderBy: { createdAt: 'desc' },
        select: {
          id: true,
          orderNumber: true,
          status: true,
          totalAmount: true,
          createdAt: true,
          internalNote: true,
          user: { select: { username: true } },
          _count: { select: { items: true } },
        },
      }),
      this.databaseService.order.count({ where }),
    ]);

    return {
      pageInfo: buildPageInfo(page, limit, total),
      nodes: orders.map(
        (o): DashboardOrderCardDto => ({
          id: o.id,
          orderNumber: o.orderNumber,
          status: o.status,
          totalAmount: o.totalAmount,
          itemCount: o._count.items,
          username: o.user.username,
          internalNote: o.internalNote,
          createdAt: o.createdAt,
        }),
      ),
    };
  }

  /*******************************findOneOrder (dashboard)*********************************** */
  async findOneOrder(
    orderId: string,
    lang?: LanguageCode,
  ): Promise<GetOrderDashboardResponseDto> {
    const order = await this.databaseService.order.findUnique({
      where: { id: orderId },
      include: ORDER_INCLUDE_WITH_USER,
    });

    if (!order) throw new AppException(ERRORS.order.notFound);

    const items = order.items.map((item: OrderItemWithProduct) =>
      this.formatItem(item, lang),
    );
    const summary: OrderSummaryDto = {
      totalOriginal: order.totalOriginal,
      totalDiscount: order.totalDiscount,
      totalAmount: order.totalAmount,
      itemCount: items.reduce((sum, i) => sum + i.quantity, 0),
    };

    const customer: DashboardOrderCustomerDto = {
      id: order.user.id,
      username: order.user.username,
      isVerified: order.user.isVerified,
      phoneNumber: order.user.profile?.phoneNumber ?? '',
      userImageUrl: order.user.profile?.userImageUrl ?? '',
      shopName: order.user.profile?.shopName ?? null,
      address: order.user.profile?.address ?? null,
      mapsUrl: order.user.profile?.mapsUrl ?? null,
      city: order.user.profile?.city ?? null,
      postalCode: order.user.profile?.postalCode ?? null,
    };

    return {
      id: order.id,
      orderNumber: order.orderNumber,
      status: order.status,
      internalNote: order.internalNote,
      items,
      summary,
      customer,
      createdAt: order.createdAt,
      updatedAt: order.updatedAt,
    };
  }

  /* ======================================================================= */
  /*                             PRIVATE METHODS                              */
  /* ======================================================================= */

  private async generateOrderNumber(
    tx: Parameters<Parameters<DatabaseService['$transaction']>[0]>[0],
  ): Promise<string> {
    const year = new Date().getFullYear();
    const prefix = `#ORD-${year}-`;

    // Use MAX over existing sequence numbers so deletions never cause collisions.
    const orders = await tx.order.findMany({
      where: { orderNumber: { startsWith: prefix } },
      select: { orderNumber: true },
    });

    const maxSeq = orders.reduce((max, { orderNumber }) => {
      const n = parseInt(orderNumber.slice(prefix.length), 10);
      return Number.isFinite(n) ? Math.max(max, n) : max;
    }, 0);

    return `${prefix}${String(maxSeq + 1).padStart(3, '0')}`;
  }

  private async buildLineItems(cartItems: CartItemWithProduct[]) {
    const productIds = cartItems.map((i) => i.productId);

    const products = await this.databaseService.product.findMany({
      where: { id: { in: productIds }, isActive: true },
      select: {
        id: true,
        stock: true,
        maxQuantityPerOrder: true,
        lowStockThreshold: true,
      },
    });

    if (products.length !== productIds.length) {
      throw new AppException(ERRORS.order.productUnavailable);
    }

    const productMap = new Map(products.map((p) => [p.id, p]));

    return cartItems.map((item) => {
      const product = productMap.get(item.productId)!;

      if (item.quantity > product.stock) {
        throw new AppException(ERRORS.order.insufficientStock);
      }

      const unitPrice = item.product.price;
      const promo = item.product.Discounts[0]?.discount ?? null;
      const {
        finalPrice: unitPriceAfterDiscount,
        discountAmount: discountAmountPerUnit,
      } = applyDiscount(unitPrice, promo);

      const subtotalOriginal = +(unitPrice * item.quantity).toFixed(2);
      const subtotalAfterDiscount = +(
        unitPriceAfterDiscount * item.quantity
      ).toFixed(2);

      return {
        productId: item.productId,
        quantity: item.quantity,
        currentStock: product.stock,
        lowStockThreshold: product.lowStockThreshold,
        unitPrice,
        unitPriceAfterDiscount: +unitPriceAfterDiscount.toFixed(2),
        discountAmountPerUnit: +discountAmountPerUnit.toFixed(2),
        subtotalOriginal,
        subtotalAfterDiscount,
      };
    });
  }

  private formatOrder(
    order: OrderWithItems,
    lang?: LanguageCode,
  ): CreateOrderResponseDto {
    const items = order.items.map((item) => this.formatItem(item, lang));

    const summary: OrderSummaryDto = {
      totalOriginal: order.totalOriginal,
      totalDiscount: order.totalDiscount,
      totalAmount: order.totalAmount,
      itemCount: items.reduce((sum, i) => sum + i.quantity, 0),
    };

    return {
      id: order.id,
      orderNumber: order.orderNumber,
      status: order.status,
      internalNote: order.internalNote,
      items,
      summary,
      createdAt: order.createdAt,
    };
  }

  private formatItem(
    item: OrderItemWithProduct,
    lang?: LanguageCode,
  ): OrderItemResponseDto {
    const product: OrderItemProductDto = {
      id: item.product.id,
      displayProductName: this.i18nService.buildDisplayName(
        item.product.displayNameKey,
        lang,
      )!,
      images: item.product.images.map((img) => img.url),
    };

    return {
      id: item.id,
      productId: item.productId,
      quantity: item.quantity,
      unitPrice: item.unitPrice,
      unitPriceAfterDiscount: item.unitPriceAfterDiscount,
      discountAmountPerUnit: item.discountAmountPerUnit,
      subtotalOriginal: item.subtotalOriginal,
      subtotalAfterDiscount: item.subtotalAfterDiscount,
      product,
    };
  }

  /* ======================== getStats ======================== */
  async getStats(): Promise<OrdersStatsResponseDto> {
    const [total, pending, confirmed, shipped, delivered, cancelled, refunded] =
      await this.databaseService.$transaction([
        this.databaseService.order.count(),
        this.databaseService.order.count({ where: { status: 'PENDING' } }),
        this.databaseService.order.count({ where: { status: 'CONFIRMED' } }),
        this.databaseService.order.count({ where: { status: 'SHIPPED' } }),
        this.databaseService.order.count({ where: { status: 'DELIVERED' } }),
        this.databaseService.order.count({ where: { status: 'CANCELLED' } }),
        this.databaseService.order.count({ where: { status: 'REFUNDED' } }),
      ]);
    return {
      total,
      pending,
      confirmed,
      shipped,
      delivered,
      cancelled,
      refunded,
    };
  }
}
