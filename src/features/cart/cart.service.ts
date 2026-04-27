import { Injectable } from '@nestjs/common';
import { AppException } from 'src/common/exceptions/app.exception';
import { DiscountType, LanguageCode } from 'src/utils/enums';
import { DatabaseService } from 'src/database/database.service';
import { I18nService } from 'src/common/modules/i18n/i18n.service';
import { ERRORS } from 'src/utils/constants';
import {
  CART_INCLUDE,
  CartItemWithProduct,
  CartWithItems,
} from './constants/cart.selects';
import {
  AddToCartDto,
  // UpdateCartItemDto,
  // RemoveCartItemsDto,
} from './dto/requests/add-to-cart.dto';
import { AddToCartResponseDto } from './dto/responses/add-to-cart.dto';
import {
  CartItemDiscountDto,
  CartItemDto,
} from './dto/responses/get-cart-item.dto';
import { CartSummaryDto } from './dto/responses/cart-sammary.dto';

/* -------------------------------------------------------------------------- */
/*                               Cart Service                                 */
/* -------------------------------------------------------------------------- */
@Injectable()
export class CartService {
  constructor(
    private readonly databaseService: DatabaseService,
    private readonly i18nService: I18nService,
  ) {}

  /* ======================================================================= */
  /*                              PUBLIC METHODS                              */
  /* ======================================================================= */

  /** GET /cart — fetch or lazily create the user's cart 
  async getCart(userId: string, lang?: LanguageCode): Promise<CartResponseDto> {
    const cart = await this.findOrCreateCart(userId);
    return this.formatCart(cart, lang);
  }
*/
  /** POST /cart/items — add a product (or increase quantity if already present) */
  async addItem(
    userId: string,
    dto: AddToCartDto,
    lang?: LanguageCode,
  ): Promise<AddToCartResponseDto> {
    const product = await this.findActiveProduct(dto.productId);
    this.validateQuantity(
      dto.quantity,
      product.stock,
      product.maxQuantityPerOrder,
    );

    const cart = await this.findOrCreateCart(userId);

    const existing = cart.items.find((i) => i.productId === dto.productId);

    if (existing) {
      const newQty = existing.quantity + dto.quantity;
      this.validateQuantity(newQty, product.stock, product.maxQuantityPerOrder);

      await this.databaseService.cartItem.update({
        where: { id: existing.id },
        data: { quantity: newQty, updatedAt: new Date() },
      });
    } else {
      await this.databaseService.cartItem.create({
        data: {
          cartId: cart.id,
          productId: dto.productId,
          quantity: dto.quantity,
        },
      });
    }

    const updated = await this.reloadCart(cart.id);
    return this.formatCart(updated, lang);
  }

  /** PATCH /cart/items/:itemId — update quantity of a specific cart item 
  async updateItem(
    userId: string,
    itemId: string,
    dto: UpdateCartItemDto,
    lang?: LanguageCode,
  ): Promise<CartResponseDto> {
    const item = await this.findOwnedItem(userId, itemId);
    const product = await this.findActiveProduct(item.productId);
    this.validateQuantity(
      dto.quantity,
      product.stock,
      product.maxQuantityPerOrder,
    );

    await this.databaseService.cartItem.update({
      where: { id: itemId },
      data: { quantity: dto.quantity, updatedAt: new Date() },
    });

    const cart = await this.reloadCart(item.cartId);
    return this.formatCart(cart, lang);
  }*/

  /** DELETE /cart/items — remove one or more items by ID 
  async removeItems(
    userId: string,
    dto: RemoveCartItemsDto,
  ): Promise<RemoveCartItemsResponseDto> {
    const cart = await this.findOrCreateCart(userId);

    // Verify all item IDs belong to this cart
    const owned = cart.items.filter((i) => dto.cartItemIds.includes(i.id));
    if (owned.length !== dto.cartItemIds.length) {
      throw new AppException(ERRORS.cart.itemNotFound);
    }

    const { count } = await this.databaseService.cartItem.deleteMany({
      where: { id: { in: dto.cartItemIds }, cartId: cart.id },
    });

    return { removedCount: count };
  }*/

  /** DELETE /cart — clear all items
  async clearCart(userId: string): Promise<ClearCartResponseDto> {
    const cart = await this.findOrCreateCart(userId);
    await this.databaseService.cartItem.deleteMany({
      where: { cartId: cart.id },
    });
    return { cleared: true };
  } */

  /* ======================================================================= */
  /*                             PRIVATE METHODS                              */
  /* ======================================================================= */

  /* ----------------------------Fetch helpers------------------------------ */

  private async findOrCreateCart(userId: string): Promise<CartWithItems> {
    const existing = await this.databaseService.cart.findUnique({
      where: { userId },
      include: CART_INCLUDE,
    });
    if (existing) return existing;

    return this.databaseService.cart.create({
      data: { userId },
      include: CART_INCLUDE,
    });
  }

