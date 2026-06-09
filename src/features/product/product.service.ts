/* ************************************************************************ */
/*                                Dependencies                              */
/* ************************************************************************ */

import { Injectable } from '@nestjs/common';
import { EventEmitter2 } from '@nestjs/event-emitter';
import { OrderStatus, Prisma } from '@prisma/client';
import { DatabaseService } from 'src/database/database.service';
import { NOTIFICATION_EVENTS } from 'src/features/notifications/constants/notification-events.constant';
import { CreateProductBodyDto } from './dto/requests/create-product.dto';
import { UpdateProductBodyDto } from './dto/requests/update-product.dto';
import { DeleteProductsBodyDto } from './dto/requests/delete-products.dto';
import { CreateProductResponseDto } from './dto/responses/create-product.dto';
import { AppException } from 'src/common/exceptions/app.exception';
import { ERRORS } from 'src/utils/constants';
import { GetProductDetailsResponseDto } from './dto/responses/get-product.dto';
import { GetProductsQueryDto } from './dto/requests/get-products.dto';
import { GetProductsResponseDto } from './dto/responses/get-products.dto';
import {
  buildCursorPageInfo,
  buildPageInfo,
} from 'src/utils/helpers/build-page-info.helper';
import { I18nService } from 'src/common/modules/i18n/i18n.service';
import {
  PRODUCT_DETAILS_SELECT,
  ProductDetailsPayload,
} from './constants/product.selects';
import { GetMobileProductsResponseDto } from './dto/responses/get-products-mobile.dto';
import { GetProductsByCategoriesResponseDto } from './dto/responses/get-products-by-categories.dto';
import { GetMobileQueryWithCategoryDto } from 'src/common/dto/requests/get-mobile-query.dto';
import { GetProductsByCategoriesQueryDto } from './dto/requests/get-products-by-categories.dto';
import { buildCursorResult } from 'src/utils/helpers/build-cursor-result.helper';
import { UpdateProductsResponseDto } from './dto/responses/update-product.dto';
import { applyDiscount } from 'src/utils/helpers/apply-discount.helper';
import { LanguageCode } from 'src/utils/enums';
import { DeleteProductsResponseDto } from './dto/responses/delete-products.dto';
import { ProductFullDto } from './dto/responses/product-full.dto';
import { ProductsStatsResponseDto } from './dto/responses/get-products-stats.dto';

/* -------------------------------------------------------------------------- */
/*                              Product Service                               */
/* -------------------------------------------------------------------------- */

@Injectable()
export class ProductService {
  constructor(
    private readonly databaseService: DatabaseService,
    private readonly i18nService: I18nService,
    private readonly eventEmitter: EventEmitter2,
  ) {}

  /*************************************findAllDashboard***********************************/
  async findAll(query: GetProductsQueryDto): Promise<GetProductsResponseDto> {
    const { page, limit, stockStatus, category, isActive, search } = query;
    const skip = (page - 1) * limit;

    const where: Prisma.ProductWhereInput = {
      deletedAt: null,
      ...(stockStatus !== undefined && { stockStatus }),
      ...(isActive !== undefined && { isActive }),
      ...(category && {
        categories: {
          some: {
            displayNameKey: {
              translations: {
                some: { text: { contains: category, mode: 'insensitive' } },
              },
            },
          },
        },
      }),

      ...(search && {
        OR: [
          {
            displayNameKey: {
              translations: {
                some: { text: { contains: search, mode: 'insensitive' } },
              },
            },
          },
          {
            categories: {
              some: {
                displayNameKey: {
                  translations: {
                    some: { text: { contains: search, mode: 'insensitive' } },
                  },
                },
              },
            },
          },
        ],
      }),
    };

    const [products, totalCount] = await Promise.all([
      this.databaseService.product.findMany({
        where,
        skip,
        take: limit,
        orderBy: { createdAt: 'desc' },
        select: PRODUCT_DETAILS_SELECT,
      }),
      this.databaseService.product.count({ where }),
    ]);

    return {
      pageInfo: buildPageInfo(page, limit, totalCount),
      nodes: products.map((product) => this.format(product)),
    };
  }

