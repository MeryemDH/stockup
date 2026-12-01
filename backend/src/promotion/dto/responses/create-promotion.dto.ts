/* ************************************************************************ */
/*                                Dependencies                              */
/* ************************************************************************ */
import { ApiProperty } from '@nestjs/swagger';
import { DiscountType, PromotionStatus } from 'src/utils/enums';

/* -------------------------------------------------------------------------- */
/*                       Create Promotion Response DTO                        */
/* -------------------------------------------------------------------------- */
export class PromotionProductResponseDto {
  @ApiProperty({})
  id: string;
  @ApiProperty({ description: 'Prix original sans remise' })
  originalPrice: number;

  @ApiProperty({ description: 'Montant de la remise' })
  discountAmount: number;

  @ApiProperty({ description: 'Prix final après remise' })
  finalPrice: number;
}

export class CreatePromotionResponseDto {
  @ApiProperty({})
  id: string;
  @ApiProperty({})
  name: string;
  @ApiProperty({})
  discountType: DiscountType;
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
  products: PromotionProductResponseDto[];
  @ApiProperty({})
  createdAt: Date;
  @ApiProperty({})
  updatedAt: Date;
}
