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
  Request,
} from '@nestjs/common';
import { ApiBearerAuth } from '@nestjs/swagger';
import { CategoryService } from './category.service';
import { CreateCategoryBodyDto } from './dto/requests/create-category-body.dto';
import { UpdateCategoryBodyDto } from './dto/requests/update-category-body.dto';
import { CategoryResponseDto } from './dto/responses/category-response.dto';
import { CATEGORY_ROUTE } from 'src/utils/constants/routes/category.constant';
import { ResponseMessage } from 'src/common/decorators/response-message.decorator';
import { SwaggerResponse } from 'src/common/decorators/swagger-response.decorator';

/* -------------------------------------------------------------------------- */
/*                             Category Controller                            */
/* -------------------------------------------------------------------------- */

@Controller(CATEGORY_ROUTE.BASE)
@ApiBearerAuth()
export class CategoryController {
  constructor(private readonly categoryService: CategoryService) {}

  @Post(CATEGORY_ROUTE.CREATE.path)
  @ResponseMessage(CATEGORY_ROUTE.CREATE.responseMessage)
  @SwaggerResponse({
    ...CATEGORY_ROUTE.CREATE,
    errors: [...CATEGORY_ROUTE.CREATE.errors],
    type: CategoryResponseDto,
  })
  /**
   * Creates a new category
   * @param createCategoryBodyDto - The request with category name, description, and optional active status
   * @returns A Promise with a CategoryResponseDto containing category information
   * @throws ConflictException if the category name is already used
   */
  create(
    @Body() createCategoryBodyDto: CreateCategoryBodyDto,
    @Request() req,
  ): Promise<CategoryResponseDto> {
    return this.categoryService.create(createCategoryBodyDto, req.user.id);
  }

  @Get(CATEGORY_ROUTE.FIND_ALL.path)
  @ResponseMessage(CATEGORY_ROUTE.FIND_ALL.responseMessage)
  @SwaggerResponse({
    ...CATEGORY_ROUTE.FIND_ALL,
    errors: [...CATEGORY_ROUTE.FIND_ALL.errors],
    type: CategoryResponseDto,
    isArray: true,
  })
  /**
   * Retrieves all categories
   * @returns A Promise with a list of CategoryResponseDto containing category information
   */
  findAll(): Promise<CategoryResponseDto[]> {
    return this.categoryService.findAll();
  }

  @Get(CATEGORY_ROUTE.FIND_ONE.path)
  @ResponseMessage(CATEGORY_ROUTE.FIND_ONE.responseMessage)
  @SwaggerResponse({
    ...CATEGORY_ROUTE.FIND_ONE,
    errors: [...CATEGORY_ROUTE.FIND_ONE.errors],
    type: CategoryResponseDto,
  })
  /**
   * Finds a category by ID
   * @param id - The ID of the category
   * @returns A Promise with a CategoryResponseDto containing category information
   * @throws NotFoundException if the category is not found
   */
  findOne(@Param('id') id: string): Promise<CategoryResponseDto> {
    return this.categoryService.findOne(id);
  }

  @Patch(CATEGORY_ROUTE.UPDATE.path)
  @ResponseMessage(CATEGORY_ROUTE.UPDATE.responseMessage)
  @SwaggerResponse({
    ...CATEGORY_ROUTE.UPDATE,
    errors: [...CATEGORY_ROUTE.UPDATE.errors],
    type: CategoryResponseDto,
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
    @Param('id') id: string,
    @Body() updateCategoryBodyDto: UpdateCategoryBodyDto,
    @Request() req,
  ): Promise<CategoryResponseDto> {
    return this.categoryService.update(id, updateCategoryBodyDto, req.user.id);
  }

  @Delete(CATEGORY_ROUTE.DELETE.path)
  @ResponseMessage(CATEGORY_ROUTE.DELETE.responseMessage)
  @SwaggerResponse({
    ...CATEGORY_ROUTE.DELETE,
    errors: [...CATEGORY_ROUTE.DELETE.errors],
    type: CategoryResponseDto,
  })
  /**
   * Removes a category by ID
   * @param id - The ID of the category
   * @returns A Promise with a CategoryResponseDto containing category information
   * @throws NotFoundException if the category is not found
   */
  remove(
    @Param('id') id: string,
    @Request() req,
  ): Promise<CategoryResponseDto> {
    return this.categoryService.remove(id, req.user.id);
  }
}
