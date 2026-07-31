/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */
import { ApiProperty } from '@nestjs/swagger';

/* -------------------------------------------------------------------------- */
/*                            Orders By Status DTO                            */
/* -------------------------------------------------------------------------- */
export class OrdersByStatusItemDto {
  @ApiProperty({ type: String }) status!: string;

  @ApiProperty({ type: Number }) count!: number;
}

export class OrdersByStatusResponseDto {
  @ApiProperty({ type: [OrdersByStatusItemDto] })
  items!: OrdersByStatusItemDto[];
}
