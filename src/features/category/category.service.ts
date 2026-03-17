/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */
import { Injectable } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { CreateCategoryBodyDto } from './dto/requests/create-category-body.dto';
import { UpdateCategoryBodyDto } from './dto/requests/update-category-body.dto';
import { ERRORS } from 'src/utils/constants';
import { DatabaseService } from 'src/database/database.service';
import { AppException } from 'src/common/exceptions/app.exception';
import { DeleteCategoriesBodyDto } from 'src/features/category/dto/requests/delete-category.dto';
import { DeleteCategoriesResponseDto } from './dto/responses/delete-category.dto';
import { UpdateCategoryResponseDto } from './dto/responses/update-category.dto';
import { CreateCategoryResponseDto } from './dto/responses/create-category.dto';
import { GetCategoryDetailsResponseDto } from './dto/responses/get-category.dto';
import { GetCategoriesQueryDto } from './dto/requests/get-categories.dto';
import { GetCategoriesResponseDto } from './dto/responses/get-categories.dto';
import { buildPageInfo } from 'src/utils/helpers/build-page-info.helper';
import {
  CATEGORY_FULL_SELECT,
  CATEGORY_LIST_SELECT,
} from './constants/category.select';
/* -------------------------------------------------------------------------- */
/*                               Category Service                             */
/* -------------------------------------------------------------------------- */

@Injectable()
export class CategoryService {
  constructor(private readonly databaseService: DatabaseService) {}

  /*************************************findAll***********************************/

  /**
   * Finds all categories with pagination and optional filters
   * @param query - Query params: page, limit, name, isActive
   * @returns Paginated list of categories
   */
  async findAll(
    query: GetCategoriesQueryDto,
  ): Promise<GetCategoriesResponseDto> {
    const { page, limit, name, isActive } = query;
    const skip = (page - 1) * limit;

    const where: Prisma.CategoryWhereInput = {
      deletedAt: null,
      ...(name && { name: { contains: name, mode: 'insensitive' } }),
      ...(isActive !== undefined && { isActive }),
    };

    const [categories, totalCount] = await Promise.all([
      this.databaseService.category.findMany({
        where,
        skip,
        take: limit,
        orderBy: { createdAt: 'desc' },
        select: CATEGORY_FULL_SELECT,
      }),
      this.databaseService.category.count({ where }),
    ]);

    return {
      pageInfo: buildPageInfo(page, limit, totalCount),
      nodes: categories as CreateCategoryResponseDto[],
    };
  }

  /*************************************findOne***********************************/
  /**
   * Finds a category by ID
   * @param categoryId - The ID of the category
   * @returns A Promise with a CategoryResponseDto containing category information
   * @throws NotFoundException if the category is not found
   */
  async findOne(categoryId: string): Promise<GetCategoryDetailsResponseDto> {
    const category = await this.databaseService.category.findFirst({
      where: {
        id: categoryId,
        deletedAt: null,
      },
      select: CATEGORY_LIST_SELECT,
    });

    if (!category) {
      throw new AppException(ERRORS.category.categoryNotFound);
    }

    return category as GetCategoryDetailsResponseDto;
  }

  /*************************************create***********************************/

  /**
   * Creates a new category and connects it to the given categories.
   *
   * @param createCategoryBodyDto - Category creation payload.
   * @param userId - ID of the authenticated user (audit trail).
   * @returns A Promise with a CategoryResponseDto containing category information.
   * @throws AppException if product name already exists.
   * @throws AppException if one or more category IDs do not exist.
   */
  async create(
    createCategoryBodyDto: CreateCategoryBodyDto,
    userId: string,
  ): Promise<CreateCategoryResponseDto> {
    await this.checkNameUniqueness(createCategoryBodyDto.name);

    const category = await this.databaseService.category.create({
      data: {
        name: createCategoryBodyDto.name,
        description: createCategoryBodyDto.description,
        isActive: createCategoryBodyDto.isActive ?? true,
        createdById: userId,
      },
      select: CATEGORY_FULL_SELECT,
    });

    return category as CreateCategoryResponseDto;
  }

  /*************************************update***********************************/
  /**
   * Updates a category
   * @param categoryId - The ID of the category
   * @param updateCategoryBodyDto - The request with category name, description, and optional active status
   * @param userId - The ID of the authenticated user
   * @returns A Promise with a CategoryResponseDto containing category information
   * @throws ConflictException if the category name is already used
   * @throws NotFoundException if the category is not found
   */
  async update(
    categoryId: string,
    updateCategoryBodyDto: UpdateCategoryBodyDto,
    userId: string,
  ): Promise<UpdateCategoryResponseDto> {
    await this.findCategoryOrThrow(categoryId);

    if (updateCategoryBodyDto.name) {
      await this.checkNameUniqueness(updateCategoryBodyDto.name, categoryId);
    }
    const category = await this.databaseService.category.update({
      where: { id: categoryId },
      data: {
        ...updateCategoryBodyDto,
        updatedById: userId,
      },
      select: CATEGORY_FULL_SELECT,
    });

    return category as UpdateCategoryResponseDto;
  }

  /*************************************delete***********************************/

  /**
   * Removes a category by ID
   * @param id - The ID of the category
   * @param userId - The ID of the authenticated user
   * @returns A Promise with a CategoryResponseDto containing category information
   * @throws NotFoundException if the category is not found
   */
  async delete(
    userId: string,
    deleteCategoriesBodyDto: DeleteCategoriesBodyDto,
  ): Promise<DeleteCategoriesResponseDto> {
    const { categoryIds } = deleteCategoriesBodyDto;

    if (!categoryIds.length) return { deletedCount: 0 };

    // Validate that all category IDs exist and are not already deleted
    const existing = await this.databaseService.category.findMany({
      where: { id: { in: categoryIds }, deletedAt: null },
      select: { id: true },
    });

    if (existing.length !== categoryIds.length) {
      throw new AppException(ERRORS.category.categoryIdsNotFound);
    }
    const result = await this.databaseService.category.updateMany({
      where: {
        id: { in: categoryIds },
        deletedAt: null,
      },
      data: {
        deletedAt: new Date(),
        deletedById: userId,
      },
    });

    return { deletedCount: result.count };
  }

  /* ======================================================================= */
  /*                              PRIVATE METHODS                            */
  /* ======================================================================= */

  /* ---------------------- findCategoryOrThrow ----------------------------- */

  /**
   * Ensures no active category shares the given name.
   * Pass `excludeId` during updates to skip self-comparison.
   */
  private async findCategoryOrThrow(id: string) {
    const category = await this.databaseService.category.findFirst({
      where: { id, deletedAt: null },
      select: { id: true },
    });

    if (!category) {
      throw new AppException(ERRORS.category.categoryNotFound);
    }

    return category;
  }

  /* ---------------------- checkNameUniqueness ----------------------------- */

  /**
   * Ensures no active category shares the given name.
   * Pass `excludeId` during updates to skip self-comparison.
   */
  private async checkNameUniqueness(
    name: string,
    excludeId?: string,
  ): Promise<void> {
    const duplicate = await this.databaseService.category.findFirst({
      where: {
        name,
        deletedAt: null,
        ...(excludeId && { id: { not: excludeId } }),
      },
      select: { id: true },
    });

    if (duplicate) {
      throw new AppException(ERRORS.category.categoryNameAlreadyUsed);
    }
  }
}
