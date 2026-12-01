/* ************************************************************************ */
/*                                Dependencies                              */
/* ************************************************************************ */
import { Injectable, Logger } from '@nestjs/common';
import { Cron, CronExpression } from '@nestjs/schedule';
import { EventEmitter2 } from '@nestjs/event-emitter';
import { NOTIFICATION_EVENTS } from '../notifications/constants/notification-events.constant';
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
import { DiscountsStatsResponseDto } from './dto/responses/get-discounts-stats.dto';

/* -------------------------------------------------------------------------- */
/*                            Discounts Service                               */
/* -------------------------------------------------------------------------- */
@Injectable()
export class DiscountsService {
  private readonly logger = new Logger(DiscountsService.name);

  constructor(
    private readonly databaseService: DatabaseService,
    private readonly i18nService: I18nService,
    private readonly eventEmitter: EventEmitter2,
  ) {}

  /** **************************************create************************************** */

  async create(
    dto: CreateDiscountBodyDto,
    userId: string,
  ): Promise<CreateDiscountResponseDto> {
    this.validateDiscount(dto.discountType, dto.discountValue);
    this.validateDates(
      this.toStartOfDay(dto.startDate),
      this.toEndOfDay(dto.endDate),
    );
    await this.validateProductIds(
      dto.productIds,
      undefined,
      dto.discountType,
      dto.discountValue,
      new Date(dto.startDate),
    );

    const existing = await this.databaseService.discount.findFirst({
      where: { name: dto.name },
    });
    if (existing) {
      throw new AppException(ERRORS.Discount.alreadyExists);
    }

    const discount = await this.databaseService.discount.create({
      data: {
        name: dto.name,
        discountType: dto.discountType,
        discountValue: dto.discountValue,
        startDate: this.toStartOfDay(dto.startDate),
        endDate: this.toEndOfDay(dto.endDate),
        createdById: userId,
        createdAt: new Date(),
        products: {
          create: (dto.productIds ?? []).map((productId) => ({ productId })),
        },
      },
      include: Discount_INCLUDE,
    });

    return this.formatDiscount(discount);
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
      AND: [
        { startDate: { lte: new Date() } },
        { endDate: { gte: this.startOfToday() } },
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
        dto.startDate ? this.toStartOfDay(dto.startDate) : existing.startDate,
        dto.endDate ? this.toEndOfDay(dto.endDate) : existing.endDate,
        !!dto.startDate,
      );
    }
    if (dto.discountValue !== undefined || dto.discountType) {
      const currentProductIds = existing.products.map((p) => p.productId);
      await this.validateProductIds(
        currentProductIds,
        id,
        effectiveDiscountType,
        effectiveDiscountValue,
        dto.startDate ? new Date(dto.startDate) : existing.startDate,
      );
    }

