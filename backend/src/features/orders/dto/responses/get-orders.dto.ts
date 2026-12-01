/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { MobilePageInfoDto } from 'src/common/dto/responses/get-mobile-cursor-pagination.dto';
import { PaginatedResponseDto } from 'src/common/dto/responses/paginated-response.dto';
import { OrderStatus } from 'src/utils/enums';
import { OrderItemResponseDto, OrderSummaryDto } from './create-order.dto';

/* -------------------------------------------------------------------------- */
/*                          Order Card DTO (mobile list item)                 */
/* -------------------------------------------------------------------------- */
export class OrderCardDto {
  @ApiProperty() id!: string;
  @ApiProperty({ example: '#ORD-2026-001' }) orderNumber!: string;
  @ApiProperty({ enum: OrderStatus }) status!: OrderStatus;
  @ApiProperty() createdAt!: Date;
}

/* -------------------------------------------------------------------------- */
/*                        Get My Orders Response DTO (mobile)                 */
/* -------------------------------------------------------------------------- */
export class GetMyOrdersResponseDto {
  @ApiProperty({ type: MobilePageInfoDto }) pageInfo!: MobilePageInfoDto;
  @ApiProperty({ type: [OrderCardDto] }) nodes!: OrderCardDto[];
}

/* -------------------------------------------------------------------------- */
/*                     Paginated Order Items DTO (mobile)                     */
/* -------------------------------------------------------------------------- */
export class OrderItemsPageDto {
  @ApiProperty({ type: MobilePageInfoDto }) pageInfo!: MobilePageInfoDto;
  @ApiProperty({ type: [OrderItemResponseDto] }) nodes!: OrderItemResponseDto[];
}

/* -------------------------------------------------------------------------- */
/*                        Get My Order Detail Response DTO (mobile)           */
/* -------------------------------------------------------------------------- */
export class GetMyOrderResponseDto {
  @ApiProperty() id!: string;
  @ApiProperty({ example: '#ORD-2026-001' }) orderNumber!: string;
  @ApiProperty({ enum: OrderStatus }) status!: OrderStatus;
  @ApiPropertyOptional({ nullable: true, type: 'string' }) internalNote!:
    | string
    | null;
  @ApiProperty({ type: OrderSummaryDto }) summary!: OrderSummaryDto;
  @ApiProperty({ type: OrderItemsPageDto }) items!: OrderItemsPageDto;
  @ApiProperty() createdAt!: Date;
  @ApiProperty() updatedAt!: Date;
}

/* -------------------------------------------------------------------------- */
/*                       Order Status Response DTO (mobile)                  */
/* -------------------------------------------------------------------------- */
export class OrderStatusHistoryEntryDto {
  @ApiProperty({ enum: OrderStatus }) status!: OrderStatus;
  @ApiProperty() createdAt!: Date;
}

export class OrderStatusResponseDto {
  @ApiProperty({ example: '#ORD-2026-001' }) orderNumber!: string;
  @ApiProperty({ enum: OrderStatus }) status!: OrderStatus;
  @ApiProperty() updatedAt!: Date;
  @ApiProperty({ type: [OrderStatusHistoryEntryDto] })
  history!: OrderStatusHistoryEntryDto[];
}

/* -------------------------------------------------------------------------- */
/*                        Dashboard Order Card DTO                            */
/* -------------------------------------------------------------------------- */
export class DashboardOrderCardDto {
  @ApiProperty() id!: string;
  @ApiProperty({ example: '#ORD-2026-001' }) orderNumber!: string;
  @ApiProperty({ enum: OrderStatus }) status!: OrderStatus;
  @ApiProperty() totalAmount!: number;
  @ApiProperty() itemCount!: number;
  @ApiProperty() username!: string;
  @ApiPropertyOptional({ nullable: true, type: 'string' }) internalNote!:
    | string
    | null;
  @ApiProperty() createdAt!: Date;
}

/* -------------------------------------------------------------------------- */
/*                     Get All Orders Response DTO (dashboard)                */
/* -------------------------------------------------------------------------- */
export class GetOrdersDashboardResponseDto extends PaginatedResponseDto<DashboardOrderCardDto> {
  @ApiProperty({ type: [DashboardOrderCardDto] })
  declare nodes: DashboardOrderCardDto[];
}

/* -------------------------------------------------------------------------- */
/*                     Get One Order Response DTO (dashboard)                 */
/* -------------------------------------------------------------------------- */
export class DashboardOrderCustomerDto {
  @ApiProperty() id!: string;
  @ApiProperty() username!: string;
  @ApiProperty() phoneNumber!: string;
  @ApiProperty() isVerified!: boolean;
  @ApiProperty() userImageUrl!: string;
  @ApiProperty({ type: 'string', nullable: true }) shopName!: string | null;
  @ApiProperty({ type: 'string', nullable: true }) address!: string | null;
  @ApiProperty({ type: 'string', nullable: true }) mapsUrl!: string | null;
  @ApiProperty({ type: 'string', nullable: true }) city!: string | null;
  @ApiProperty({ type: 'string', nullable: true }) postalCode!: string | null;
}

export class GetOrderDashboardResponseDto {
  @ApiProperty() id!: string;
  @ApiProperty({ example: '#ORD-2026-001' }) orderNumber!: string;
  @ApiProperty({ enum: OrderStatus }) status!: OrderStatus;
  @ApiPropertyOptional({ nullable: true, type: 'string' }) internalNote!:
    | string
    | null;
  @ApiProperty({ type: [OrderItemResponseDto] }) items!: OrderItemResponseDto[];
  @ApiProperty({ type: OrderSummaryDto }) summary!: OrderSummaryDto;
  @ApiProperty({ type: DashboardOrderCustomerDto })
  customer!: DashboardOrderCustomerDto;
  @ApiProperty() createdAt!: Date;
  @ApiProperty() updatedAt!: Date;
}
