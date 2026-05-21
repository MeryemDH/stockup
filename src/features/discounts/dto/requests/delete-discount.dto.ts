/* ************************************************************************ */
/*                                Dependencies                              */
/* ************************************************************************ */
import { IsArray, IsString, ArrayMinSize } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

/* -------------------------------------------------------------------------- */
/*                           Delete Discounts Body DTO                       */
/* -------------------------------------------------------------------------- */
export class DeleteDiscountsBodyDto {
  @ApiProperty({
    example: ['clx1234abc', 'clx5678def'],
    description: 'List of Discount IDs to delete',
  })
  @IsArray()
  @ArrayMinSize(1)
  @IsString({ each: true })
  discountIds!: string[];
}
