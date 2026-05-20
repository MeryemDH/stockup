/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */
import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import { CategoryService } from './category.service';
import { CreateCategoryBodyDto } from './dto/requests/create-category-body.dto';
import { UpdateCategoryBodyDto } from './dto/requests/update-category-body.dto';
import { CATEGORY_ROUTE } from 'src/features/category/constants/category.routes';
import { ResponseMessage } from 'src/common/decorators/response-message.decorator';
import { SwaggerResponse } from 'src/common/decorators/swagger-response.decorator';
import { CurrentUser } from 'src/common/decorators/current-user.decorator';
import type { SafeUser } from 'src/features/auth/types';
import { Roles } from 'src/common/decorators/roles.decorator';
import { LanguageCode, Role } from 'src/utils/enums';
import { GetCategoryDetailsResponseDto } from './dto/responses/get-category.dto';
<<<<<<< HEAD
=======
import { DeleteCategoriesResponseDto } from './dto/responses/delete-category.dto';
>>>>>>> origin/main
import { DeleteCategoriesBodyDto } from './dto/requests/delete-category.dto';
import { CreateCategoryResponseDto } from './dto/responses/create-category.dto';
import { GetCategoriesQueryDto } from './dto/requests/get-categories.dto';
import { GetCategoriesResponseDto } from './dto/responses/get-categories.dto';
<<<<<<< HEAD
import { GetMobileQueryWithCategoryDto } from 'src/common/dto/requests/get-mobile-query.dto';
import { CurrentLang } from 'src/common/decorators/i18n.decorator';
import { GetMobileCategoriesResponseDto } from './dto/responses/get-categories-mobile.dto';
import { DeleteResponseDto } from 'src/common/dto/responses/delete.dto';
=======
import { GetMobileQueryDto } from 'src/common/dto/requests/get-mobile-querry.dto';
import { CurrentLang } from 'src/common/decorators/i18n.decorator';
import { GetMobileCategoriesResponseDto } from './dto/responses/get-categories-mobile.dto';
>>>>>>> origin/main

/* -------------------------------------------------------------------------- */
/*                             Category Controller                            */
/* -------------------------------------------------------------------------- */

@Controller(CATEGORY_ROUTE.BASE)
export class CategoryController {
  constructor(private readonly categoryService: CategoryService) {}

  /*************************************findAllDashboard***********************************/
  @Get(CATEGORY_ROUTE.FIND_ALL.dashboardPath)
  @Roles(Role.ADMIN, Role.SUPPORT)
  @ResponseMessage(CATEGORY_ROUTE.FIND_ALL.responseMessage)
  @SwaggerResponse({
    ...CATEGORY_ROUTE.FIND_ALL,
    type: GetCategoriesResponseDto,
  })
  /**
   * Retrieves all categories matching the given query.
   * @param query - Query to filter categories (page, limit, name, isActive).
   * @returns Paginated list of categories.
   */
  findAll(
    @Query() query: GetCategoriesQueryDto,
  ): Promise<GetCategoriesResponseDto> {
    return this.categoryService.findAll(query);
  }

  /*************************************findAllMobile***********************************/

  @Get(CATEGORY_ROUTE.FIND_ALL.mobilePath)
  @Roles(Role.CUSTOMER)
  @ResponseMessage(CATEGORY_ROUTE.FIND_ALL.responseMessage)
  @SwaggerResponse({
    ...CATEGORY_ROUTE.FIND_ALL,
    type: GetMobileCategoriesResponseDto,
  })
  /**
   * Retrieves all categories matching the given query.
   * @param query - Query to filter categories (cursor, search, limit).
   * @param lang - Language code.
   * @returns Paginated list of categories.
   */
  findAllMobile(
<<<<<<< HEAD
    @Query() query: GetMobileQueryWithCategoryDto,
=======
    @Query() query: GetMobileQueryDto,
>>>>>>> origin/main
    @CurrentLang() lang: LanguageCode,
  ): Promise<GetMobileCategoriesResponseDto> {
    return this.categoryService.findAllMobile(query, lang);
  }

