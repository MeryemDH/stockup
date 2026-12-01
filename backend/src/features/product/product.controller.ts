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
import { UpdateProductResponseDto } from './dto/responses/update-product.dto';
import { DeleteProductsResponseDto } from './dto/responses/delete-products.dto';
import { GetProductDetailsResponseDto } from './dto/responses/get-product.dto';
import { GetProductsResponseDto } from './dto/responses/get-products.dto';
import { ResponseMessage } from 'src/common/decorators/response-message.decorator';
import { SwaggerResponse } from 'src/common/decorators/swagger-response.decorator';
import { PRODUCT_ROUTE } from 'src/features/product/constants/product.routes';
import { CurrentUser } from 'src/common/decorators/current-user.decorator';
import { Roles } from 'src/common/decorators/roles.decorator';
import { Role } from 'src/utils/enums';
import type { SafeUser } from 'src/features/auth/types';

/* -------------------------------------------------------------------------- */
/*                             Product Controller                             */
/* -------------------------------------------------------------------------- */
@Controller(PRODUCT_ROUTE.BASE)
export class ProductController {
  constructor(private readonly productService: ProductService) {}

  /*************************************findAll***********************************/
  @Get(PRODUCT_ROUTE.FIND_ALL.path)
  @ResponseMessage(PRODUCT_ROUTE.FIND_ALL.responseMessage)
  @SwaggerResponse({
    ...PRODUCT_ROUTE.FIND_ALL,
    type: GetProductsResponseDto,
  })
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

  /*************************************findOne***********************************/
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
  ): Promise<GetProductDetailsResponseDto> {
    return this.productService.findOne(productId);
  }

  /*************************************create***********************************/
  @Post(PRODUCT_ROUTE.CREATE.path)
  @Roles(Role.ADMIN)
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
  @Roles(Role.ADMIN)
  @ResponseMessage(PRODUCT_ROUTE.UPDATE.responseMessage)
  @SwaggerResponse({ ...PRODUCT_ROUTE.UPDATE, type: UpdateProductResponseDto })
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
  ): Promise<UpdateProductResponseDto> {
    return this.productService.update(productId, updateProductBodyDto, user.id);
  }

  /*************************************delete***********************************/
  @Delete(PRODUCT_ROUTE.DELETE.path)
  @Roles(Role.ADMIN)
  @ResponseMessage(PRODUCT_ROUTE.DELETE.responseMessage)
  @SwaggerResponse({ ...PRODUCT_ROUTE.DELETE, type: DeleteProductsResponseDto })
  /**
   * Soft-deletes one or more products.
   * @param deleteProductsBodyDto - Body containing productIds array.
   * @param user - The authenticated admin user.
   * @returns The count of deleted products.
   */
  delete(
    @Body() deleteProductsBodyDto: DeleteProductsBodyDto,
    @CurrentUser() user: SafeUser,
  ): Promise<DeleteProductsResponseDto> {
    return this.productService.delete(deleteProductsBodyDto, user.id);
  }
}
