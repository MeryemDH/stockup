import { Injectable } from '@nestjs/common';
import { AppException } from 'src/common/exceptions/app.exception';
import { DiscountType, LanguageCode } from 'src/utils/enums';
import { applyDiscount } from 'src/utils/helpers/apply-discount.helper';
import { DatabaseService } from 'src/database/database.service';
import { I18nService } from 'src/common/modules/i18n/i18n.service';
import { ERRORS } from 'src/utils/constants';
import {
  CART_INCLUDE,
  CART_ITEM_INCLUDE,
  CartItemWithProduct,
  CartWithItems,
} from './constants/cart.selects';
import { AddToCartDto } from './dto/requests/add-to-cart.dto';
import { AddToCartResponseDto } from './dto/responses/add-to-cart.dto';
import {
  CartItemDiscountDto,
  CartItemDto,
} from './dto/responses/get-cart-item.dto';
import { UpdateCartItemDto } from './dto/requests/update-cart-item.dto';
import { GetCartQueryDto } from './dto/requests/get-cart.dto';
import { buildCursorResult } from 'src/utils/helpers/build-cursor-result.helper';
import {
  CartSummaryDto,
  GetMobileCartResponseDto,
} from './dto/responses/get-cart.dto';
import { buildCursorPageInfo } from 'src/utils/helpers/build-page-info.helper';
import { deleteCartItemsBodyDto } from './dto/requests/delete-cart-items.dto';
import { DeleteResponseDto } from 'src/common/dto/responses/delete.dto';
import { SettingsService } from 'src/features/settings/settings.service';

/* -------------------------------------------------------------------------- */
/*                               Cart Service                                 */
/* -------------------------------------------------------------------------- */
@Injectable()
export class CartService {
  constructor(
    private readonly databaseService: DatabaseService,
    private readonly i18nService: I18nService,
    private readonly settingsService: SettingsService,
  ) {}

  /*************************************create-cart***********************************/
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