  /*************************************findOne***********************************/

  @Get(CATEGORY_ROUTE.FIND_ONE.path)
  @ResponseMessage(CATEGORY_ROUTE.FIND_ONE.responseMessage)
  @SwaggerResponse({
    ...CATEGORY_ROUTE.FIND_ONE,
    type: GetCategoryDetailsResponseDto,
  })

  /**
   * Retrieves a single category by its ID.
   *
   * @param categoryId - Category ID to find.
   * @returns A Promise with a CategoryResponseDto containing category information.
   * @throws AppException if category not found or soft-deleted.
   */
  findOne(
    @Param('categoryId') categoryId: string,
    @CurrentLang() lang: LanguageCode,
  ): Promise<GetCategoryDetailsResponseDto> {
    return this.categoryService.findOne(categoryId, lang);
  }

  /*************************************create***********************************/

  @Roles(Role.ADMIN, Role.SUPPORT)
  @Post(CATEGORY_ROUTE.CREATE.path)
  @ResponseMessage(CATEGORY_ROUTE.CREATE.responseMessage)
  @SwaggerResponse({
    ...CATEGORY_ROUTE.CREATE,
    type: CreateCategoryResponseDto,
  })

  /**
   * Creates a new category and connects it to the given categories.
   *
   * @param createCategoryBodyDto - Category creation payload.
   * @param user - The authenticated user.
   * @returns A Promise with a CategoryResponseDto containing category information.
   * @throws AppException if product name already exists.
   * @throws AppException if one or more category IDs do not exist.
   */
  create(
    @Body() createCategoryBodyDto: CreateCategoryBodyDto,
    @CurrentUser() user: SafeUser,
  ): Promise<CreateCategoryResponseDto> {
    return this.categoryService.create(user.id, createCategoryBodyDto);
  }

  /*************************************update***********************************/

  @Roles(Role.ADMIN, Role.SUPPORT)
  @Patch(CATEGORY_ROUTE.UPDATE.path)
  @ResponseMessage(CATEGORY_ROUTE.UPDATE.responseMessage)
  @SwaggerResponse({
    ...CATEGORY_ROUTE.UPDATE,
    type: GetCategoryDetailsResponseDto,
  })

  /**
   * Updates an existing category.
   *
   * @param categoryId - The ID of the category to update.
   * @param updateCategoryBodyDto - The request with category name, description, and optional active status.
   * @param user - The authenticated user.
   * @returns A Promise with a CategoryResponseDto containing category information.
   * @throws AppException if product name already exists.
   * @throws AppException if one or more category IDs do not exist.
   */
  update(
    @Param('categoryId') categoryId: string,
    @Body() updateCategoryBodyDto: UpdateCategoryBodyDto,
    @CurrentUser() user: SafeUser,
  ): Promise<GetCategoryDetailsResponseDto> {
    return this.categoryService.update(
      user.id,
      categoryId,
      updateCategoryBodyDto,
    );
  }
  /*************************************delete***********************************/

  @Roles(Role.ADMIN, Role.SUPPORT)
  @Delete(CATEGORY_ROUTE.DELETE.path)
  @ResponseMessage(CATEGORY_ROUTE.DELETE.responseMessage)
  @SwaggerResponse({
    ...CATEGORY_ROUTE.DELETE,
    type: DeleteResponseDto,
  })

  /**
   * Hard-deletes one or more categories.
   *
   * @param deleteCategoriesBodyDto - The request with category IDs array.
<<<<<<< HEAD
   * @returns A Promise with a DeleteResponseDto containing deleted count.
=======
   * @returns A Promise with a DeleteCategoriesResponseDto containing deleted count.
>>>>>>> origin/main
   * @throws AppException if one or more category IDs do not exist.
   */
  delete(
    @Body() deleteCategoriesBodyDto: DeleteCategoriesBodyDto,
<<<<<<< HEAD
  ): Promise<DeleteResponseDto> {
=======
  ): Promise<DeleteCategoriesResponseDto> {
>>>>>>> origin/main
    return this.categoryService.delete(deleteCategoriesBodyDto);
  }
}
