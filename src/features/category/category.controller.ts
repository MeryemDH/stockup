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
import { Role } from 'src/utils/enums';
import { GetCategoryDetailsResponseDto } from './dto/responses/get-category.dto';
import { UpdateCategoryResponseDto } from './dto/responses/update-category.dto';
import { DeleteCategoriesResponseDto } from './dto/responses/delete-category.dto';
import { DeleteCategoriesBodyDto } from './dto/requests/delete-category.dto';
import { CreateCategoryResponseDto } from './dto/responses/create-category.dto';
import { GetCategoriesQueryDto } from './dto/requests/get-categories.dto';
import { GetCategoriesResponseDto } from './dto/responses/get-categories.dto';

/* -------------------------------------------------------------------------- */
/*                             Category Controller                            */
/* -------------------------------------------------------------------------- */

@Controller(CATEGORY_ROUTE.BASE)
export class CategoryController {
  constructor(private readonly categoryService: CategoryService) {}

  /*************************************findAll***********************************/
  @Get(CATEGORY_ROUTE.FIND_ALL.path)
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
  ): Promise<GetCategoryDetailsResponseDto> {
    return this.categoryService.findOne(categoryId);
  }

  /*************************************create***********************************/

  @Roles(Role.ADMIN)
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
    return this.categoryService.create(createCategoryBodyDto, user.id);
  }

  /*************************************update***********************************/

  @Roles(Role.ADMIN)
  @Patch(CATEGORY_ROUTE.UPDATE.path)
  @ResponseMessage(CATEGORY_ROUTE.UPDATE.responseMessage)
  @SwaggerResponse({
    ...CATEGORY_ROUTE.UPDATE,
    type: UpdateCategoryResponseDto,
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
  ): Promise<UpdateCategoryResponseDto> {
    return this.categoryService.update(
      categoryId,
      updateCategoryBodyDto,
      user.id,
    );
  }
  /*************************************update***********************************/

  @Roles(Role.ADMIN)
  @Delete(CATEGORY_ROUTE.DELETE.path)
  @ResponseMessage(CATEGORY_ROUTE.DELETE.responseMessage)
  @SwaggerResponse({
    ...CATEGORY_ROUTE.DELETE,
    type: DeleteCategoriesResponseDto,
  })

  /**
   * Deletes one or more categories.
   *
   * @param deleteCategoriesBodyDto - The request with category IDs array.
   * @param user - The authenticated user.
   * @returns A Promise with a DeleteCategoriesResponseDto containing deleted count.
   * @throws AppException if one or more category IDs do not exist.
   */
  delete(
    @Body() deleteCategoriesBodyDto: DeleteCategoriesBodyDto,
    @CurrentUser() user: SafeUser,
  ): Promise<DeleteCategoriesResponseDto> {
    return this.categoryService.delete(user.id, deleteCategoriesBodyDto);
  }
}