    if (dto.productIds !== undefined) {
      await this.validateProductIds(
        dto.productIds,
        id,
        effectiveDiscountType,
        effectiveDiscountValue,
        dto.startDate ? new Date(dto.startDate) : existing.startDate,
      );
    }
    const Discount = await this.databaseService.$transaction(async (tx) => {
      if (dto.productIds !== undefined) {
        await tx.discountProduct.deleteMany({ where: { discountId: id } });
        if (dto.productIds.length > 0) {
          await tx.discountProduct.createMany({
            data: dto.productIds.map((productId) => ({
              productId,
              discountId: id,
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
          ...(dto.startDate && { startDate: this.toStartOfDay(dto.startDate) }),
          ...(dto.endDate && { endDate: this.toEndOfDay(dto.endDate) }),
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
    const { discountIds } = dto;

    if (!discountIds.length) {
      return { deletedCount: 0 };
    }

    const deletedCount = await this.databaseService.$transaction(async (tx) => {
      const Discounts = await tx.discount.findMany({
        where: { id: { in: discountIds } },
        select: { id: true },
      });

      if (Discounts.length !== discountIds.length) {
        throw new AppException(ERRORS.Discount.notFound);
      }

      await tx.discountProduct.deleteMany({
        where: { discountId: { in: discountIds } },
      });

      const { count } = await tx.discount.deleteMany({
        where: { id: { in: discountIds } },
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

  private validateDates(start: Date, end: Date, checkStartFuture = true) {
    const startDate = new Date(start);
    const endDate = new Date(end);

    if (startDate > endDate) {
      throw new AppException(ERRORS.Discount.invalidDates);
    }

    if (checkStartFuture) {
      const startDay = new Date(
        startDate.getFullYear(),
        startDate.getMonth(),
        startDate.getDate(),
      );
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      if (startDay < today) {
        throw new AppException(ERRORS.Discount.invalidStartDate);
      }
    }
  }
  private async validateProductIds(
    productIds?: string[],
    excludeDiscountId?: string,
    discountType?: DiscountType,
    discountValue?: number,
    newStartDate?: Date,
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
        return false;
      });
      if (invalid) {
        throw new AppException(ERRORS.Discount.discountExceedsPrice);
      }
    }

    // Find products already linked to an active or scheduled discount
    const conflicting = await this.databaseService.discountProduct.findMany({
      where: {
        productId: { in: productIds },
        discount: {
          endDate: { gte: this.startOfToday() },
          ...(excludeDiscountId && { id: { not: excludeDiscountId } }),
        },
      },
      select: {
        productId: true,
        discount: {
          select: { name: true, endDate: true },
        },
      },
    });

    // Allow only if newStartDate is strictly after existingEndDate
    const isValidDate =
      newStartDate instanceof Date && !isNaN(newStartDate.getTime());

    const realConflicts = conflicting.filter((c) => {
      if (!isValidDate) return true;
      return newStartDate! <= c.discount.endDate;
    });

    if (realConflicts.length > 0) {
      const details = realConflicts
        .map(
          (c) =>
            `product ${c.productId} -> discount "${c.discount.name}" (ends ${c.discount.endDate.toISOString().split('T')[0]})`,
        )
        .join(', ');
      throw new AppException(
        ERRORS.Discount.productsConflictDetails,
        `${ERRORS.Discount.productsConflictDetails.message} : ${details}`,
      );
    }
  }
  /* ----------------------------Start of today (00:00:00)------------------- */
  private startOfToday(): Date {
    const d = new Date();
    d.setHours(0, 0, 0, 0);
    return d;
  }

  /* ----------------------------Compute Status----------------------------- */
  private computeStatus(startDate: Date, endDate: Date): DiscountStatus {
    const today = this.startOfToday();
    const startDay = new Date(startDate);
    startDay.setHours(0, 0, 0, 0);
    const endDay = new Date(endDate);
    endDay.setHours(0, 0, 0, 0);

    if (today < startDay) return DiscountStatus.SCHEDULED;
    if (today > endDay) return DiscountStatus.EXPIRED;
    return DiscountStatus.ACTIVE;
  }

  /* ----------------------------Build Status Filter------------------------- */
  private buildStatusFilter(status: DiscountStatus, now: Date) {
    const today = this.startOfToday();
    switch (status) {
      case DiscountStatus.ACTIVE:
        return { startDate: { lte: now }, endDate: { gte: today } };
      case DiscountStatus.SCHEDULED:
        return { startDate: { gt: now } };
      case DiscountStatus.EXPIRED:
        return { endDate: { lt: today } };
      default:
        return {};
    }
  }

  /* ─── Cron: notify customers when a discount becomes active ─────────────── */
  @Cron(CronExpression.EVERY_MINUTE)
  async dispatchPromotionNotifications(): Promise<void> {
    try {
      const now = new Date();
      const due = await this.databaseService.discount.findMany({
        where: {
          notificationSent: false,
          startDate: { lte: now },
          endDate: { gte: now },
        },
        select: {
          id: true,
          name: true,
          discountValue: true,
          discountType: true,
        },
      });

      for (const discount of due) {
        this.eventEmitter.emit(NOTIFICATION_EVENTS.PROMOTION, {
          discountId: discount.id,
          discountName: discount.name,
          discountValue: discount.discountValue,
          discountType: discount.discountType,
        });

        await this.databaseService.discount.update({
          where: { id: discount.id },
          data: { notificationSent: true },
        });

        this.logger.log(
          `Promotion notification dispatched for discount "${discount.name}"`,
        );
      }
    } catch (err) {
      this.logger.warn(
        'dispatchPromotionNotifications skipped — error',
        err instanceof Error ? err.message : err,
      );
    }
  }

  /* ─── Date helpers ──────────────────────────────────────────────────────── */

  private toStartOfDay(dateStr: string | Date): Date {
    const iso = typeof dateStr === 'string' ? dateStr : dateStr.toISOString();
    const [year, month, day] = iso.slice(0, 10).split('-').map(Number);
    return new Date(Date.UTC(year, month - 1, day, 0, 0, 0, 0));
  }

  private toEndOfDay(dateStr: string | Date): Date {
    const iso = typeof dateStr === 'string' ? dateStr : dateStr.toISOString();
    const [year, month, day] = iso.slice(0, 10).split('-').map(Number);
    return new Date(Date.UTC(year, month - 1, day, 23, 59, 59, 999));
  }

  /* ----------------------------Format--------------------------------------- */
  private formatDiscount(
    promo: DiscountWithProducts,
    lang?: LanguageCode,
  ): CreateDiscountResponseDto {
    const status = this.computeStatus(promo.startDate, promo.endDate);
    return {
      id: promo.id,
      name: promo.name,
      discountValue: promo.discountValue,
      discountType: promo.discountType,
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
          saleUnit: p.product.saleUnit,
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
      categories: this.extractUniqueCategories(promo),
      createdAt: promo.createdAt,
      updatedAt: promo.updatedAt,
    };
  }

  private extractUniqueCategories(promo: DiscountWithProducts) {
    type CategorySelect = {
      id: string;
      displayNameKey: {
        id: string;
        translations: { id: string; text: string; language: LanguageCode }[];
      };
    };
    const seen = new Set<string>();
    return promo.products
      .flatMap((p) => p.product.categories as CategorySelect[])
      .filter((cat) => {
        if (seen.has(cat.id)) return false;
        seen.add(cat.id);
        return true;
      })
      .map((cat) => ({
        id: cat.id,
        categoryDisplayName: this.i18nService.buildDisplayName(
          cat.displayNameKey,
        )!,
      }));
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
        saleUnit: p.product.saleUnit,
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

  /* ======================== getStats ======================== */
  async getStats(): Promise<DiscountsStatsResponseDto> {
    const now = new Date();
    const [total, active, scheduled, expired] =
      await this.databaseService.$transaction([
        this.databaseService.discount.count(),
        this.databaseService.discount.count({
          where: { startDate: { lte: now }, endDate: { gte: now } },
        }),
        this.databaseService.discount.count({
          where: { startDate: { gt: now } },
        }),
        this.databaseService.discount.count({
          where: { endDate: { lt: now } },
        }),
      ]);
    return { total, active, scheduled, expired };
  }
}
