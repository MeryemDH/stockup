/************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */

import { Injectable } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { DatabaseService } from 'src/database/database.service';
import { CreateProductBodyDto } from './dto/requests/create-product.dto';
import { UpdateProductBodyDto } from './dto/requests/update-product.dto';
import { DeleteProductsBodyDto } from './dto/requests/delete-products.dto';
import { CreateProductResponseDto } from './dto/responses/create-product.dto';
import { UpdateProductResponseDto } from './dto/responses/update-product.dto';
import { DeleteProductsResponseDto } from './dto/responses/delete-products.dto';
import { AppException } from 'src/common/exceptions/app.exception';
import { ERRORS } from 'src/utils/constants';
import { getStockStatus } from 'src/utils/helpers/get-stock-status.helper';
import { GetProductDetailsResponseDto } from './dto/responses/get-product.dto';
import { GetProductsQueryDto } from './dto/requests/get-products.dto';
import { GetProductsResponseDto } from './dto/responses/get-products.dto';
import { buildPageInfo } from 'src/utils/helpers/build-page-info.helper';

/* -------------------------------------------------------------------------- */
/*                              Product Select                                */
/* -------------------------------------------------------------------------- */

const PRODUCT_SELECT = {
  id: true,
  name: true,
  description: true,
  price: true,
  stock: true,
  stockStatus: true,
  imageUrl: true,
  isActive: true,
  createdAt: true,
  updatedAt: true,
  deletedAt: true,
  createdById: true,
  updatedById: true,
  deletedById: true,
  categories: { select: { id: true, name: true } },
  createdBy: { select: { id: true, email: true } },
  updatedBy: { select: { id: true, email: true } },
  deletedBy: { select: { id: true, email: true } },
} satisfies Prisma.ProductSelect;

/* -------------------------------------------------------------------------- */
/*                              Product Service                               */
/* -------------------------------------------------------------------------- */

@Injectable()
export class ProductService {
  constructor(private readonly databaseService: DatabaseService) {}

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
    const { categoryIds, ...productData } = createProductBodyDto;

    // ── Step 1 : Check name uniqueness ───────────────────────────────
    await this._checkNameUniqueness(productData.name);

    // ── Step 2 : Validate categories ─────────────────────────────────
    await this._validateCategories(categoryIds);

    // ── Step 3 : Compute stock status ────────────────────────────────
    const stockStatus = getStockStatus(productData.stock);

    // ── Step 4 : Persist product ─────────────────────────────────────
    const product = await this.databaseService.product.create({
      data: {
        ...productData,
        stockStatus,
        createdBy: { connect: { id: userId } },
        categories: {
          connect: categoryIds.map((id) => ({ id })),
        },
      },
      select: PRODUCT_SELECT,
    });

