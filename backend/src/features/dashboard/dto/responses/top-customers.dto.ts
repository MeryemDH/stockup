/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */
import { ApiProperty } from '@nestjs/swagger';

/* -------------------------------------------------------------------------- */
/*                                    DTOs                                    */
/* -------------------------------------------------------------------------- */

export class TopCustomerItemDto {
  @ApiProperty({ type: String }) id!: string;
  @ApiProperty({ type: String }) username!: string;
  @ApiProperty({ type: String, nullable: true }) shopName!: string | null;
  @ApiProperty({ type: String, nullable: true }) userImageUrl!: string | null;
  @ApiProperty({ type: Boolean }) isVerified!: boolean;
  @ApiProperty({ type: Number }) revenue!: number;
  @ApiProperty({ type: Number }) orders!: number;
}

export class TopCustomersResponseDto {
  @ApiProperty({ type: [TopCustomerItemDto] }) items!: TopCustomerItemDto[];
}
