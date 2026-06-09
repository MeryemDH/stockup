/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */
import {
  Controller,
  Post,
  Patch,
  Delete,
  Get,
  Body,
  Param,
  Query,
} from '@nestjs/common';
import { ProductService } from './product.service';
import { CreateProductBodyDto } from './dto/requests/create-product.dto';
import { UpdateProductBodyDto } from './dto/requests/update-product.dto';
import { DeleteProductsBodyDto } from './dto/requests/delete-products.dto';
import { GetProductsQueryDto } from './dto/requests/get-products.dto';
import { CreateProductResponseDto } from './dto/responses/create-product.dto';
import { GetProductDetailsResponseDto } from './dto/responses/get-product.dto';
import { GetProductsResponseDto } from './dto/responses/get-products.dto';
import { UpdateProductsResponseDto } from './dto/responses/update-product.dto';
import { ResponseMessage } from 'src/common/decorators/response-message.decorator';
import { SwaggerResponse } from 'src/common/decorators/swagger-response.decorator';
import { PRODUCT_ROUTE } from 'src/features/product/constants/product.routes';
import { CurrentUser } from 'src/common/decorators/current-user.decorator';
import { Roles } from 'src/common/decorators/roles.decorator';
import { LanguageCode, Role } from 'src/utils/enums';
import type { SafeUser } from 'src/features/auth/types';
import { CurrentLang } from 'src/common/decorators/i18n.decorator';
import { GetMobileProductsResponseDto } from './dto/responses/get-products-mobile.dto';
import { GetMobileQueryWithCategoryDto } from 'src/common/dto/requests/get-mobile-query.dto';
import { GetProductsByCategoriesQueryDto } from './dto/requests/get-products-by-categories.dto';
import { GetProductsByCategoriesResponseDto } from './dto/responses/get-products-by-categories.dto';
import { DeleteProductsResponseDto } from './dto/responses/delete-products.dto';
import { ProductsStatsResponseDto } from './dto/responses/get-products-stats.dto';

/* -------------------------------------------------------------------------- */
/*                             Product Controller                             */
/* -------------------------------------------------------------------------- */
@Controller(PRODUCT_ROUTE.BASE)
export class ProductController {
  constructor(private readonly productService: ProductService) {}

  /*************************************findAllDashboard***********************************/
  @Get(PRODUCT_ROUTE.FIND_ALL.dashboardPath)
  @ResponseMessage(PRODUCT_ROUTE.FIND_ALL.responseMessage)
  @SwaggerResponse({
    ...PRODUCT_ROUTE.FIND_ALL,
    type: GetProductsResponseDto,
  })
  @Roles(Role.ADMIN, Role.SUPPORT)
  /**
   * Retrieves all products matching the given query.
   * @param query - Query to filter products (page, limit, stockStatus, category, isActive).
   * @returns The matching products with their categories and audit info.
   */
  findAll(
    @Query() query: GetProductsQueryDto,
  ): Promise<GetProductsResponseDto> {
    return this.productService.findAll(query);
  }
  /*************************************findAllMobile***********************************/

  @Roles(Role.CUSTOMER)
  @Get(PRODUCT_ROUTE.FIND_ALL.mobilePath)
  @ResponseMessage(PRODUCT_ROUTE.FIND_ALL.responseMessage)
  @SwaggerResponse({
    ...PRODUCT_ROUTE.FIND_ALL,
    type: GetMobileProductsResponseDto,
  })
  findAllMobile(
    @Query() query: GetMobileQueryWithCategoryDto,
    @CurrentLang() lang: LanguageCode,
  ): Promise<GetMobileProductsResponseDto> {
    return this.productService.findAllMobile(query, lang);
  }

  /*************************************findAllByCategories***********************************/

  @Roles(Role.SUPPORT, Role.ADMIN)
  @Get(PRODUCT_ROUTE.FIND_ALL_BY_CATEGORIES.dashboardPath)
  @ResponseMessage(PRODUCT_ROUTE.FIND_ALL_BY_CATEGORIES.responseMessage)
  @SwaggerResponse({
    ...PRODUCT_ROUTE.FIND_ALL_BY_CATEGORIES,
    type: GetProductsByCategoriesResponseDto,
  })
  findAllByCategories(
    @Query() query: GetProductsByCategoriesQueryDto,
  ): Promise<GetProductsByCategoriesResponseDto> {
    return this.productService.findAllByCategories(query);
  }

  /*************************************findPopularProducts***********************************/