    return product as CreateProductResponseDto;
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
  ): Promise<UpdateProductResponseDto> {
    const { categoryIds, ...productData } = updateProductBodyDto;

    // ── Step 1 : Check product exists ────────────────────────────────
    await this._findProductOrThrow(productId);

    // ── Step 2 : Check name uniqueness (exclude current product) ─────
    if (productData.name) {
      await this._checkNameUniqueness(productData.name, productId);
    }

    // ── Step 3 : Validate categories if provided ─────────────────────
    if (categoryIds?.length) {
      await this._validateCategories(categoryIds);
    }

    // ── Step 4 : Recompute stockStatus if stock is updated ───────────
    const stockStatus =
      productData.stock !== undefined
        ? getStockStatus(productData.stock)
        : undefined;

    // ── Step 5 : Persist update ──────────────────────────────────────
    const product = await this.databaseService.product.update({
      where: { id: productId },
      data: {
        ...productData,
        ...(stockStatus && { stockStatus }),
        updatedBy: { connect: { id: userId } },
        ...(categoryIds && {
          categories: {
            set: categoryIds.map((id) => ({ id })),
          },
        }),
      },
      select: PRODUCT_SELECT,
    });

    return product as UpdateProductResponseDto;
  }

  /*************************************delete***********************************/

  /**
   * Soft-deletes multiple products by their IDs.
   *
   * @param deleteProductsBodyDto - DTO containing the product IDs to delete.
   * @param userId                - ID of the authenticated user (audit trail).
   * @returns                     The count of soft-deleted products.
   */
  async delete(
    deleteProductsBodyDto: DeleteProductsBodyDto,
    userId: string,
  ): Promise<DeleteProductsResponseDto> {
    const { productIds } = deleteProductsBodyDto;
    // Validate that all product IDs exist and are not already deleted
    const existing = await this.databaseService.product.findMany({
      where: { id: { in: productIds }, deletedAt: null },
      select: { id: true },
    });

    if (existing.length !== productIds.length) {
      throw new AppException(ERRORS.product.productIdsNotFound);
    }
    const result = await this.databaseService.product.updateMany({
      where: {
        id: { in: productIds },
        deletedAt: null,
      },
      data: {
        deletedAt: new Date(),
        deletedById: userId,
      },
    });

    return { deletedCount: result.count };
  }

  /*************************************findAll***********************************/
  async findAll(query: GetProductsQueryDto): Promise<GetProductsResponseDto> {
    const { page, limit, stockStatus, category, isActive } = query;
    const skip = (page - 1) * limit;

    const where: Prisma.ProductWhereInput = {
      deletedAt: null,
      ...(stockStatus && { stockStatus }),
      ...(isActive !== undefined && { isActive }),
      ...(category && {
        categories: {
          some: { name: { contains: category, mode: 'insensitive' } },
        },
      }),
    };

    const [products, totalCount] = await Promise.all([
      this.databaseService.product.findMany({
        where,
        skip,
        take: limit,
        orderBy: { createdAt: 'desc' },
        select: {
          id: true,
          name: true,
          description: true,
          price: true,
          stock: true,
          stockStatus: true,
          imageUrl: true,
          isActive: true,
          categories: { select: { id: true, name: true } },
        },
      }),
      this.databaseService.product.count({ where }),
    ]);

    return {
      pageInfo: buildPageInfo(page, limit, totalCount),
      nodes: products as GetProductDetailsResponseDto[],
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
  async findOne(productId: string): Promise<GetProductDetailsResponseDto> {
    const product = await this.databaseService.product.findFirst({
      where: { id: productId, deletedAt: null },
      select: {
        id: true,
        name: true,
        description: true,
        price: true,
        stock: true,
        stockStatus: true,
        imageUrl: true,
        isActive: true,
        categories: { select: { id: true, name: true } },
      },
    });

    if (!product) {
      throw new AppException(ERRORS.product.productNotFound);
    }

    return product as GetProductDetailsResponseDto;
  }

  /* ======================================================================= */
  /*                              PRIVATE METHODS                            */
  /* ======================================================================= */

  /* ---------------------- _findProductOrThrow ----------------------------- */

  /**
   * Finds a product by ID or throws if not found or soft-deleted.
   *
   * @param id - Product ID to find.
   * @returns  The found product.
   * @throws   AppException if product does not exist or is soft-deleted.
   */
  private async _findProductOrThrow(id: string) {
    const product = await this.databaseService.product.findFirst({
      where: { id, deletedAt: null },
      select: { id: true },
    });

    if (!product) {
      throw new AppException(ERRORS.product.productNotFound);
    }

    return product;
  }

  /* ---------------------- _checkNameUniqueness ---------------------------- */

  /**
   * Checks that no other product has the same name.
   * Excludes the current product when updating (excludeId).
   *
   * @param name      - Product name to check.
   * @param excludeId - Product ID to exclude (used during update).
   * @throws AppException if another product with the same name exists.
   */
  private async _checkNameUniqueness(
    name: string,
    excludeId?: string,
  ): Promise<void> {
    const duplicate = await this.databaseService.product.findFirst({
      where: {
        name,
        deletedAt: null,
        ...(excludeId && { id: { not: excludeId } }),
      },
      select: { id: true },
    });

    if (duplicate) {
      throw new AppException(ERRORS.product.productAlreadyExists);
    }
  }

  /* ---------------------- _validateCategories ----------------------------- */

  /**
   * Validates that all provided category IDs exist and are not soft-deleted.
   *
   * @param categoryIds - Array of category IDs to validate.
   * @throws AppException if one or more category IDs are invalid.
   */
  private async _validateCategories(categoryIds: string[]): Promise<void> {
    const found = await this.databaseService.category.findMany({
      where: {
        id: { in: categoryIds },
        deletedAt: null,
      },
      select: { id: true },
    });

    if (found.length !== categoryIds.length) {
      throw new AppException(ERRORS.category.categoryNotFound);
    }
  }
}