  /*********************************findAllMobile*********************************** */
  async findAllMobile(
    query: GetMobileQueryWithCategoryDto,
    lang: LanguageCode,
  ): Promise<GetMobileProductsResponseDto> {
    const { cursor, search, limit, category } = query;

    const where: Prisma.ProductWhereInput = {
      isActive: true,
      ...(category && {
        categories: {
          some: {
            displayNameKey: {
              translations: {
                some: {
                  text: {
                    contains: category,
                    mode: Prisma.QueryMode.insensitive,
                  },
                  language: lang,
                },
              },
            },
          },
        },
      }),
      ...(search && {
        OR: [
          {
            displayNameKey: {
              translations: {
                some: {
                  text: {
                    contains: search,
                    mode: Prisma.QueryMode.insensitive,
                  },
                  language: lang,
                },
              },
            },
          },
          {
            categories: {
              some: {
                displayNameKey: {
                  translations: {
                    some: {
                      text: {
                        contains: search,
                        mode: Prisma.QueryMode.insensitive,
                      },
                      language: lang,
                    },
                  },
                },
              },
            },
          },
        ],
      }),
    };

    const products = await this.databaseService.product.findMany({
      where,
      take: limit + 1,
      ...(cursor && { cursor: { id: cursor }, skip: 1 }),
      orderBy: [{ createdAt: 'desc' }, { id: 'desc' }],
      select: PRODUCT_DETAILS_SELECT,
    });

    const { nodes, hasNextPage, nextCursor } = buildCursorResult(
      products,
      limit,
    );
    return {
      pageInfo: buildCursorPageInfo(nextCursor, hasNextPage),
      nodes: nodes.map((product) => this.formatMobile(product, lang)),
    };
  }

  /*****************************findAllByCategories********************************* */
  async findAllByCategories(
    query: GetProductsByCategoriesQueryDto,
  ): Promise<GetProductsByCategoriesResponseDto> {
    const { cursor, search, limit, categoryIds } = query;

    const hasCategories = categoryIds && categoryIds.length > 0;

    const productWhere: Prisma.ProductWhereInput = {
      isActive: true,
      ...(hasCategories && {
        categories: { some: { id: { in: categoryIds } } },
      }),
      ...(search && {
        OR: [
          {
            displayNameKey: {
              translations: {
                some: {
                  text: {
                    contains: search,
                    mode: Prisma.QueryMode.insensitive,
                  },
                },
              },
            },
          },
          {
            categories: {
              some: {
                displayNameKey: {
                  translations: {
                    some: {
                      text: {
                        contains: search,
                        mode: Prisma.QueryMode.insensitive,
                      },
                    },
                  },
                },
              },
            },
          },
        ],
      }),
    };

    const products = await this.databaseService.product.findMany({
      where: productWhere,
      take: limit + 1,
      ...(cursor && { cursor: { id: cursor }, skip: 1 }),
      orderBy: [{ createdAt: 'desc' }, { id: 'desc' }],
      select: PRODUCT_DETAILS_SELECT,
    });

    const { nodes, hasNextPage, nextCursor } = buildCursorResult(
      products,
      limit,
    );

    return {
      pageInfo: buildCursorPageInfo(nextCursor, hasNextPage),
      nodes: nodes.map((product) => this.formatMobile(product)),
    };
  }

  /********************************findPopularProducts************************************* */
  async findPopularProducts(
    query: GetMobileQueryWithCategoryDto,
    lang: LanguageCode,
  ): Promise<GetMobileProductsResponseDto> {
    const { cursor, limit } = query;

    const where: Prisma.ProductWhereInput = {
      isActive: true,
      categories: {
        some: {
          isPopular: true,
        },
      },
    };
    const products = await this.databaseService.product.findMany({
      where,
      take: limit + 1,
      ...(cursor && { cursor: { id: cursor }, skip: 1 }),
      orderBy: [{ createdAt: 'desc' }, { id: 'desc' }],
      select: PRODUCT_DETAILS_SELECT,
    });

    const { nodes, hasNextPage, nextCursor } = buildCursorResult(
      products,
      limit,
    );
    return {
      pageInfo: buildCursorPageInfo(nextCursor, hasNextPage),
      nodes: nodes.map((product) => this.formatMobile(product, lang)),
    };
  }

