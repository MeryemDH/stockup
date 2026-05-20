/* ************************************************************************ */
/*                                Dependencies                              */
/* ************************************************************************ */
import { ApiProperty } from '@nestjs/swagger';
import { GetProductDetailsResponseDto } from 'src/features/product/dto/responses/get-product.dto';
import { DiscountStatus, DiscountType } from 'src/utils/enums';
import { PromotionCategoryDto } from 'src/common/dto/responses/promotion-category.dto';

export class CreateDiscountResponseDto {
  @ApiProperty({})
  id!: string;
  @ApiProperty({})
  name!: string;
  @ApiProperty({})
  discountValue!: number;
  @ApiProperty({ enum: DiscountType })
  discountType!: DiscountType;
  @ApiProperty({})
  startDate!: Date;
  @ApiProperty({})
  endDate!: Date;
  @ApiProperty({})
  status!: DiscountStatus;
  @ApiProperty({})
  productCount!: number;
  @ApiProperty({ type: [GetProductDetailsResponseDto] })
  products!: GetProductDetailsResponseDto[];
  @ApiProperty({ type: [PromotionCategoryDto] })
  categories!: PromotionCategoryDto[];
  @ApiProperty({})
  createdAt!: Date;
  @ApiProperty({})
  updatedAt!: Date;
}
