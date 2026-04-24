/* ************************************************************************ */
/*                                Dependencies                              */
/* ************************************************************************ */
import { IsArray, IsString, ArrayMinSize } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

/* -------------------------------------------------------------------------- */
/*                           Delete Promotions Body DTO                       */
/* -------------------------------------------------------------------------- */
export class DeletePromotionsBodyDto {
  @ApiProperty({
    example: ['clx1234abc', 'clx5678def'],
    description: 'List of promotion IDs to delete',
  })
  @IsArray()
  @ArrayMinSize(1)
  @IsString({ each: true })
  promotionIds: string[];
}
