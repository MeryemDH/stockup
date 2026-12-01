/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */
import { ApiProperty } from '@nestjs/swagger';

/* -------------------------------------------------------------------------- */
/*                             Orders Trend DTO                               */
/* -------------------------------------------------------------------------- */
export class OrdersTrendItemDto {
  @ApiProperty({ type: String }) date!: string;

  @ApiProperty({ type: Number }) orders!: number;
}

export class OrdersTrendResponseDto {
  @ApiProperty({ type: [OrdersTrendItemDto] }) items!: OrdersTrendItemDto[];
}
