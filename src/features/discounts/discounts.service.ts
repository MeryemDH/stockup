/* ************************************************************************ */
/*                                Dependencies                              */
/* ************************************************************************ */
import { Injectable } from '@nestjs/common';
import { AppException } from 'src/common/exceptions/app.exception';
import { DiscountType, LanguageCode, DiscountStatus } from 'src/utils/enums';
import { DatabaseService } from 'src/database/database.service';
import { CreateDiscountBodyDto } from './dto/requests/create-discount.dto';
import {
  Discount_INCLUDE,
  DiscountWithProducts,
} from './constants/discount.selects';
import { I18nService } from 'src/common/modules/i18n/i18n.service';
import { CreateDiscountResponseDto } from './dto/responses/create-discount.dto';
import { ERRORS } from 'src/utils/constants';
import { DiscountQueryDto } from './dto/requests/get-discount.dto';
import {
  buildCursorPageInfo,
  buildPageInfo,
} from 'src/utils/helpers/build-page-info.helper';
import { GetDiscountsResponseDto } from './dto/responses/get-discount.dto';
import { GetMobileDiscountsResponseDto } from './dto/responses/get-discount-mobile.dto';
import { buildCursorResult } from 'src/utils/helpers/build-cursor-result.helper';
import { UpdateDiscountBodyDto } from './dto/requests/update-discount.dto';
import { DeleteDiscountsBodyDto } from './dto/requests/delete-discount.dto';
import { GetProductDetailsResponseDto } from '../product/dto/responses/get-product.dto';
import { applyDiscount } from 'src/utils/helpers/apply-discount.helper';
import { GetMobileQueryDto } from 'src/common/dto/requests/get-mobile-query.dto';

/* -------------------------------------------------------------------------- */
/*                            Discounts Service                               */
/* -------------------------------------------------------------------------- */
@Injectable()
export class DiscountsService {
  constructor(
    private readonly databaseService: DatabaseService,
    private readonly i18nService: I18nService,
  ) {}

  /** **************************************create************************************** */

  async create(
    dto: CreateDiscountBodyDto,
    userId: string,
  ): Promise<CreateDiscountResponseDto> {
    this.validateDiscount(dto.discountType, dto.discountValue);
    this.validateDates(dto.startDate, dto.endDate);
    await this.validateProductIds(
      dto.productIds,
      undefined,
      dto.discountType,
      dto.discountValue,
    );

    const existing = await this.databaseService.discount.findFirst({
      where: { name: dto.name },
    });
    if (existing) {
      throw new AppException(ERRORS.Discount.alreadyExists);
    }

    const Discount = await this.databaseService.discount.create({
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
      include: Discount_INCLUDE,
    });

    return this.formatDiscount(Discount);
  }

  /****************************************findAll***************************************/
  async findAll(query: DiscountQueryDto): Promise<GetDiscountsResponseDto> {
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

    const [Discounts, total] = await Promise.all([
      this.databaseService.discount.findMany({
        where,
        include: Discount_INCLUDE,
        orderBy: { createdAt: 'desc' },
        skip,
        take: limit,
      }),
      this.databaseService.discount.count({ where }),
    ]);

    return {
      pageInfo: buildPageInfo(page, limit, total),
      nodes: Discounts.map((promo) => this.formatDiscount(promo)),
    };
  }

  /****************************************findAllMobile***************************************/
  async findAllMobile(
    query: GetMobileQueryDto,
    lang: LanguageCode,
  ): Promise<GetMobileDiscountsResponseDto> {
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
    const Discount = await this.databaseService.discount.findMany({
      where,
      take: limit + 1,
      ...(cursor && { cursor: { id: cursor }, skip: 1 }),
      orderBy: [{ createdAt: 'desc' }, { id: 'desc' }],
      include: Discount_INCLUDE,
    });

    const { nodes, hasNextPage, nextCursor } = buildCursorResult(
      Discount,
      limit,
    );
    return {
      pageInfo: buildCursorPageInfo(nextCursor, hasNextPage),
      nodes: nodes.flatMap((Discount) =>
        this.formatMobileDiscount(Discount, lang),
      ),
    };
  }

  /****************************************findOne***************************************/
  async findOne(id: string) {
    const promo = await this.databaseService.discount.findUnique({
      where: { id },
      include: Discount_INCLUDE,
    });
    if (!promo) throw new AppException(ERRORS.Discount.notFound);
    return promo;
  }
  /****************************************Update***************************************/

  async update(
    id: string,
    dto: UpdateDiscountBodyDto,
    userId: string,
  ): Promise<CreateDiscountResponseDto> {
    const existing = await this.findOne(id);
    const effectiveDiscountType = dto.discountType ?? existing.discountType;
    const effectiveDiscountValue = dto.discountValue ?? existing.discountValue;

    if (dto.discountType && dto.discountValue !== undefined) {
      this.validateDiscount(effectiveDiscountType, effectiveDiscountValue);
    }
    if (dto.startDate || dto.endDate) {
      this.validateDates(
        dto.startDate ? new Date(dto.startDate) : existing.startDate,
        dto.endDate ? new Date(dto.endDate) : existing.endDate,
      );
    }
    if (dto.discountValue !== undefined || dto.discountType) {
      const currentProductIds = existing.products.map((p) => p.productId);
      await this.validateProductIds(
        currentProductIds,
        id,
        effectiveDiscountType,
        effectiveDiscountValue,
      );
    }

    if (dto.productIds !== undefined) {
      await this.validateProductIds(
        dto.productIds,
        id,
        effectiveDiscountType,
        effectiveDiscountValue,
      );
    }
    const Discount = await this.databaseService.$transaction(async (tx) => {
      // Replace produits si envoyés
      if (dto.productIds !== undefined) {
        await tx.discountProduct.deleteMany({ where: { DiscountId: id } });
        if (dto.productIds.length > 0) {
          await tx.discountProduct.createMany({
            data: dto.productIds.map((productId) => ({
              productId,
              DiscountId: id,
            })),
            skipDuplicates: true,
          });
        }
      }

      return tx.discount.update({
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
        },
        include: Discount_INCLUDE,
      });
    });

