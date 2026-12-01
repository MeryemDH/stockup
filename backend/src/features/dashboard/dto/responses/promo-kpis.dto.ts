/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */
import { ApiProperty } from '@nestjs/swagger';

/* -------------------------------------------------------------------------- */
/*                                    DTOs                                    */
/* -------------------------------------------------------------------------- */

export class PromoKpisDto {
  @ApiProperty({ type: Number }) totalUsage!: number;
  @ApiProperty({ type: Number }) totalRevenue!: number;
  @ApiProperty({ type: Number }) activePromos!: number;
}
