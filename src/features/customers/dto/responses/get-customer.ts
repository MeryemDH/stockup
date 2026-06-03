/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { AccountStatus, OrderStatus } from 'src/utils/enums';
import { ProfileResponseDto } from '../../../../common/dto/responses/profile.response';
import { PaginatedResponseDto } from 'src/common/dto/responses/paginated-response.dto';

/* -------------------------------------------------------------------------- */
/*                       Customer Order Summary DTO                           */
/* -------------------------------------------------------------------------- */
export class CustomerOrderSummaryDto {
  @ApiProperty() id!: string;
  @ApiProperty({ example: '#ORD-2026-001' }) orderNumber!: string;
  @ApiProperty({ enum: OrderStatus }) status!: OrderStatus;
  @ApiProperty() totalAmount!: number;
  @ApiProperty() createdAt!: Date;
}

export class GetCustomerOrdersResponseDto extends PaginatedResponseDto<CustomerOrderSummaryDto> {
  @ApiProperty({ type: [CustomerOrderSummaryDto] })
  declare nodes: CustomerOrderSummaryDto[];
}

/* -------------------------------------------------------------------------- */
/*                         Get Customer Response DTO                          */
/* -------------------------------------------------------------------------- */
export class CustomerResponseDto {
  @ApiProperty()
  id!: string;

  @ApiProperty()
  username!: string;

  @ApiProperty()
  email!: string;

  @ApiProperty()
  isVerified!: boolean;

  @ApiProperty()
  accountStatus!: AccountStatus;

  @ApiPropertyOptional({ type: ProfileResponseDto })
  profile?: ProfileResponseDto | null;

  @ApiProperty()
  orderCount!: number;

  @ApiProperty()
  createdAt!: Date;

  @ApiProperty()
  updatedAt!: Date;
}