  /********************************findNewProducts************************************* */
  async findNewProducts(
    query: GetMobileQueryWithCategoryDto,
    lang: LanguageCode,
  ): Promise<GetMobileProductsResponseDto> {
    const { cursor, limit } = query;

    const where: Prisma.ProductWhereInput = {
      isActive: true,
      categories: {
        some: {
          isNew: true,
        },
      },
    };

    const products = await this.databaseService.product.findMany({
      where,
      take: limit + 1,
      ...(cursor && { cursor: { id: cursor }, skip: 1 }),
      orderBy: [{ createdAt: 'desc' }, { id: 'desc' }],
      select: PRODUCT_DETAILS_SELECT,
    });

    const { nodes, hasNextPage, nextCursor } = buildCursorResult(
      products,
      limit,
    );
    return {
      pageInfo: buildCursorPageInfo(nextCursor, hasNextPage),
      nodes: nodes.map((product) => this.formatMobile(product, lang)),
    };
  }

  /*************************************findOne***********************************/

  /**
   * Retrieves a single product by its ID.
   *
   * @param productId - Product ID to find.
   * @returns         The product with its categories and audit info.
   * @throws AppException if product not found or soft-deleted.
   */
  async findOne(
    productId: string,
    lang: LanguageCode,
  ): Promise<GetProductDetailsResponseDto> {
    const product = await this.databaseService.product.findFirst({
      where: { id: productId, deletedAt: null },
      select: PRODUCT_DETAILS_SELECT,
    });

    if (!product) {
      throw new AppException(ERRORS.product.productNotFound);
    }

    return this.formatMobile(product, lang);
  }

  /*************************************create***********************************/

  /**
   * Creates a new product and connects it to the given categories.
   *
   * @param createProductBodyDto - Product creation payload.
   * @param userId               - ID of the authenticated user (audit trail).
   * @returns                    The newly created product with its categories.
   * @throws AppException if product name already exists.
   * @throws AppException if one or more category IDs do not exist.
   */
  async create(
    createProductBodyDto: CreateProductBodyDto,
    userId: string,
  ): Promise<CreateProductResponseDto> {
    const { categoryIds, images, ...productData } = createProductBodyDto;

    // ── Step 1 : Validate categories ─────────────────────────────────
    await this.validateCategories(categoryIds);

    const displayNameId = await this.i18nService.createTranslationKey(
      this.i18nService.extractFromFlat(createProductBodyDto, 'displayName'),
    );

    const hasDescription =
      createProductBodyDto.descriptionInFr ||
      createProductBodyDto.descriptionInAr;

    const descriptionId = hasDescription
      ? await this.i18nService.createTranslationKey(
          this.i18nService.extractFromFlat(createProductBodyDto, 'description'),
        )
      : undefined;

    // ── Step 5 : Persist product ─────────────────────────────────────
    const product = await this.databaseService.product.create({
      data: {
        displayNameId,
        descriptionId,
        price: productData.price,
        stock: productData.stock,
        stockStatus: productData.stockStatus,
        saleUnit: productData.saleUnit ?? 'PIECE',
        lowStockThreshold: productData.lowStockThreshold,
        maxQuantityPerOrder: productData.maxQuantityPerOrder ?? null,
        isActive: productData.isActive ?? true,
        createdById: userId,
        categories: {
          connect: categoryIds.map((id) => ({ id })),
        },
        images: {
          create: images.map(({ cloudinaryId, url, order }) => ({
            cloudinaryId,
            url,
            order,
          })),
        },
      },
      select: PRODUCT_DETAILS_SELECT,
    });

    if (product.isActive) {
      this.eventEmitter.emit(NOTIFICATION_EVENTS.NEW_PRODUCTS, {
        productId: product.id,
      });
    }

    return {
      id: product.id,
      displayNameId: product.displayNameId,
      descriptionId: product.descriptionId ?? undefined,
      price: product.price,
      stock: product.stock,
      stockStatus: product.stockStatus,
      saleUnit: product.saleUnit,
      maxQuantityPerOrder: product.maxQuantityPerOrder ?? null,
      lowStockThreshold: product.lowStockThreshold ?? null,
      isActive: product.isActive,
      createdAt: product.createdAt,
      updatedAt: product.updatedAt,
      categories: product.categories.map((c) => ({
        id: c.id,
        categoryDisplayName: this.i18nService.buildDisplayName(
          c.displayNameKey,
        )!,
      })),
      images: product.images.map(({ cloudinaryId, url, order }) => ({
        cloudinaryId,
        url,
        order,
      })),
    };
  }
  /*************************************update***********************************/

