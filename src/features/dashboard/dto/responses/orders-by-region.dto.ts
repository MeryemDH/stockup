/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */
import { ApiProperty } from '@nestjs/swagger';

/* -------------------------------------------------------------------------- */
/*                                    DTOs                                    */
/* -------------------------------------------------------------------------- */

export class OrdersByRegionItemDto {
  @ApiProperty({ type: String }) region!: string;
  @ApiProperty({ type: Number }) orders!: number;
}

export class OrdersByRegionResponseDto {
  @ApiProperty({ type: [OrdersByRegionItemDto] })
  items!: OrdersByRegionItemDto[];
}