  @Roles(Role.CUSTOMER)
  @Get(PRODUCT_ROUTE.FIND_POPULAR.mobilePath)
  @ResponseMessage(PRODUCT_ROUTE.FIND_POPULAR.responseMessage)
  @SwaggerResponse({
    ...PRODUCT_ROUTE.FIND_POPULAR,
    type: GetMobileProductsResponseDto,
  })
  findPopularProducts(
    @Query() query: GetMobileQueryWithCategoryDto,
    @CurrentLang() lang: LanguageCode,
  ): Promise<GetMobileProductsResponseDto> {
    return this.productService.findPopularProducts(query, lang);
  }

  /*************************************findNewProducts***********************************/

  @Roles(Role.CUSTOMER)
  @Get(PRODUCT_ROUTE.FIND_NEW.mobilePath)
  @ResponseMessage(PRODUCT_ROUTE.FIND_NEW.responseMessage)
  @SwaggerResponse({
    ...PRODUCT_ROUTE.FIND_NEW,
    type: GetMobileProductsResponseDto,
  })
  findNewProducts(
    @Query() query: GetMobileQueryWithCategoryDto,
    @CurrentLang() lang: LanguageCode,
  ): Promise<GetMobileProductsResponseDto> {
    return this.productService.findNewProducts(query, lang);
  }

  /*************************************findOne***********************************/
  @Roles(Role.CUSTOMER)
  @Get(PRODUCT_ROUTE.FIND_ONE.path)
  @ResponseMessage(PRODUCT_ROUTE.FIND_ONE.responseMessage)
  @SwaggerResponse({
    ...PRODUCT_ROUTE.FIND_ONE,
    type: GetProductDetailsResponseDto,
  })
  /**
   * Retrieves a single product by its ID.
   * @param productId - Product ID from URL.
   * @returns The product with its categories.
   */
  findOne(
    @Param('productId') productId: string,
    @CurrentLang() lang: LanguageCode,
  ): Promise<GetProductDetailsResponseDto> {
    return this.productService.findOne(productId, lang);
  }

  /*************************************create***********************************/
  @Post(PRODUCT_ROUTE.CREATE.path)
  @Roles(Role.ADMIN, Role.SUPPORT)
  @ResponseMessage(PRODUCT_ROUTE.CREATE.responseMessage)
  @SwaggerResponse({ ...PRODUCT_ROUTE.CREATE, type: CreateProductResponseDto })
  /**
   * Creates a new product.
   * @param dto - Product creation payload.
   * @param user - The authenticated admin user.
   * @returns The created product with its categories.
   */
  create(
    @Body() createProductBodyDto: CreateProductBodyDto,
    @CurrentUser() user: SafeUser,
  ): Promise<CreateProductResponseDto> {
    return this.productService.create(createProductBodyDto, user.id);
  }

  /*************************************update***********************************/
  @Patch(PRODUCT_ROUTE.UPDATE.path)
  @Roles(Role.ADMIN, Role.SUPPORT)
  @ResponseMessage(PRODUCT_ROUTE.UPDATE.responseMessage)
  @SwaggerResponse({
    ...PRODUCT_ROUTE.UPDATE,
    type: UpdateProductsResponseDto,
  })
  /**
   * Updates an existing product.
   * @param id - Product ID from URL.
   * @param dto - Fields to update.
   * @param user - The authenticated admin user.
   * @returns The updated product with its categories.
   */
  update(
    @Param('productId') productId: string,
    @Body() updateProductBodyDto: UpdateProductBodyDto,
    @CurrentUser() user: SafeUser,
  ): Promise<UpdateProductsResponseDto> {
    return this.productService.update(productId, updateProductBodyDto, user.id);
  }

  /*************************************delete***********************************/
  @Delete(PRODUCT_ROUTE.DELETE.path)
  @Roles(Role.ADMIN, Role.SUPPORT)
  @ResponseMessage(PRODUCT_ROUTE.DELETE.responseMessage)
  @SwaggerResponse({ ...PRODUCT_ROUTE.DELETE, type: DeleteProductsResponseDto })
  /**
   * Deletes or archives one or more products.
   * Products with no order history are hard-deleted; those linked to past orders
   * are soft-deleted (archived) to preserve order integrity.
   * @param deleteProductsBodyDto - Body containing productIds array.
   * @returns deletedCount (hard-deleted) and archivedCount (soft-deleted).
   */
  delete(
    @Body() deleteProductsBodyDto: DeleteProductsBodyDto,
  ): Promise<DeleteProductsResponseDto> {
    return this.productService.delete(deleteProductsBodyDto);
  }

  /*************************************getStats (dashboard)***********************************/
  @Get(PRODUCT_ROUTE.STATS.dashboardPath)
  @Roles(Role.ADMIN, Role.SUPPORT)
  @ResponseMessage(PRODUCT_ROUTE.STATS.responseMessage)
  @SwaggerResponse({ ...PRODUCT_ROUTE.STATS, type: ProductsStatsResponseDto })
  getStats(): Promise<ProductsStatsResponseDto> {
    return this.productService.getStats();
  }
}