  /**
   * Updates an existing product by its ID.
   * Recomputes stockStatus if stock is updated.
   * Replaces all category associations if categoryIds is provided.
   *
   * @param productId            - Product ID to update.
   * @param updateProductBodyDto - Product update payload.
   * @param userId               - ID of the authenticated user (audit trail).
   * @returns                    The updated product with its categories.
   * @throws AppException if product not found.
   * @throws AppException if product name already exists.
   * @throws AppException if one or more category IDs do not exist.
   */
  async update(
    productId: string,
    updateProductBodyDto: UpdateProductBodyDto,
    userId: string,
  ): Promise<UpdateProductsResponseDto> {
    console.log(
      '[update] descriptionInFr:',
      JSON.stringify(updateProductBodyDto.descriptionInFr),
    );
    console.log(
      '[update] descriptionInAr:',
      JSON.stringify(updateProductBodyDto.descriptionInAr),
    );
    const {
      categoryIds,
      images,
      price,
      stock,
      isActive,
      maxQuantityPerOrder,
      lowStockThreshold,
      stockStatus,
      saleUnit,
    } = updateProductBodyDto;

    // ── Step 1 : Check product exists ────────────────────────────────
    const existingProduct = await this.findProductOrThrow(productId);

    // ── Step 2 : Validate categories if provided ─────────────────────
    if (categoryIds?.length) {
      await this.validateCategories(categoryIds);
    }

    // ── Step 3 : Update translations displayName ──────────────────────
    const nameInput = this.i18nService.extractFromFlat(
      updateProductBodyDto,
      'displayName',
    );
    if (Object.values(nameInput).some(Boolean)) {
      await this.i18nService.updateTranslationKey(
        existingProduct.displayNameId,
        nameInput,
      );
    }

    // ── Step 4 : Update translations description ──────────────────────
    const descInput = this.i18nService.extractFromFlat(
      updateProductBodyDto,
      'description',
    );
    const descSent =
      updateProductBodyDto.descriptionInFr !== undefined ||
      updateProductBodyDto.descriptionInAr !== undefined;

    if (descSent) {
      const clearedLangs = (
        [LanguageCode.FR, LanguageCode.AR] as LanguageCode[]
      ).filter((lang) => {
        const v = descInput[lang];
        return v !== undefined && v.trim() === '';
      });

      const hasDesc = Object.values(descInput).some(
        (v) => v !== undefined && v.trim().length > 0,
      );

      console.log('[desc] descInput:', JSON.stringify(descInput));
      console.log('[desc] clearedLangs:', clearedLangs);
      console.log('[desc] hasDesc:', hasDesc);
      console.log(
        '[desc] existingDescriptionId:',
        existingProduct.descriptionId,
      );

      if (existingProduct.descriptionId) {
        if (hasDesc) {
          // Upsert non-empty translations
          await this.i18nService.updateTranslationKey(
            existingProduct.descriptionId,
            descInput,
          );
          // Delete translations that were explicitly cleared
          if (clearedLangs.length > 0) {
            const deleted = await this.databaseService.translation.deleteMany({
              where: {
                translationKeyId: existingProduct.descriptionId,
                language: { in: clearedLangs },
              },
            });
            console.log('[desc] deleted translations count:', deleted.count);
          }
          // If nothing remains, remove the TranslationKey entirely
          const remaining = await this.databaseService.translation.count({
            where: { translationKeyId: existingProduct.descriptionId },
          });
          if (remaining === 0) {
            await this.databaseService.product.update({
              where: { id: productId },
              data: { descriptionId: null },
            });
            await this.i18nService.deleteTranslationKey(
              existingProduct.descriptionId,
            );
          }
        } else {
          // All langs cleared — remove description entirely
          await this.databaseService.product.update({
            where: { id: productId },
            data: { descriptionId: null },
          });
          await this.i18nService.deleteTranslationKey(
            existingProduct.descriptionId,
          );
        }
      } else if (hasDesc) {
        const descriptionId =
          await this.i18nService.createTranslationKey(descInput);
        await this.databaseService.product.update({
          where: { id: productId },
          data: { descriptionId },
        });
      }
    }

    // ── Step 5 : Persist update ───────────────────────────────────────
    const product = await this.databaseService.product.update({
      where: { id: productId },
      data: {
        ...(price !== undefined && { price }),
        ...(stock !== undefined && { stock }),
        ...(isActive !== undefined && { isActive }),
        ...(stockStatus !== undefined && { stockStatus }),
        ...(maxQuantityPerOrder !== undefined && { maxQuantityPerOrder }),
        ...(lowStockThreshold !== undefined && { lowStockThreshold }),
        ...(saleUnit !== undefined && { saleUnit }),
        updatedById: userId,
        ...(categoryIds && {
          categories: { set: categoryIds.map((id) => ({ id })) },
        }),
        ...(images &&
          images.length > 0 && {
            images: {
              deleteMany: {},
              create: images.map(({ cloudinaryId, url, order }) => ({
                cloudinaryId,
                url,
                order,
              })),
            },
          }),
      },
      select: PRODUCT_DETAILS_SELECT,
    });

    const productIsActive =
      isActive === true || (isActive === undefined && existingProduct.isActive);

    // Notify when product is assigned to an isNew category
    if (categoryIds?.length && productIsActive) {
      const hasNewCategory = await this.databaseService.category.count({
        where: { id: { in: categoryIds }, isNew: true },
      });
      if (hasNewCategory > 0) {
        this.eventEmitter.emit(NOTIFICATION_EVENTS.NEW_PRODUCTS, {
          productId: product.id,
        });
      }
    }

    return this.format(product) as UpdateProductsResponseDto;
  }
  /*************************************delete***********************************/

