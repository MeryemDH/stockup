/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */
import { Injectable } from '@nestjs/common';
import { LanguageCode, Prisma } from '@prisma/client';
import { CreateCategoryBodyDto } from './dto/requests/create-category-body.dto';
import { UpdateCategoryBodyDto } from './dto/requests/update-category-body.dto';
import { ERRORS } from 'src/utils/constants';
import { DatabaseService } from 'src/database/database.service';
import { AppException } from 'src/common/exceptions/app.exception';
import { DeleteCategoriesBodyDto } from 'src/features/category/dto/requests/delete-category.dto';
import { CreateCategoryResponseDto } from './dto/responses/create-category.dto';
import { GetCategoryDetailsResponseDto } from './dto/responses/get-category.dto';
import { GetCategoriesQueryDto } from './dto/requests/get-categories.dto';
import { GetCategoriesResponseDto } from './dto/responses/get-categories.dto';
import {
  buildCursorPageInfo,
  buildPageInfo,
} from 'src/utils/helpers/build-page-info.helper';
import {
  CATEGORY_DETAILS_SELECT,
  CATEGORY_DETAILS_WITH_PRODUCT_COUNT_SELECT,
  CATEGORY_LIST_SELECT,
  CategoryDetailsPayload,
  CategoryDetailsWithProductCountPayload,
} from './constants/category.select';
import { I18nService } from 'src/common/modules/i18n/i18n.service';
import { GetMobileQueryWithCategoryDto } from 'src/common/dto/requests/get-mobile-query.dto';
import { GetMobileCategoriesResponseDto } from './dto/responses/get-categories-mobile.dto';
import { buildCursorResult } from 'src/utils/helpers/build-cursor-result.helper';
import { DeleteResponseDto } from 'src/common/dto/responses/delete.dto';
import { CategoriesStatsResponseDto } from './dto/responses/get-categories-stats.dto';

/* -------------------------------------------------------------------------- */
/*                               Category Service                             */
/* -------------------------------------------------------------------------- */

@Injectable()
export class CategoryService {
  constructor(
    private readonly databaseService: DatabaseService,
    private readonly i18nService: I18nService,
  ) {}

  /*************************************findAll***********************************/

