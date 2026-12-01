/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */
import { ApiProperty } from '@nestjs/swagger';
import { OrderStatus } from 'src/utils/enums';

/* -------------------------------------------------------------------------- */
/*                      Update Order Status Response DTO                      */
/* -------------------------------------------------------------------------- */
export class UpdateOrderStatusResponseDto {
  @ApiProperty() id: string;
  @ApiProperty() orderNumber: string;
  @ApiProperty({ enum: OrderStatus }) status: OrderStatus;
  @ApiProperty() updatedAt: Date;
}
