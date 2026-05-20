/* ************************************************************************ */
/*                                Dependencies                              */
/* ************************************************************************ */

import { Injectable } from '@nestjs/common';
import { LanguageCode, Prisma } from '@prisma/client';
import { DatabaseService } from 'src/database/database.service';
import { CreateProductBodyDto } from './dto/requests/create-product.dto';
import { UpdateProductBodyDto } from './dto/requests/update-product.dto';
import { DeleteProductsBodyDto } from './dto/requests/delete-products.dto';
import { CreateProductResponseDto } from './dto/responses/create-product.dto';
<<<<<<< HEAD
=======
import { DeleteProductsResponseDto } from './dto/responses/delete-products.dto';
>>>>>>> origin/main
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
<<<<<<< HEAD
import { GetProductsByCategoriesResponseDto } from './dto/responses/get-products-by-categories.dto';
import { GetMobileQueryWithCategoryDto } from 'src/common/dto/requests/get-mobile-query.dto';
import { GetProductsByCategoriesQueryDto } from './dto/requests/get-products-by-categories.dto';
import { buildCursorResult } from 'src/utils/helpers/build-cursor-result.helper';
import { UpdateProductsResponseDto } from './dto/responses/update-product.dto';
import { applyDiscount } from 'src/utils/helpers/apply-discount.helper';
import { LanguageCode } from 'src/utils/enums';
import { DeleteResponseDto } from 'src/common/dto/responses/delete.dto';
import { ProductFullDto } from './dto/responses/product-full.dto';
=======
import { GetMobileQueryDto } from 'src/common/dto/requests/get-mobile-querry.dto';
import { buildCursorResult } from 'src/utils/helpers/build-cursor-result.helper';
import { UpdateProductsResponseDto } from './dto/responses/update-product.dto';
>>>>>>> origin/main

/* -------------------------------------------------------------------------- */
/*                              Product Service                               */
/* -------------------------------------------------------------------------- */

@Injectable()
export class ProductService {
  constructor(
    private readonly databaseService: DatabaseService,
    private readonly i18nService: I18nService,
  ) {}

