/************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */

import { ApiProperty } from '@nestjs/swagger';
import { ArrayMinSize, IsArray, IsString } from 'class-validator';
import { VALIDATION_MESSAGES } from 'src/utils/constants';

/* -------------------------------------------------------------------------- */
/*                             Delete Categories DTO                            */
/* -------------------------------------------------------------------------- */

export class DeleteCategoriesBodyDto {
  @ApiProperty({
    description: 'Array of category IDs to delete',
    example: ['string'],
  })
  @IsArray({ message: VALIDATION_MESSAGES.category.categoryIds.array })
  @ArrayMinSize(1, {
    message: VALIDATION_MESSAGES.category.categoryIds.minSize,
  })
  @IsString({
    each: true,
    message: VALIDATION_MESSAGES.category.categoryIds.string,
  })
  categoryIds!: string[];
}
