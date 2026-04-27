/* ************************************************************************ */
/*                                Dependencies                              */
/* ************************************************************************ */
import { ApiProperty } from '@nestjs/swagger';
import { GetProductDetailsResponseDto } from 'src/features/product/dto/responses/get-product.dto';
import { PromotionStatus } from 'src/utils/enums';

export class CreatePromotionResponseDto {
  @ApiProperty({})
  id: string;
  @ApiProperty({})
  name: string;
  @ApiProperty({})
  discountValue: number;
  @ApiProperty({})
  startDate: Date;
  @ApiProperty({})
  endDate: Date;
  @ApiProperty({})
  status: PromotionStatus;
  @ApiProperty({})
  productCount: number;
  @ApiProperty({})
  products: GetProductDetailsResponseDto[];
  @ApiProperty({})
  createdAt: Date;
  @ApiProperty({})
  updatedAt: Date;
}
