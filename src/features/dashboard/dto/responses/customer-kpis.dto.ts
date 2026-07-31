/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */
import { ApiProperty } from '@nestjs/swagger';

/* -------------------------------------------------------------------------- */
/*                                    DTO                                     */
/* -------------------------------------------------------------------------- */

export class CustomerKpisDto {
  @ApiProperty({ type: Number }) newCustomers!: number;
  @ApiProperty({ type: Number }) newGrowth!: number;
  @ApiProperty({ type: Number }) returningCustomers!: number;
  @ApiProperty({ type: Number }) returningGrowth!: number;
  @ApiProperty({ type: Number }) inactiveCustomers!: number;
  @ApiProperty({ type: Number }) inactiveGrowth!: number;
}
