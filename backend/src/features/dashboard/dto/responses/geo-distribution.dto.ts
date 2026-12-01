/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */
import { ApiProperty } from '@nestjs/swagger';

/* -------------------------------------------------------------------------- */
/*                                    DTOs                                    */
/* -------------------------------------------------------------------------- */

export class GeoDistributionItemDto {
  @ApiProperty({ type: String }) region!: string;
  @ApiProperty({ type: Number }) count!: number;
  @ApiProperty({ type: Number }) percentage!: number;
}

export class GeoDistributionResponseDto {
  @ApiProperty({ type: [GeoDistributionItemDto] })
  items!: GeoDistributionItemDto[];
}