  /**
   * Finds all categories with pagination and optional filters
   * @param query - Query params: page, limit, name, isActive
   * @returns Paginated list of categories
   */
  async findAll(
    query: GetCategoriesQueryDto,
  ): Promise<GetCategoriesResponseDto> {
    const { page, limit, name, search, isActive, isPopular, isNew } = query;
    const skip = (page - 1) * limit;

    const searchTerm = search ?? name;

    const where: Prisma.CategoryWhereInput = {
      ...(searchTerm && {
        displayNameKey: {
          translations: {
            some: { text: { contains: searchTerm, mode: 'insensitive' } },
          },
        },
      }),
      ...(isActive !== undefined && { isActive }),
      ...(isPopular !== undefined && { isPopular }),
      ...(isNew !== undefined && { isNew }),
    };

    const [categories, totalCount] = await Promise.all([
      this.databaseService.category.findMany({
        where,
        skip,
        take: limit,
        orderBy: { createdAt: 'desc' },
        select: CATEGORY_DETAILS_WITH_PRODUCT_COUNT_SELECT,
      }),
      this.databaseService.category.count({ where }),
    ]);

    return {
      pageInfo: buildPageInfo(page, limit, totalCount),
      nodes: categories.map((category) => this.format(category)),
    };
  }
  /*************************************findAllMobile***********************************/
  async findAllMobile(
    query: GetMobileQueryWithCategoryDto,
    lang: LanguageCode,
  ): Promise<GetMobileCategoriesResponseDto> {
    const { cursor, search, limit } = query;

    const where: Prisma.CategoryWhereInput = {
      isActive: true,
      isNew: false,
      isPopular: false,

      ...(search && {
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
      }),
    };

    const categories = await this.databaseService.category.findMany({
      where,
      take: limit + 1,
      ...(cursor && { cursor: { id: cursor }, skip: 1 }),
      orderBy: [{ createdAt: 'desc' }, { id: 'desc' }],
      select: CATEGORY_DETAILS_SELECT,
    });

    const { nodes, hasNextPage, nextCursor } = buildCursorResult(
      categories,
      limit,
    );
    return {
      pageInfo: buildCursorPageInfo(nextCursor, hasNextPage),
      nodes: nodes.map((c) => this.format(c, lang)),
    };
  }
  /*************************************findOne***********************************/
  /**
   * Finds a category by ID
   * @param categoryId - The ID of the category
   * @returns A Promise with a CategoryResponseDto containing category information
   * @throws NotFoundException if the category is not found
   */
  async findOne(
    categoryId: string,
    lang: LanguageCode,
  ): Promise<GetCategoryDetailsResponseDto> {
    const category = await this.databaseService.category.findFirst({
      where: {
        id: categoryId,
      },
      select: CATEGORY_DETAILS_SELECT,
    });

    if (!category) {
      throw new AppException(ERRORS.category.categoryNotFound);
    }

    return this.format(category, lang) as GetCategoryDetailsResponseDto;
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
    userId: string,
    createCategoryBodyDto: CreateCategoryBodyDto,
  ): Promise<CreateCategoryResponseDto> {
    await this.checkNameUniqueness({
      fr: createCategoryBodyDto.displayNameInFr,
      ar: createCategoryBodyDto.displayNameInAr,
    });
    const displayNameId = await this.i18nService.createTranslationKey(
      this.i18nService.extractFromFlat(createCategoryBodyDto, 'displayName'),
    );

    const hasDescription =
      createCategoryBodyDto.descriptionInFr ||
      createCategoryBodyDto.descriptionInAr;

    const descriptionId = hasDescription
      ? await this.i18nService.createTranslationKey(
          this.i18nService.extractFromFlat(
            createCategoryBodyDto,
            'description',
          ),
        )
      : undefined;

    const category = await this.databaseService.category.create({
      data: {
        displayNameId,
        descriptionId,
        isActive: createCategoryBodyDto.isActive ?? true,
        isPopular: createCategoryBodyDto.isPopular ?? false,
        isNew: createCategoryBodyDto.isNew ?? false,
        iconUrl: createCategoryBodyDto.iconUrl ?? null,
        iconCloudinaryId: createCategoryBodyDto.iconCloudinaryId ?? null,
        createdById: userId,
      },
      select: CATEGORY_LIST_SELECT,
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
    userId: string,
    categoryId: string,
    updateCategoryBodyDto: UpdateCategoryBodyDto,
  ): Promise<GetCategoryDetailsResponseDto> {
    const existingCategory = await this.findCategoryOrThrow(categoryId);
    if (
      updateCategoryBodyDto.isActive === false &&
      existingCategory._count.products > 0
    ) {
      throw new AppException(ERRORS.category.categoryDesactivatedHasProducts);
    }
    const hasNewName =
      updateCategoryBodyDto.displayNameInFr ||
      updateCategoryBodyDto.displayNameInAr;

    if (hasNewName) {
      await this.checkNameUniqueness(
        {
          fr: updateCategoryBodyDto.displayNameInFr,
          ar: updateCategoryBodyDto.displayNameInAr,
        },
        categoryId,
      );
    }
    // ── Traductions displayName ──────────────────────────────────────────

    const categoryDisplayName = this.i18nService.extractFromFlat(
      updateCategoryBodyDto,
      'displayName',
    );
    if (Object.values(categoryDisplayName).some(Boolean)) {
      await this.i18nService.updateTranslationKey(
        existingCategory.displayNameId,
        categoryDisplayName,
      );
    }

    // ── Traductions description ──────────────────────────────────────────
    const categoryDescription = this.i18nService.extractFromFlat(
      updateCategoryBodyDto,
      'description',
    );
    const descSent =
      updateCategoryBodyDto.descriptionInFr !== undefined ||
      updateCategoryBodyDto.descriptionInAr !== undefined;

    if (descSent) {
      const clearedLangs = (
        [LanguageCode.FR, LanguageCode.AR] as LanguageCode[]
      ).filter((lang) => {
        const v = categoryDescription[lang];
        return v !== undefined && v.trim() === '';
      });

      const hasDesc = Object.values(categoryDescription).some(
        (v) => v !== undefined && v.trim().length > 0,
      );

      if (existingCategory.descriptionId) {
        if (hasDesc) {
          await this.i18nService.updateTranslationKey(
            existingCategory.descriptionId,
            categoryDescription,
          );
          if (clearedLangs.length > 0) {
            await this.databaseService.translation.deleteMany({
              where: {
                translationKeyId: existingCategory.descriptionId,
                language: { in: clearedLangs },
              },
            });
          }
          const remaining = await this.databaseService.translation.count({
            where: { translationKeyId: existingCategory.descriptionId },
          });
          if (remaining === 0) {
            await this.databaseService.category.update({
              where: { id: categoryId },
              data: { descriptionId: null },
            });
            await this.i18nService.deleteTranslationKey(
              existingCategory.descriptionId,
            );
          }
        } else {
          await this.databaseService.category.update({
            where: { id: categoryId },
            data: { descriptionId: null },
          });
          await this.i18nService.deleteTranslationKey(
            existingCategory.descriptionId,
          );
        }
      } else if (hasDesc) {
        const descriptionId =
          await this.i18nService.createTranslationKey(categoryDescription);
        await this.databaseService.category.update({
          where: { id: categoryId },
          data: { descriptionId },
        });
      }
    }

    const category = await this.databaseService.category.update({
      where: { id: categoryId },
      data: {
        isActive: updateCategoryBodyDto.isActive,
        isPopular: updateCategoryBodyDto.isPopular,
        isNew: updateCategoryBodyDto.isNew,
        ...(updateCategoryBodyDto.iconUrl !== undefined && {
          iconUrl: updateCategoryBodyDto.iconUrl,
        }),
        ...(updateCategoryBodyDto.iconCloudinaryId !== undefined && {
          iconCloudinaryId: updateCategoryBodyDto.iconCloudinaryId,
        }),
        updatedById: userId,
      },
      select: CATEGORY_DETAILS_SELECT,
    });

    return this.format(category) as GetCategoryDetailsResponseDto;
  }

  /*************************************delete***********************************/

  /**
   * Deletes one or more categories.
   *
   * @param userId - The ID of the authenticated user.
   * @param deleteCategoriesBodyDto - The request with category IDs array.
   * @returns A Promise with a DeleteCategoriesResponseDto containing deleted count.
   * @throws AppException if one or more category IDs do not exist.
   * @throws AppException if one or more categories have products associated with them.
   */
  async delete(
    deleteCategoriesBodyDto: DeleteCategoriesBodyDto,
  ): Promise<DeleteResponseDto> {
    const { categoryIds } = deleteCategoriesBodyDto;

    if (!categoryIds.length) return { deletedCount: 0 };

    const deletedCount = await this.databaseService.$transaction(async (tx) => {
      const existing = await tx.category.findMany({
        where: { id: { in: categoryIds } },
        select: {
          id: true,
          displayNameId: true,
          descriptionId: true,
          _count: {
            select: { products: true },
          },
        },
      });

      if (existing.length !== categoryIds.length) {
        throw new AppException(ERRORS.category.categoryIdsNotFound);
      }

      const categoriesWithProducts = existing.filter(
        (c) => c._count.products > 0,
      );

      if (categoriesWithProducts.length > 0) {
        throw new AppException(ERRORS.category.categoryHasProducts);
      }

      const translationKeyIds = Array.from(
        new Set(
          existing
            .flatMap((c) => [c.displayNameId, c.descriptionId])
            .filter((id): id is string => Boolean(id)),
        ),
      );

      const result = await tx.category.deleteMany({
        where: { id: { in: categoryIds } },
      });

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

      return result.count;
    });

    return { deletedCount };
  }

  /* ======================================================================= */
  /*                              PRIVATE METHODS                            */
  /* ======================================================================= */

  private async findCategoryOrThrow(categoryId: string) {
    const existingCategory = await this.databaseService.category.findFirst({
      where: { id: categoryId },
      select: {
        id: true,
        displayNameId: true,
        descriptionId: true,
        isActive: true,
        _count: {
          select: { products: true },
        },
      },
    });
    if (!existingCategory) {
      throw new AppException(ERRORS.category.categoryNotFound);
    }

    return existingCategory;
  }

  /* ---------------------- checkNameUniqueness ----------------------------- */

  /**
   * Ensures no active category shares the given name.
   * Pass `excludeId` during updates to skip self-comparison.
   */
  private async checkNameUniqueness(
    names: {
      fr?: string;
      en?: string;
      ar?: string;
    },
    excludeId?: string,
  ): Promise<void> {
    const { fr, en, ar } = names;

    const or: Prisma.CategoryWhereInput[] = [];
    if (fr?.trim()) {
      or.push({
        displayNameKey: {
          translations: { some: { text: fr, language: 'FR' } },
        },
      });
    }
    if (en?.trim()) {
      or.push({
        displayNameKey: {
          translations: { some: { text: en, language: 'EN' } },
        },
      });
    }
    if (ar?.trim()) {
      or.push({
        displayNameKey: {
          translations: { some: { text: ar, language: 'AR' } },
        },
      });
    }

    if (!or.length) {
      return;
    }

    const duplicate = await this.databaseService.category.findFirst({
      where: {
        OR: or,
        ...(excludeId && { id: { not: excludeId } }),
      },
      select: { id: true },
    });

    if (duplicate) {
      throw new AppException(ERRORS.category.categoryNameAlreadyUsed);
    }
  }

  private format(
    category: CategoryDetailsPayload | CategoryDetailsWithProductCountPayload,
    lang?: LanguageCode,
  ): GetCategoryDetailsResponseDto {
    return {
      id: category.id,
      displayNameId: category.displayNameId,
      descriptionId: category.descriptionId ?? undefined,
      isActive: category.isActive,
      isPopular: category.isPopular,
      isNew: category.isNew,
      iconUrl: category.iconUrl ?? null,
      iconCloudinaryId: category.iconCloudinaryId ?? null,
      createdAt: category.createdAt,
      updatedAt: category.updatedAt,
      categoryDisplayName: this.i18nService.buildDisplayName(
        category.displayNameKey,
        lang,
      )!,
      description:
        this.i18nService.buildDisplayNameStrict(
          category.descriptionKey,
          lang ?? LanguageCode.FR,
        ) ?? undefined,
      productsCount:
        '_count' in category ? category._count.products : undefined,
    };
  }

  /* ======================== getStats ======================== */
  async getStats(): Promise<CategoriesStatsResponseDto> {
    const [total, active, popular, withProducts] =
      await this.databaseService.$transaction([
        this.databaseService.category.count(),
        this.databaseService.category.count({ where: { isActive: true } }),
        this.databaseService.category.count({ where: { isPopular: true } }),
        this.databaseService.category.count({
          where: { products: { some: {} } },
        }),
      ]);
    return { total, active, popular, withProducts };
  }
}
