/* ************************************************************************ */
/*                                Dependencies                              */
/* ************************************************************************ */
import { Injectable } from '@nestjs/common';
import { AppException } from 'src/common/exceptions/app.exception';
import { DiscountType, LanguageCode, PromotionStatus } from 'src/utils/enums';
import { DatabaseService } from 'src/database/database.service';
import { CreatePromotionBodyDto } from './dto/requests/create-promotion.dto';
import {
  PROMOTION_INCLUDE,
  PromotionWithProducts,
} from './constants/promotion.selects';
import { I18nService } from 'src/common/modules/i18n/i18n.service';
import { CreatePromotionResponseDto } from './dto/responses/create-promotion.dto';
import { ERRORS } from 'src/utils/constants';
import { PromotionQueryDto } from './dto/requests/get-promotions.dto';
import {
  buildCursorPageInfo,
  buildPageInfo,
} from 'src/utils/helpers/build-page-info.helper';
import { GetPromotionsResponseDto } from './dto/responses/get-promotions.dto';
import { GetMobileQueryDto } from 'src/common/dto/requests/get-mobile-querry.dto';
import { GetMobilePromotionsResponseDto } from './dto/responses/get-promotions-mobile.dto';
import { buildCursorResult } from 'src/utils/helpers/build-cursor-result.helper';
import { UpdatePromotionBodyDto } from './dto/requests/update-promotion.dto';
import { DeletePromotionsBodyDto } from './dto/requests/delete-promotion.dto';
import { GetProductDetailsResponseDto } from '../product/dto/responses/get-product.dto';

/* -------------------------------------------------------------------------- */
/*                            Promotion Service                               */
/* -------------------------------------------------------------------------- */
@Injectable()
export class PromotionService {
  constructor(
    private readonly databaseService: DatabaseService,
    private readonly i18nService: I18nService,
  ) {}

  /** **************************************create************************************** */

  async create(
    dto: CreatePromotionBodyDto,
    userId: string,
  ): Promise<CreatePromotionResponseDto> {
    this.validateDiscount(dto.discountType, dto.discountValue);
    this.validateDates(dto.startDate, dto.endDate);
    await this.validateProductIds(dto.productIds);

    const existing = await this.databaseService.promotion.findFirst({
      where: { name: dto.name },
    });
    if (existing) {
      throw new AppException(ERRORS.promotion.alreadyExists);
    }

    const promotion = await this.databaseService.promotion.create({
      data: {
        name: dto.name,
        discountType: dto.discountType,
        discountValue: dto.discountValue,
        startDate: new Date(dto.startDate),
        endDate: new Date(dto.endDate),
        isDisabled: false,
        createdById: userId,
        createdAt: new Date(),
        products: {
          create: (dto.productIds ?? []).map((productId) => ({ productId })),
        },
      },
      include: PROMOTION_INCLUDE,
    });

    return this.formatPromotion(promotion);
  }

  /****************************************findAll***************************************/
  async findAll(query: PromotionQueryDto): Promise<GetPromotionsResponseDto> {
    const { page, limit, status, discountType, search } = query;
    const skip = (page - 1) * limit;
    const now = new Date();

    const statusFilter = status ? this.buildStatusFilter(status, now) : {};

    const where = {
      ...statusFilter,
      ...(discountType && { discountType }),
      ...(search && {
        name: { contains: search, mode: 'insensitive' as const },
      }),
    };

    const [promotions, total] = await Promise.all([
      this.databaseService.promotion.findMany({
        where,
        include: PROMOTION_INCLUDE,
        orderBy: { createdAt: 'desc' },
        skip,
        take: limit,
      }),
      this.databaseService.promotion.count({ where }),
    ]);

    return {
      pageInfo: buildPageInfo(page, limit, total),
      nodes: promotions.map((promo) => this.formatPromotion(promo)),
    };
  }

  /****************************************findAllMobile***************************************/
  async findAllMobile(
    query: GetMobileQueryDto,
    lang: LanguageCode,
  ): Promise<GetMobilePromotionsResponseDto> {
    const { cursor, search, limit } = query;
    const where = {
      isDisabled: false,
      AND: [
        { startDate: { lte: new Date() } },
        { endDate: { gte: new Date() } },
      ],
      ...(search && {
        products: {
          some: {
            product: {
              displayNameKey: {
                translations: {
                  some: {
                    text: { contains: search, mode: 'insensitive' as const },
                    language: lang,
                  },
                },
              },
            },
          },
        },
      }),
    };
    const promotion = await this.databaseService.promotion.findMany({
      where,
      take: limit + 1,
      ...(cursor && { cursor: { id: cursor }, skip: 1 }),
      orderBy: [{ createdAt: 'desc' }, { id: 'desc' }],
      include: PROMOTION_INCLUDE,
    });

    const { nodes, hasNextPage, nextCursor } = buildCursorResult(
      promotion,
      limit,
    );
    return {
      pageInfo: buildCursorPageInfo(nextCursor, hasNextPage),
      nodes: nodes.flatMap((promotion) =>
        this.formatMobilePromotion(promotion, lang),
      ),
    };
  }

