/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */
import { Injectable } from '@nestjs/common';
import { DatabaseService } from 'src/database/database.service';
import { I18nService } from 'src/common/modules/i18n/i18n.service';
import { AppException } from 'src/common/exceptions/app.exception';
import { LanguageCode } from 'src/utils/enums';
import { ERRORS } from 'src/utils/constants';
import { applyDiscount } from 'src/utils/helpers/apply-discount.helper';
import { SettingsService } from '../settings/settings.service';
import {
  CART_INCLUDE,
  CartItemWithProduct,
} from '../cart/constants/cart.selects';
import {
  ORDER_INCLUDE,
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

/* -------------------------------------------------------------------------- */
/*                              Orders Service                                */
/* -------------------------------------------------------------------------- */
@Injectable()
export class OrdersService {
  constructor(
    private readonly databaseService: DatabaseService,
    private readonly i18nService: I18nService,
    private readonly settingsService: SettingsService,
  ) {}

  /* ======================================================================= */
  /*                              PUBLIC METHODS                              */
  /* ======================================================================= */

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

    const lineItems = await this.buildLineItems(cart.items);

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

    const { minOrderAmount } = await this.settingsService.getSettings();
    if (minOrderAmount !== null && totalAmount < minOrderAmount) {
      throw new AppException(ERRORS.order.belowMinAmount);
    }

    // Atomic: generate order number + create order + decrement stock + clear cart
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

      for (const l of lineItems) {
        await tx.product.update({
          where: { id: l.productId },
          data: { stock: { decrement: l.quantity } },
        });
      }

      await tx.cartItem.deleteMany({ where: { cartId: cart.id } });

      return created;
    });

    return this.formatOrder(order, lang);
  }

  async updateOrderStatus(
    orderId: string,
    dto: UpdateOrderStatusDto,
  ): Promise<UpdateOrderStatusResponseDto> {
    const existing = await this.databaseService.order.findUnique({
      where: { id: orderId },
      select: { id: true },
    });

    if (!existing) throw new AppException(ERRORS.order.notFound);

    const updated = await this.databaseService.order.update({
      where: { id: orderId },
      data: { status: dto.status },
      select: { id: true, orderNumber: true, status: true, updatedAt: true },
    });

    return updated;
  }

  /* ======================================================================= */
  /*                             PRIVATE METHODS                              */
  /* ======================================================================= */

  private async generateOrderNumber(
    tx: Parameters<Parameters<DatabaseService['$transaction']>[0]>[0],
  ): Promise<string> {
    const year = new Date().getFullYear();
    const count = await tx.order.count({
      where: {
        createdAt: {
          gte: new Date(`${year}-01-01`),
          lt: new Date(`${year + 1}-01-01`),
        },
      },
    });
    return `#ORD-${year}-${String(count + 1).padStart(3, '0')}`;
  }

  private async buildLineItems(cartItems: CartItemWithProduct[]) {
    const productIds = cartItems.map((i) => i.productId);

    const products = await this.databaseService.product.findMany({
      where: { id: { in: productIds }, isActive: true },
      select: { id: true, stock: true, maxQuantityPerOrder: true },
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
      const promo = item.product.Discounts[0]?.Discount ?? null;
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
}
