/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */
import { ApiProperty } from '@nestjs/swagger';
import { PageInfoDto } from 'src/common/dto/responses/paginated-response.dto';
import { PromotionCategoryDto } from 'src/common/dto/responses/promotion-category.dto';
import { CreateDiscountResponseDto } from './create-discount.dto';

/* -------------------------------------------------------------------------- */
/*                          Discount Nodes DTO                                */
/* -------------------------------------------------------------------------- */

export class DiscountNodesDto {
  @ApiProperty({ type: [CreateDiscountResponseDto] })
  discounts: CreateDiscountResponseDto[];

  @ApiProperty({
    type: [PromotionCategoryDto],
    description:
      'Catégories ayant au moins un produit avec une promotion active.',
  })
  promotionCategories: PromotionCategoryDto[];
}

/* -------------------------------------------------------------------------- */
/*                     Get All Discounts Response DTO                         */
/* -------------------------------------------------------------------------- */

export class GetDiscountsResponseDto {
  @ApiProperty({ type: PageInfoDto })
  pageInfo: PageInfoDto;

  @ApiProperty({ type: DiscountNodesDto })
  nodes: DiscountNodesDto;
}