  /****************************************findOne***************************************/
  async findOne(id: string) {
    const promo = await this.databaseService.promotion.findUnique({
      where: { id },
      include: PROMOTION_INCLUDE,
    });
    if (!promo) throw new AppException(ERRORS.promotion.notFound);
    return promo;
  }
  /****************************************Update***************************************/

  async update(
    id: string,
    dto: UpdatePromotionBodyDto,
    userId: string,
  ): Promise<CreatePromotionResponseDto> {
    const existing = await this.findOne(id);

    if (dto.discountType && dto.discountValue !== undefined) {
      this.validateDiscount(
        dto.discountType ?? existing.discountType,
        dto.discountValue ?? existing.discountValue,
      );
    }
    if (dto.startDate || dto.endDate) {
      this.validateDates(
        dto.startDate ? new Date(dto.startDate) : existing.startDate,
        dto.endDate ? new Date(dto.endDate) : existing.endDate,
      );
    }
    if (dto.productId !== undefined) {
      await this.validateProductIds([dto.productId], id);
    }
    const promotion = await this.databaseService.$transaction(async (tx) => {
      if (dto.productId !== undefined) {
        await tx.promotionProduct.deleteMany({ where: { promotionId: id } });
      }

      return tx.promotion.update({
        where: { id },
        data: {
          ...(dto.name && { name: dto.name }),
          ...(dto.discountType && { discountType: dto.discountType }),
          ...(dto.discountValue !== undefined && {
            discountValue: dto.discountValue,
          }),
          ...(dto.startDate && { startDate: new Date(dto.startDate) }),
          ...(dto.endDate && { endDate: new Date(dto.endDate) }),
          ...(dto.isDisabled !== undefined && { isDisabled: dto.isDisabled }),
          updatedById: userId,
          updatedAt: new Date(),
          ...(dto.productId !== undefined && {
            products: {
              create: { productId: dto.productId },
            },
          }),
        },
        include: PROMOTION_INCLUDE,
      });
    });

    return this.formatPromotion(promotion);
  }

  /****************************************delete***************************************/

  async delete(
    dto: DeletePromotionsBodyDto,
  ): Promise<{ deletedCount: number }> {
    const { promotionIds } = dto;

    if (!promotionIds.length) {
      return { deletedCount: 0 };
    }

    const deletedCount = await this.databaseService.$transaction(async (tx) => {
      const promotions = await tx.promotion.findMany({
        where: { id: { in: promotionIds } },
        select: { id: true },
      });

      if (promotions.length !== promotionIds.length) {
        throw new AppException(ERRORS.promotion.notFound);
      }

      await tx.promotionProduct.deleteMany({
        where: { promotionId: { in: promotionIds } },
      });

      const { count } = await tx.promotion.deleteMany({
        where: { id: { in: promotionIds } },
      });

      return count;
    });

    return { deletedCount };
  }

  /* ======================================================================= */
  /*                              PRIVATE METHODS                            */
  /* ======================================================================= */

  /* ----------------------------Validation Methods----------------------------- */
  private validateDiscount(type: DiscountType, value: number) {
    if (type === DiscountType.PERCENTAGE && (value <= 0 || value > 100)) {
      throw new AppException(ERRORS.promotion.invalidPercentage);
    }
    if (type === DiscountType.AMOUNT && value <= 0) {
      throw new AppException(ERRORS.promotion.invalidAmount);
    }
  }

  private validateDates(start: Date, end: Date) {
    const now = new Date();

    const startDate = new Date(start);
    const endDate = new Date(end);

    // START < END
    if (startDate >= endDate) {
      throw new AppException(ERRORS.promotion.invalidDates);
    }
    const startDay = new Date(
      startDate.getFullYear(),
      startDate.getMonth(),
      startDate.getDate(),
    );
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());