  /**
   * Deletes one or more products.
   * Products with no order history are hard-deleted; those linked to past orders
   * are soft-deleted (deletedAt + isActive=false) to preserve order integrity.
   * @throws AppException if one or more product IDs do not exist.
   */
  async delete(
    deleteProductsBodyDto: DeleteProductsBodyDto,
  ): Promise<DeleteProductsResponseDto> {
    const { productIds } = deleteProductsBodyDto;

    if (!productIds.length) {
      return { deletedCount: 0, archivedCount: 0 };
    }

    const result = await this.databaseService.$transaction(async (tx) => {
      const products = await tx.product.findMany({
        where: { id: { in: productIds }, deletedAt: null },
        select: {
          id: true,
          displayNameId: true,
          descriptionId: true,
          _count: { select: { orderItems: true } },
        },
      });

      if (products.length !== productIds.length) {
        throw new AppException(ERRORS.product.productIdsNotFound);
      }

      // ── Block deletion if any product has an order still in progress ────
      const activeStatuses = [
        OrderStatus.PENDING,
        OrderStatus.CONFIRMED,
        OrderStatus.SHIPPED,
      ];
      const blockedItems = await tx.orderItem.findMany({
        where: {
          productId: { in: productIds },
          order: { status: { in: activeStatuses } },
        },
        select: { productId: true },
        distinct: ['productId'],
      });
      if (blockedItems.length > 0) {
        throw new AppException(ERRORS.product.productHasActiveOrders);
      }

      const toHardDelete = products.filter((p) => p._count.orderItems === 0);
      const toSoftDelete = products.filter((p) => p._count.orderItems > 0);

      // ── Soft-delete products linked to orders ───────────────────────────
      if (toSoftDelete.length) {
        await tx.product.updateMany({
          where: { id: { in: toSoftDelete.map((p) => p.id) } },
          data: { deletedAt: new Date(), isActive: false },
        });
      }

      // ── Hard-delete products with no order history ───────────────────────
      let hardDeletedCount = 0;
      if (toHardDelete.length) {
        const hardIds = toHardDelete.map((p) => p.id);
        const translationKeyIds = Array.from(
          new Set(
            toHardDelete
              .flatMap((p) => [p.displayNameId, p.descriptionId])
              .filter((id): id is string => Boolean(id)),
          ),
        );

        // Delete products first to avoid FK restriction from Product -> TranslationKey.
        const deleted = await tx.product.deleteMany({
          where: { id: { in: hardIds } },
        });
        hardDeletedCount = deleted.count;

        // Cleanup orphaned translation keys (and their translations via cascade).
        if (translationKeyIds.length) {
          await tx.translationKey.deleteMany({
            where: {
              id: { in: translationKeyIds },
              AND: [
                { productDisplayNames: { none: {} } },
                { productDescriptions: { none: {} } },
                { categoryDisplayNames: { none: {} } },
                { categoryDescriptions: { none: {} } },
              ],
            },
          });
        }
      }

      return {
        deletedCount: hardDeletedCount,
        archivedCount: toSoftDelete.length,
      };
    });

    return result;
  }
  /* ======================================================================= */
  /*                              PRIVATE METHODS                            */
  /* ======================================================================= */

