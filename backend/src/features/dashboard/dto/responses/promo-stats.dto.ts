/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */
import { ApiProperty } from '@nestjs/swagger';

/* -------------------------------------------------------------------------- */
/*                                    DTOs                                    */
/* -------------------------------------------------------------------------- */

export class PromoStatItemDto {
  @ApiProperty({ type: String }) id!: string;
  @ApiProperty({ type: String }) name!: string;
  @ApiProperty({ type: String }) type!: string;
  @ApiProperty({ type: Number }) discountValue!: number;
  @ApiProperty({ type: Number }) usageCount!: number;
  @ApiProperty({ type: Number }) revenue!: number;
  @ApiProperty({ type: Number }) avgBasketImpact!: number;
}

export class PromoStatsResponseDto {
  @ApiProperty({ type: [PromoStatItemDto] }) items!: PromoStatItemDto[];
}
