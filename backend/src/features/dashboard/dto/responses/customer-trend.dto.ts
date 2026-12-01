import { ApiProperty } from '@nestjs/swagger';

export class CustomerTrendItemDto {
  @ApiProperty({ type: String }) date!: string;
  @ApiProperty({ type: Number }) new!: number;
  @ApiProperty({ type: Number }) returning!: number;
}

export class CustomerTrendResponseDto {
  @ApiProperty({ type: [CustomerTrendItemDto] })
  items!: CustomerTrendItemDto[];
}
