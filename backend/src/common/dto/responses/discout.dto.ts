/* ************************************************************************ */
/*                                Dependencies                              */
/* ************************************************************************ */

import { ApiProperty } from '@nestjs/swagger';
import { DiscountType } from 'src/utils/enums';

/* -------------------------------------------------------------------------- */
/*                                Discount DTO                               */
/* -------------------------------------------------------------------------- */
export class DiscountProductDto {
  @ApiProperty({
    description: 'Type de remise (pourcentage ou montant fixe)',
    enum: DiscountType,
    nullable: true,
  })
  discountType!: string | null;

  @ApiProperty({
    description: 'Valeur de la remise (pourcentage ou montant fixe)',
    nullable: true,
    type: Number,
  })
  discountValue!: number | null;

  @ApiProperty({ description: 'Prix original sans remise' })
  originalPrice!: number;

  @ApiProperty({ description: 'Montant de la remise' })
  discountAmount!: number;

  @ApiProperty({ description: 'Prix final après remise' })
  finalPrice!: number;
}
