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

  @Roles(Role.ADMIN)
  @Post(CATEGORY_ROUTE.CREATE.path)
  @ResponseMessage(CATEGORY_ROUTE.CREATE.responseMessage)
  @SwaggerResponse({
    ...CATEGORY_ROUTE.CREATE,
    errors: [...CATEGORY_ROUTE.CREATE.errors],
    type: CreateCategoryResponseDto,
  })
  /**
   * Creates a new category
   * @param createCategoryBodyDto - The request with category name, description, and optional active status
   * @returns A Promise with a CategoryResponseDto containing category information
   * @throws ConflictException if the category name is already used
   */
  create(
    @Body() createCategoryBodyDto: CreateCategoryBodyDto,
    @CurrentUser() user: SafeUser,
  ): Promise<CreateCategoryResponseDto> {
    return this.categoryService.create(createCategoryBodyDto, user.id);
  }

  /*************************************findAll***********************************/
  @Get(CATEGORY_ROUTE.FIND_ALL.path)
  @ResponseMessage(CATEGORY_ROUTE.FIND_ALL.responseMessage)
  @SwaggerResponse({
    ...CATEGORY_ROUTE.FIND_ALL,
    errors: [...CATEGORY_ROUTE.FIND_ALL.errors],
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

  @Get(CATEGORY_ROUTE.FIND_ONE.path)
  @ResponseMessage(CATEGORY_ROUTE.FIND_ONE.responseMessage)
  @SwaggerResponse({
    ...CATEGORY_ROUTE.FIND_ONE,
    errors: [...CATEGORY_ROUTE.FIND_ONE.errors],
    type: GetCategoryDetailsResponseDto,
  })
  /**
   * Finds a category by ID
   * @param categoryId - The ID of the category
   * @returns A Promise with a CategoryResponseDto containing category information
   * @throws NotFoundException if the category is not found
   */
  findOne(
    @Param('categoryId') categoryId: string,
  ): Promise<GetCategoryDetailsResponseDto> {
    return this.categoryService.findOne(categoryId);
  }

  @Roles(Role.ADMIN)
  @Patch(CATEGORY_ROUTE.UPDATE.path)
  @ResponseMessage(CATEGORY_ROUTE.UPDATE.responseMessage)
  @SwaggerResponse({
    ...CATEGORY_ROUTE.UPDATE,
    errors: [...CATEGORY_ROUTE.UPDATE.errors],
    type: UpdateCategoryResponseDto,
  })
  /**
   * Updates a category
   * @param id - The ID of the category
   * @param updateCategoryBodyDto - The request with category name, description, and optional active status
   * @returns A Promise with a CategoryResponseDto containing category information
   * @throws ConflictException if the category name is already used
   * @throws NotFoundException if the category is not found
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

  @Roles(Role.ADMIN)
  @Delete(CATEGORY_ROUTE.DELETE.path)
  // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
  @ResponseMessage(CATEGORY_ROUTE.DELETE.responseMessage)
  @SwaggerResponse({
    ...CATEGORY_ROUTE.DELETE,
    errors: [...CATEGORY_ROUTE.DELETE.errors],
    type: DeleteCategoriesResponseDto,
  })

  /**
   * Removes a category by ID
   * @param id - The ID of the category
   * @returns A Promise with a DeleteCategoriesResponseDto containing the deletion information
   * @throws NotFoundException if the category is not found
   */
  delete(
    @Body() deleteCategoriesBodyDto: DeleteCategoriesBodyDto,
    @CurrentUser() user: SafeUser,
  ): Promise<DeleteCategoriesResponseDto> {
    return this.categoryService.delete(user.id, deleteCategoriesBodyDto);
  }
}