  /*************************************findAllDashboard***********************************/
  async findAll(query: GetProductsQueryDto): Promise<GetProductsResponseDto> {
    const { page, limit, stockStatus, category, isActive, search } = query;
    const skip = (page - 1) * limit;

    const where: Prisma.ProductWhereInput = {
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
<<<<<<< HEAD
    query: GetMobileQueryWithCategoryDto,
=======
    query: GetMobileQueryDto,
>>>>>>> origin/main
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

<<<<<<< HEAD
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
=======
  /********************************findPopularProducts************************************* */
  async findPopularProducts(
    query: GetMobileQueryDto,
>>>>>>> origin/main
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
      where: { id: productId },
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

<<<<<<< HEAD
    const displayNameId = await this.i18nService.createTranslationKey(
      this.i18nService.extractFromFlat(createProductBodyDto, 'displayName'),
    );

=======
    // ── Step 2 : Compute stock status ────────────────────────────────
    const stockStatus = getStockStatus(productData.stock);

    const displayNameId = await this.i18nService.createTranslationKey(
      this.i18nService.extractFromFlat(createProductBodyDto, 'displayName'),
    );

>>>>>>> origin/main
    const hasDescription =
      createProductBodyDto.descriptionInFr ||
      createProductBodyDto.descriptionInEn ||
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
<<<<<<< HEAD
        stockStatus: productData.stockStatus,
        lowStockThreshold: productData.lowStockThreshold,
        maxQuantityPerOrder: productData.maxQuantityPerOrder ?? null,
=======
        stockStatus,
        maxQuantityPerOrder: productData.maxQuantityPerOrder,
>>>>>>> origin/main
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

    return {
      id: product.id,
      displayNameId: product.displayNameId,
      descriptionId: product.descriptionId ?? undefined,
      price: product.price,
      stock: product.stock,
      stockStatus: product.stockStatus,
<<<<<<< HEAD
      maxQuantityPerOrder: product.maxQuantityPerOrder ?? null,
      lowStockThreshold: product.lowStockThreshold ?? null,
=======
      maxQuantityPerOrder: product.maxQuantityPerOrder,
>>>>>>> origin/main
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
<<<<<<< HEAD
    const {
      categoryIds,
      images,
      price,
      stock,
      isActive,
      maxQuantityPerOrder,
      lowStockThreshold,
      stockStatus,
    } = updateProductBodyDto;
=======
    const { categoryIds, images, price, stock, isActive, maxQuantityPerOrder } =
      updateProductBodyDto;
>>>>>>> origin/main

    // ── Step 1 : Check product exists ────────────────────────────────
    const existingProduct = await this.findProductOrThrow(productId);

<<<<<<< HEAD
    // ── Step 2 : Validate categories if provided ─────────────────────
=======
    // ── Step 3 : Validate categories if provided ─────────────────────
>>>>>>> origin/main
    if (categoryIds?.length) {
      await this.validateCategories(categoryIds);
    }

<<<<<<< HEAD
    // ── Step 3 : Update translations displayName ──────────────────────
=======
    // ── Step 4 : update traductions displayName ───────────
>>>>>>> origin/main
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
<<<<<<< HEAD
=======

    // ── Step 5 : update traductions description ───────────
    const descInput = this.i18nService.extractFromFlat(
      updateProductBodyDto,
      'description',
    );
    if (Object.values(descInput).some(Boolean)) {
      if (existingProduct.descriptionId) {
        await this.i18nService.updateTranslationKey(
          existingProduct.descriptionId,
          descInput,
        );
      } else {
        const descriptionId =
          await this.i18nService.createTranslationKey(descInput);
        await this.databaseService.product.update({
          where: { id: productId },
          data: { descriptionId },
        });
      }
    }
    // ── Step 4 : Recompute stockStatus if stock is updated ───────────
    const stockStatus = stock !== undefined ? getStockStatus(stock) : undefined;
>>>>>>> origin/main

    // ── Step 4 : Update translations description ──────────────────────
    const descInput = this.i18nService.extractFromFlat(
      updateProductBodyDto,
      'description',
    );
    if (Object.values(descInput).some(Boolean)) {
      if (existingProduct.descriptionId) {
        await this.i18nService.updateTranslationKey(
          existingProduct.descriptionId,
          descInput,
        );
      } else {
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
<<<<<<< HEAD
        ...(lowStockThreshold !== undefined && { lowStockThreshold }),
=======
>>>>>>> origin/main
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

    return this.format(product) as UpdateProductsResponseDto;
  }

  /*************************************delete***********************************/

  /**
   * Hard-deletes one or more products.
   * @param deleteProductsBodyDto - Body containing productIds array.
   * @returns A Promise with a DeleteProductsResponseDto containing deleted count.
   * @throws AppException if one or more product IDs do not exist.
   */
  async delete(
    deleteProductsBodyDto: DeleteProductsBodyDto,
<<<<<<< HEAD
  ): Promise<DeleteResponseDto> {
=======
  ): Promise<DeleteProductsResponseDto> {
>>>>>>> origin/main
    const { productIds } = deleteProductsBodyDto;

    if (!productIds.length) {
      return { deletedCount: 0 };
    }

    const deletedCount = await this.databaseService.$transaction(async (tx) => {
      const products = await tx.product.findMany({
        where: { id: { in: productIds } },
        select: { id: true, displayNameId: true, descriptionId: true },
      });

      if (products.length !== productIds.length) {
        throw new AppException(ERRORS.product.productIdsNotFound);
      }

      const translationKeyIds = Array.from(
        new Set(
          products
            .flatMap((p) => [p.displayNameId, p.descriptionId])
            .filter((id): id is string => Boolean(id)),
        ),
      );

      // Delete products first to avoid FK restriction from Product -> TranslationKey.
      const deletedProducts = await tx.product.deleteMany({
        where: { id: { in: productIds } },
      });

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

      return deletedProducts.count;
    });

    return { deletedCount };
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
      where: { id },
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

<<<<<<< HEAD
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
      maxQuantityPerOrder: product.maxQuantityPerOrder ?? null,
      lowStockThreshold: product.lowStockThreshold,
=======
  private format(product: ProductDetailsPayload): UpdateProductsResponseDto {
    return {
      id: product.id,
      displayNameId: product.displayNameId,
      descriptionId: product.descriptionId ?? undefined,
      price: product.price,
      stock: product.stock,
      stockStatus: product.stockStatus,
      maxQuantityPerOrder: product.maxQuantityPerOrder,
>>>>>>> origin/main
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
<<<<<<< HEAD
      discount: {
        originalPrice: product.price,
        discountType: activePromo?.discountType ?? null,
        discountValue: activePromo?.discountValue ?? null,
        discountAmount,
        finalPrice,
      },
=======
>>>>>>> origin/main
    };
  }
  private formatMobile(
    product: ProductDetailsPayload,
    lang?: LanguageCode,
  ): GetProductDetailsResponseDto {
<<<<<<< HEAD
    const activePromo = product.Discounts?.[0]?.discount ?? null;

    const { finalPrice, discountAmount } = applyDiscount(
      product.price,
      activePromo,
    );

=======
>>>>>>> origin/main
    return {
      id: product.id,
      price: product.price,
      stockStatus: product.stockStatus,
<<<<<<< HEAD
      stock: product.stock,
      maxQuantityPerOrder: product.maxQuantityPerOrder ?? null,
=======
>>>>>>> origin/main
      productDisplayName: this.i18nService.buildDisplayName(
        product.displayNameKey,
        lang,
      )!,
      description:
        this.i18nService.buildDisplayName(product.descriptionKey, lang) ??
        undefined,
      images: product.images ?? [],
<<<<<<< HEAD
      discount: {
        originalPrice: product.price,
        discountType: activePromo?.discountType ?? null,
        discountValue: activePromo?.discountValue ?? null,
        discountAmount,
        finalPrice,
      },
=======
>>>>>>> origin/main
    };
  }
}