    const [{ minOrderAmount }, updated] = await Promise.all([
      this.settingsService.getSettings(),
      this.reloadCart(cart.id),
    ]);
    return this.formatCart(updated, lang, minOrderAmount);
  }

  /* *************************************update-cart***********************************/
  async updateItem(
    userId: string,
    itemId: string,
    dto: UpdateCartItemDto,
    lang?: LanguageCode,
  ): Promise<AddToCartResponseDto> {
    const item = await this.findOwnedItem(userId, itemId);
    const newQty = item.quantity + dto.delta;

    if (newQty < 1) throw new AppException(ERRORS.cart.quantityBelowMin);

    const product = await this.findActiveProduct(item.productId);
    this.validateQuantity(newQty, product.stock, product.maxQuantityPerOrder);

    await this.databaseService.cartItem.update({
      where: { id: itemId },
      data: { quantity: newQty, updatedAt: new Date() },
    });

    const [{ minOrderAmount }, cart] = await Promise.all([
      this.settingsService.getSettings(),
      this.reloadCart(item.cartId),
    ]);

    return this.formatCart(cart, lang, minOrderAmount);
  }
  /*********************************findAllMobile*********************************** */
  async getCart(
    userId: string,
    query: GetCartQueryDto,
    lang?: LanguageCode,
  ): Promise<GetMobileCartResponseDto> {
    const { limit, cursor } = query;

    const [cart, { minOrderAmount }] = await Promise.all([
      this.findOrCreateCart(userId),
      this.settingsService.getSettings(),
    ]);

    const rawItems = await this.databaseService.cartItem.findMany({
      where: { cartId: cart.id },
      take: limit + 1,
      ...(cursor && { cursor: { id: cursor }, skip: 1 }),
      orderBy: [{ createdAt: 'asc' }, { id: 'asc' }],
      include: CART_ITEM_INCLUDE,
    });

    const {
      nodes: pagedNodes,
      hasNextPage,
      nextCursor,
    } = buildCursorResult(rawItems, limit);
    const nodes = pagedNodes.map((item) => this.formatItem(item, lang));

    return {
      pageInfo: buildCursorPageInfo(nextCursor, hasNextPage),
      nodes,
      summary: this.buildSummary(nodes, minOrderAmount),
    };
  }

  /* *************************************delete-cart-items***********************************/
  async delete(
    userId: string,
    dto: deleteCartItemsBodyDto,
  ): Promise<DeleteResponseDto> {
    const cart = await this.findOrCreateCart(userId);

    // Verify all item IDs belong to this cart
    const owned = cart.items.filter((i) => dto.cartItemIds.includes(i.id));
    if (owned.length !== dto.cartItemIds.length) {
      throw new AppException(ERRORS.cart.itemNotFound);
    }

    const { count } = await this.databaseService.cartItem.deleteMany({
      where: { id: { in: dto.cartItemIds }, cartId: cart.id },
    });

    return { deletedCount: count };
  }

  /* ======================================================================= */
  /*                             PRIVATE METHODS                              */
  /* ======================================================================= */

  /* ----------------------------Fetch helpers------------------------------ */

  // Finds the user's cart or creates one if it doesn't exist. Always includes items.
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

  // Reloads the cart with items from the database. Useful after mutations to get updated data and relations.
  private async reloadCart(cartId: string): Promise<CartWithItems> {
    const cart = await this.databaseService.cart.findUnique({
      where: { id: cartId },
      include: CART_INCLUDE,
    });
    if (!cart) throw new AppException(ERRORS.cart.notFound);
    return cart;
  }

  // Helper to fetch product and ensure it's active and has stock. Throws if not valid for purchase.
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

  // Helper to ensure a cart item belongs to the user's cart. Throws if not found or not owned.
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
   * Returns the active Discount for a cart item (if any).
   * The CART_INCLUDE already filters for enabled, non-expired Discounts.
   */
  private getActiveDiscount(item: CartItemWithProduct): {
    discountId: string;
    DiscountName: string;
    discountType: DiscountType;
    discountValue: number;
  } | null {
    const pp = item.product.Discounts[0];
    if (!pp) return null;
    return {
      discountId: pp.discount.id,
      DiscountName: pp.discount.name,
      discountType: pp.discount.discountType as DiscountType,
      discountValue: pp.discount.discountValue,
    };
  }

  /* ----------------------------Formatting--------------------------------- */

  private formatItem(
    item: CartItemWithProduct,
    lang?: LanguageCode,
  ): CartItemDto {
    const originalPrice = item.product.price;
    const promo = this.getActiveDiscount(item);
    const {
      discountAmount: discountAmountPerUnit,
      finalPrice: unitPriceAfterDiscount,
    } = applyDiscount(originalPrice, promo);

    const subtotalOriginal = originalPrice * item.quantity;
    const subtotalAfterDiscount = unitPriceAfterDiscount * item.quantity;
    const subtotalDiscount = subtotalOriginal - subtotalAfterDiscount;

    let discount: CartItemDiscountDto | null = null;
    if (promo) {
      discount = {
        discountId: promo.discountId,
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

        displayProductName: this.i18nService.buildDisplayName(
          item.product.displayNameKey,
          lang,
        )!,

        images: item.product.images ?? [],
        originalPrice,
        stock: item.product.stock,
        saleUnit: item.product.saleUnit,
        maxQuantityPerOrder: item.product.maxQuantityPerOrder ?? null,
      },
      discount,
      unitPriceAfterDiscount,
      subtotalOriginal,
      subtotalAfterDiscount,
      subtotalDiscount,
    };
  }

  /* ----------------------------Summary--------------------------------- */
  private buildSummary(
    items: CartItemDto[],
    minOrderAmount: number | null = null,
  ): CartSummaryDto {
    const totalOriginal = items.reduce((sum, i) => sum + i.subtotalOriginal, 0);
    const totalDiscount = items.reduce((sum, i) => sum + i.subtotalDiscount, 0);
    const totalAfterDiscount = totalOriginal - totalDiscount;

    return {
      totalOriginal: +totalOriginal.toFixed(2),
      totalDiscount: +totalDiscount.toFixed(2),
      totalAfterDiscount: +totalAfterDiscount.toFixed(2),
      itemCount: items.reduce((sum, i) => sum + i.quantity, 0),
      minOrderAmount,
    };
  }

  private formatCart(
    cart: CartWithItems,
    lang?: LanguageCode,
    minOrderAmount: number | null = null,
  ): AddToCartResponseDto {
    const items = cart.items.map((item) => this.formatItem(item, lang));
    return {
      id: cart.id,
      items,
      summary: this.buildSummary(items, minOrderAmount),
      updatedAt: cart.updatedAt,
    };
  }
}
