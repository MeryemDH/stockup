/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */

import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

/* -------------------------------------------------------------------------- */
/*                           Shared Product DTOs                              */
/* -------------------------------------------------------------------------- */

export class RecommendationTranslationDto {
  @ApiProperty()
  id!: string;

  @ApiProperty({
    example: 'Shampoing',
  })
  text!: string;

  @ApiProperty({
    example: 'FR',
  })
  language!: string;
}

export class RecommendationLocalizedTextDto {
  @ApiProperty()
  id!: string;

  @ApiProperty({ type: [RecommendationTranslationDto] })
  translations!: RecommendationTranslationDto[];
}

export class RecommendationProductCategoryDto {
  @ApiProperty()
  id!: string;

  @ApiProperty({
    example: 'Boissons',
  })
  name!: string;
}

export class RecommendationProductImageDto {
  @ApiProperty()
  cloudinaryId!: string;

  @ApiProperty()
  url!: string;

  @ApiProperty()
  order!: number;
}

export class RecommendationProductDiscountDto {
  @ApiProperty()
  originalPrice!: number;

  @ApiPropertyOptional({
    example: 'PERCENTAGE',
  })
  discountType?: string | null;

  @ApiPropertyOptional({
    example: 10,
  })
  discountValue?: number | null;

  @ApiProperty()
  discountAmount!: number;

  @ApiProperty()
  finalPrice!: number;
}

export class RecommendationProductDto {
  @ApiProperty()
  id!: string;

  @ApiProperty()
  displayNameId!: string;

  @ApiPropertyOptional()
  descriptionId?: string | null;

  @ApiProperty({
    example: 'IN_STOCK',
  })
  stockStatus!: string;
  @ApiProperty({
    example: 'BOX',
    enum: ['PIECE', 'BOX'],
  })
  saleUnit!: string;
  @ApiPropertyOptional()
  price?: number | null;

  @ApiPropertyOptional()
  stock?: number | null;

  @ApiProperty()
  isActive!: boolean;

  @ApiPropertyOptional()
  createdAt?: Date | null;

  @ApiPropertyOptional()
  updatedAt?: Date | null;

  @ApiPropertyOptional()
  maxQuantityPerOrder?: number | null;

  @ApiProperty({ type: [RecommendationProductCategoryDto] })
  categories!: RecommendationProductCategoryDto[];

  @ApiPropertyOptional({ type: RecommendationLocalizedTextDto })
  productDisplayName?: RecommendationLocalizedTextDto | null;

  @ApiPropertyOptional({ type: RecommendationLocalizedTextDto })
  description?: RecommendationLocalizedTextDto | null;

  @ApiProperty({ type: [RecommendationProductImageDto] })
  images!: RecommendationProductImageDto[];

  @ApiPropertyOptional({ type: RecommendationProductDiscountDto })
  discount?: RecommendationProductDiscountDto | null;
}

/* -------------------------------------------------------------------------- */
/*                           Recommendation Item DTO                           */
/* -------------------------------------------------------------------------- */

export class RecommendationItemDto {
  @ApiProperty()
  id!: string;

  @ApiProperty()
  userId!: string;

  @ApiProperty()
  productId!: string;

  @ApiProperty()
  score!: number;

  @ApiPropertyOptional({
    example: 'ITEM_BASED_CF',
    description: 'Recommendation reason',
  })
  reason?: string;

  @ApiProperty()
  createdAt!: Date;

  @ApiProperty()
  updatedAt!: Date;

  @ApiProperty({ type: RecommendationProductDto })
  product!: RecommendationProductDto;
}
