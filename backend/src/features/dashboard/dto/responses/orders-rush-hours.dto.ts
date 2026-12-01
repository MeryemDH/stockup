/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */
import { ApiProperty } from '@nestjs/swagger';

/* -------------------------------------------------------------------------- */
/*                                    DTOs                                    */
/* -------------------------------------------------------------------------- */

export class OrdersRushHoursItemDto {
  @ApiProperty({ type: String }) hour!: string;
  @ApiProperty({ type: Number }) orders!: number;
}

export class OrdersRushHoursResponseDto {
  @ApiProperty({ type: [OrdersRushHoursItemDto] })
  items!: OrdersRushHoursItemDto[];
}
