/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */
import { ApiProperty } from '@nestjs/swagger';

/* -------------------------------------------------------------------------- */
/*                                    DTOs                                    */
/* -------------------------------------------------------------------------- */

export class InactiveCustomerItemDto {
  @ApiProperty({ type: String }) id!: string;
  @ApiProperty({ type: String }) username!: string;
  @ApiProperty({ type: String, nullable: true }) shopName!: string | null;
  @ApiProperty({ type: String, nullable: true }) userImageUrl!: string | null;
  @ApiProperty({ type: Boolean }) isVerified!: boolean;
  @ApiProperty({ type: String }) lastOrderDate!: string;
  @ApiProperty({ type: Number }) totalRevenue!: number;
}

export class InactiveCustomersResponseDto {
  @ApiProperty({ type: [InactiveCustomerItemDto] })
  items!: InactiveCustomerItemDto[];
}