  /* ---------------------- findProductOrThrow ----------------------------- */

  /**
   * Ensures product exists by ID.
   */
  private async findProductOrThrow(id: string) {
    const product = await this.databaseService.product.findFirst({
      where: { id, deletedAt: null },
      select: {
        id: true,
        displayNameId: true,
        descriptionId: true,
        stock: true,
        price: true,
        isActive: true,
      },
    });

    if (!product) {
      throw new AppException(ERRORS.product.productNotFound);
    }

    return product;
  }

  /* ---------------------- validateCategories ----------------------------- */

  /**
   * Validates that every category ID exists.
   */
  private async validateCategories(categoryIds: string[]): Promise<void> {
    const category = await this.databaseService.category.findMany({
      where: {
        id: { in: categoryIds },
      },
      select: { id: true },
    });

    if (category.length !== categoryIds.length) {
      throw new AppException(ERRORS.category.categoryIdsNotFound);
    }
  }

  /* ---------------------- format ----------------------------- */

  private format(product: ProductDetailsPayload): ProductFullDto {
    const activePromo = product.Discounts?.[0]?.discount ?? null;
    const { finalPrice, discountAmount } = applyDiscount(
      product.price,
      activePromo,
    );

    return {
      id: product.id,
      price: product.price,
      stock: product.stock,
      stockStatus: product.stockStatus,
      saleUnit: product.saleUnit,
      maxQuantityPerOrder: product.maxQuantityPerOrder ?? null,
      lowStockThreshold: product.lowStockThreshold,
      isActive: product.isActive,
      createdAt: product.createdAt,
      updatedAt: product.updatedAt,
      productDisplayName: this.i18nService.buildDisplayName(
        product.displayNameKey,
      )!,
      description:
        this.i18nService.buildDisplayName(product.descriptionKey) ?? undefined,
      images: product.images ?? [],
      categories:
        product.categories?.map((c) => ({
          id: c.id,
          categoryDisplayName: this.i18nService.buildDisplayName(
            c.displayNameKey,
          )!,
        })) ?? [],
      discount: {
        originalPrice: product.price,
        discountType: activePromo?.discountType ?? null,
        discountValue: activePromo?.discountValue ?? null,
        discountAmount,
        finalPrice,
      },
    };
  }

  private formatMobile(
    product: ProductDetailsPayload,
    lang?: LanguageCode,
  ): GetProductDetailsResponseDto {
    const activePromo = product.Discounts?.[0]?.discount ?? null;

    const { finalPrice, discountAmount } = applyDiscount(
      product.price,
      activePromo,
    );

    return {
      id: product.id,
      price: product.price,
      stockStatus: product.stockStatus,
      stock: product.stock,
      saleUnit: product.saleUnit,
      maxQuantityPerOrder: product.maxQuantityPerOrder ?? null,
      productDisplayName: this.i18nService.buildDisplayName(
        product.displayNameKey,
        lang,
      )!,
      description:
        this.i18nService.buildDisplayNameStrict(
          product.descriptionKey,
          lang ?? LanguageCode.FR,
        ) ?? undefined,
      images: product.images ?? [],
      discount: {
        originalPrice: product.price,
        discountType: activePromo?.discountType ?? null,
        discountValue: activePromo?.discountValue ?? null,
        discountAmount,
        finalPrice,
      },
    };
  }

  /* ======================== getStats ======================== */
  async getStats(): Promise<ProductsStatsResponseDto> {
    const base = { deletedAt: null };
    const [total, active, lowStock, outOfStock] =
      await this.databaseService.$transaction([
        this.databaseService.product.count({ where: base }),
        this.databaseService.product.count({
          where: { ...base, isActive: true },
        }),
        this.databaseService.product.count({
          where: { ...base, stockStatus: 'LOW_STOCK' },
        }),
        this.databaseService.product.count({
          where: { ...base, stockStatus: 'OUT_OF_STOCK' },
        }),
      ]);
    return { total, active, lowStock, outOfStock };
  }
}