  private async reloadCart(cartId: string): Promise<CartWithItems> {
    const cart = await this.databaseService.cart.findUnique({
      where: { id: cartId },
      include: CART_INCLUDE,
    });
    if (!cart) throw new AppException(ERRORS.cart.notFound);
    return cart;
  }

  private async findActiveProduct(productId: string) {
    const product = await this.databaseService.product.findFirst({
      where: { id: productId, isActive: true },
      select: {
        id: true,
        stock: true,
        maxQuantityPerOrder: true,
        stockStatus: true,
      },
    });
    if (!product) throw new AppException(ERRORS.product.productNotFound);
    if (product.stock <= 0) throw new AppException(ERRORS.product.outOfStock);
    return product;
  }

  private async findOwnedItem(userId: string, itemId: string) {
    const item = await this.databaseService.cartItem.findFirst({
      where: { id: itemId, cart: { userId } },
      select: { id: true, cartId: true, productId: true, quantity: true },
    });
    if (!item) throw new AppException(ERRORS.cart.itemNotFound);
    return item;
  }

  /* ----------------------------Validation--------------------------------- */

  private validateQuantity(
    qty: number,
    stock: number,
    maxPerOrder: number | null,
  ) {
    if (qty > stock) throw new AppException(ERRORS.cart.exceedsStock);
    if (maxPerOrder !== null && qty > maxPerOrder) {
      throw new AppException(ERRORS.cart.exceedsMaxPerOrder);
    }
  }

  /* ----------------------------Discount calc------------------------------ */

  /**
   * Returns the active promotion for a cart item (if any).
   * The CART_INCLUDE already filters for enabled, non-expired promotions.
   */
  private getActivePromotion(item: CartItemWithProduct): {
    promotionId: string;
    promotionName: string;
    discountType: DiscountType;
    discountValue: number;
  } | null {
    const pp = item.product.promotions[0];
    if (!pp) return null;
    return {
      promotionId: pp.promotion.id,
      promotionName: pp.promotion.name,
      discountType: pp.promotion.discountType as DiscountType,
      discountValue: pp.promotion.discountValue,
    };
  }

  /**
   * Computes discount amount for ONE unit.
   */
  private computeDiscount(
    price: number,
    promo: { discountType: DiscountType; discountValue: number } | null,
  ): number {
    if (!promo) return 0;
    if (promo.discountType === DiscountType.PERCENTAGE) {
      return price * (promo.discountValue / 100);
    }
    return Math.min(promo.discountValue, price);
  }

  /* ----------------------------Formatting--------------------------------- */

  private formatItem(
    item: CartItemWithProduct,
    lang?: LanguageCode,
  ): CartItemDto {
    const originalPrice = item.product.price;
    const promo = this.getActivePromotion(item);
    const discountAmountPerUnit = this.computeDiscount(originalPrice, promo);
    const unitPriceAfterDiscount = Math.max(
      0,
      originalPrice - discountAmountPerUnit,
    );

    const subtotalOriginal = originalPrice * item.quantity;
    const subtotalAfterDiscount = unitPriceAfterDiscount * item.quantity;
    const subtotalDiscount = subtotalOriginal - subtotalAfterDiscount;

    let discount: CartItemDiscountDto | null = null;
    if (promo) {
      discount = {
        promotionId: promo.promotionId,
        promotionName: promo.promotionName,
        discountType: promo.discountType,
        discountValue: promo.discountValue,
        discountAmountPerUnit,
      };
    }

    return {
      id: item.id,
      productId: item.productId,
      quantity: item.quantity,
      product: {
        id: item.product.id,
        name:
          this.i18nService.buildDisplayName(item.product.displayNameKey, lang)
            ?.originalText ?? '',
        imageUrl: item.product.images[0]?.url ?? null,
        originalPrice,
        stock: item.product.stock,
        maxQuantityPerOrder: item.product.maxQuantityPerOrder,
      },
      discount,
      unitPriceAfterDiscount,
      subtotalOriginal,
      subtotalAfterDiscount,
      subtotalDiscount,
    };
  }

  private buildSummary(items: CartItemDto[]): CartSummaryDto {
    const totalOriginal = items.reduce((sum, i) => sum + i.subtotalOriginal, 0);
    const totalDiscount = items.reduce((sum, i) => sum + i.subtotalDiscount, 0);
    const totalAfterDiscount = totalOriginal - totalDiscount;

    return {
      totalOriginal: +totalOriginal.toFixed(2),
      totalDiscount: +totalDiscount.toFixed(2),
      totalAfterDiscount: +totalAfterDiscount.toFixed(2),
      itemCount: items.reduce((sum, i) => sum + i.quantity, 0),
    };
  }

  private formatCart(
    cart: CartWithItems,
    lang?: LanguageCode,
  ): AddToCartResponseDto {
    const items = cart.items.map((item) => this.formatItem(item, lang));
    return {
      id: cart.id,
      items,
      summary: this.buildSummary(items),
      updatedAt: cart.updatedAt,
    };
  }
}