    // START > NOW
    if (startDay < today) {
      throw new AppException(ERRORS.promotion.invalidStartDate);
    }
  }
  private async validateProductIds(
    productIds?: string[],
    excludePromotionId?: string,
  ) {
    if (!productIds?.length) return;

    const products = await this.databaseService.product.findMany({
      where: { id: { in: productIds } },
      select: { id: true, stock: true },
    });

    if (products.length !== productIds.length) {
      throw new AppException(ERRORS.promotion.productsNotFound);
    }

    if (products.some((p) => p.stock <= 0)) {
      throw new AppException(ERRORS.promotion.productsOutOfStock);
    }

    const conflicting = await this.databaseService.promotionProduct.findMany({
      where: {
        productId: { in: productIds },
        promotion: {
          isDisabled: false,
          endDate: { gte: new Date() },
          ...(excludePromotionId && { id: { not: excludePromotionId } }),
        },
      },
      select: { productId: true, promotion: { select: { name: true } } },
    });

    if (conflicting.length > 0) {
      const details = conflicting
        .map((c) => `produit ${c.productId} → promo "${c.promotion.name}"`)
        .join(', ');
      throw new AppException(
        ERRORS.promotion.productsConflict,
        `${ERRORS.promotion.productsConflict.message} : ${details}`,
      );
    }
  }
  /* ----------------------------Compute Status----------------------------- */
  private computeStatus(
    startDate: Date,
    endDate: Date,
    isDisabled: boolean,
  ): PromotionStatus {
    if (isDisabled) return PromotionStatus.DISABLED;

    const now = new Date();
    if (now < startDate) return PromotionStatus.SCHEDULED;
    if (now > endDate) return PromotionStatus.EXPIRED;
    return PromotionStatus.ACTIVE;
  }
  /* ----------------------------Apply Discount----------------------------- */
  private applyDiscount(
    price: number,
    promo: { discountType: DiscountType; discountValue: number } | null,
  ): { finalPrice: number; discountAmount: number } {
    if (!promo) return { finalPrice: price, discountAmount: 0 };

    const discountAmount =
      promo.discountType === DiscountType.PERCENTAGE
        ? price * (promo.discountValue / 100)
        : Math.min(promo.discountValue, price);

    return {
      discountAmount,
      finalPrice: Math.max(0, price - discountAmount),
    };
  }

  /* ----------------------------Build Status Filter------------------------- */
  private buildStatusFilter(status: PromotionStatus, now: Date) {
    switch (status) {
      case PromotionStatus.ACTIVE:
        return {
          isDisabled: false,
          startDate: { lte: now },
          endDate: { gte: now },
        };
      case PromotionStatus.SCHEDULED:
        return {
          isDisabled: false,
          startDate: { gt: now },
        };
      case PromotionStatus.EXPIRED:
        return {
          isDisabled: false,
          endDate: { lt: now },
        };
      case PromotionStatus.DISABLED:
        return { isDisabled: true };
      default:
        return {};
    }
  }

  /* ----------------------------Format--------------------------------------- */
  private formatPromotion(
    promo: PromotionWithProducts,
    lang?: LanguageCode,
  ): CreatePromotionResponseDto {
    const status = this.computeStatus(
      promo.startDate,
      promo.endDate,
      promo.isDisabled,
    );
    return {
      id: promo.id,
      name: promo.name,
      discountValue: promo.discountValue,
      startDate: promo.startDate,
      endDate: promo.endDate,
      status,
      productCount: promo.products.length,
      products: promo.products.map((p) => {
        const { finalPrice, discountAmount } = this.applyDiscount(
          p.product.price,
          promo,
        );
        return {
          id: p.product.id,
          productDisplayName: this.i18nService.buildDisplayName(
            p.product.displayNameKey,
            lang,
          )!,
          description:
            this.i18nService.buildDisplayName(p.product.descriptionKey, lang) ??
            undefined,
          price: p.product.price,
          stockStatus: p.product.stockStatus,
          stock: p.product.stock,
          maxQuantityPerOrder: p.product.maxQuantityPerOrder ?? 0,
          images: p.product.images.map(({ cloudinaryId, url, order }) => ({
            cloudinaryId,
            url,
            order,
          })),
          discount: {
            originalPrice: p.product.price,
            discountType: promo.discountType ?? null,
            discountValue: promo.discountValue ?? null,
            discountAmount,
            finalPrice,
          },
        };
      }),
      createdAt: promo.createdAt,
      updatedAt: promo.updatedAt,
    };
  }

  formatMobilePromotion(
    promo: PromotionWithProducts,
    lang?: LanguageCode,
  ): GetProductDetailsResponseDto[] {
    return promo.products.map((p) => {
      const { finalPrice, discountAmount } = this.applyDiscount(
        p.product.price,
        promo,
      );
      return {
        id: p.product.id,
        productDisplayName: this.i18nService.buildDisplayName(
          p.product.displayNameKey,
          lang,
        )!,
        price: p.product.price,
        stockStatus: p.product.stockStatus,
        stock: p.product.stock,
        maxQuantityPerOrder: p.product.maxQuantityPerOrder ?? 0,
        images: p.product.images.map(({ cloudinaryId, url, order }) => ({
          cloudinaryId,
          url,
          order,
        })),
        discount: {
          originalPrice: p.product.price,
          discountType: promo.discountType ?? null,
          discountValue: promo.discountValue ?? null,
          discountAmount,
          finalPrice,
        },
      };
    });
  }
}