    return this.formatDiscount(Discount);
  }

  /****************************************delete***************************************/

  async delete(dto: DeleteDiscountsBodyDto): Promise<{ deletedCount: number }> {
    const { DiscountIds } = dto;

    if (!DiscountIds.length) {
      return { deletedCount: 0 };
    }

    const deletedCount = await this.databaseService.$transaction(async (tx) => {
      const Discounts = await tx.discount.findMany({
        where: { id: { in: DiscountIds } },
        select: { id: true },
      });

      if (Discounts.length !== DiscountIds.length) {
        throw new AppException(ERRORS.Discount.notFound);
      }

      await tx.discountProduct.deleteMany({
        where: { DiscountId: { in: DiscountIds } },
      });

      const { count } = await tx.discount.deleteMany({
        where: { id: { in: DiscountIds } },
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
      throw new AppException(ERRORS.Discount.invalidPercentage);
    }
    if (type === DiscountType.AMOUNT && value <= 0) {
      throw new AppException(ERRORS.Discount.invalidAmount);
    }
  }

  private validateDates(start: Date, end: Date) {
    const now = new Date();

    const startDate = new Date(start);
    const endDate = new Date(end);

    // START < END
    if (startDate >= endDate) {
      throw new AppException(ERRORS.Discount.invalidDates);
    }
    const startDay = new Date(
      startDate.getFullYear(),
      startDate.getMonth(),
      startDate.getDate(),
    );
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());

    // START > NOW
    if (startDay < today) {
      throw new AppException(ERRORS.Discount.invalidStartDate);
    }
  }
  private async validateProductIds(
    productIds?: string[],
    excludeDiscountId?: string,
    discountType?: DiscountType,
    discountValue?: number,
  ) {
    if (!productIds?.length) return;

    const products = await this.databaseService.product.findMany({
      where: { id: { in: productIds } },
      select: { id: true, stock: true, price: true },
    });

    if (products.length !== productIds.length) {
      throw new AppException(ERRORS.Discount.productsNotFound);
    }

    if (products.some((p) => p.stock <= 0)) {
      throw new AppException(ERRORS.Discount.productsOutOfStock);
    }
    if (discountType && discountValue !== undefined) {
      const invalid = products.some((p) => {
        if (discountType === DiscountType.AMOUNT) {
          return discountValue >= p.price;
        }
        // PERCENTAGE : applyDiscount donne finalPrice = price * (1 - value/100)
        // donc toujours > 0 tant que value < 100, mais value = 100 → finalPrice = 0
        // selon ta logique métier, tu peux bloquer à >= 100 ou laisser validateDiscount gérer
        return false;
      });
      if (invalid) {
        throw new AppException(ERRORS.Discount.discountExceedsPrice);
      }
    }

    const conflicting = await this.databaseService.discountProduct.findMany({
      where: {
        productId: { in: productIds },
        Discount: {
          isDisabled: false,
          endDate: { gte: new Date() },
          ...(excludeDiscountId && { id: { not: excludeDiscountId } }),
        },
      },
      select: { productId: true, Discount: { select: { name: true } } },
    });

    if (conflicting.length > 0) {
      const details = conflicting
        .map((c) => `produit ${c.productId} → promo "${c.Discount.name}"`)
        .join(', ');
      throw new AppException(
        ERRORS.Discount.productsConflict,
        `${ERRORS.Discount.productsConflict.message} : ${details}`,
      );
    }
  }
  /* ----------------------------Compute Status----------------------------- */
  private computeStatus(
    startDate: Date,
    endDate: Date,
    isDisabled: boolean,
  ): DiscountStatus {
    if (isDisabled) return DiscountStatus.DISABLED;

    const now = new Date();
    if (now < startDate) return DiscountStatus.SCHEDULED;
    if (now > endDate) return DiscountStatus.EXPIRED;
    return DiscountStatus.ACTIVE;
  }

  /* ----------------------------Build Status Filter------------------------- */
  private buildStatusFilter(status: DiscountStatus, now: Date) {
    switch (status) {
      case DiscountStatus.ACTIVE:
        return {
          isDisabled: false,
          startDate: { lte: now },
          endDate: { gte: now },
        };
      case DiscountStatus.SCHEDULED:
        return {
          isDisabled: false,
          startDate: { gt: now },
        };
      case DiscountStatus.EXPIRED:
        return {
          isDisabled: false,
          endDate: { lt: now },
        };
      case DiscountStatus.DISABLED:
        return { isDisabled: true };
      default:
        return {};
    }
  }

  /* ----------------------------Format--------------------------------------- */
  private formatDiscount(
    promo: DiscountWithProducts,
    lang?: LanguageCode,
  ): CreateDiscountResponseDto {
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
        const { finalPrice, discountAmount } = applyDiscount(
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
          maxQuantityPerOrder: p.product.maxQuantityPerOrder ?? null,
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

  formatMobileDiscount(
    promo: DiscountWithProducts,
    lang?: LanguageCode,
  ): GetProductDetailsResponseDto[] {
    return promo.products.map((p) => {
      const { finalPrice, discountAmount } = applyDiscount(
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
        maxQuantityPerOrder: p.product.maxQuantityPerOrder ?? null,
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
