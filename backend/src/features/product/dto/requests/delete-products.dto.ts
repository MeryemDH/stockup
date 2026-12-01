/************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */

import { ApiProperty } from '@nestjs/swagger';
import { ArrayMinSize, IsArray, IsString } from 'class-validator';
import { VALIDATION_MESSAGES } from 'src/utils/constants';

/* -------------------------------------------------------------------------- */
/*                             Delete Products DTO                            */
/* -------------------------------------------------------------------------- */

export class DeleteProductsBodyDto {
  @ApiProperty({
    description: 'Array of product IDs to delete',
    example: ['string'],
  })
  @IsArray({ message: VALIDATION_MESSAGES.product.productIds.array })
  @ArrayMinSize(1, {
    message: VALIDATION_MESSAGES.product.productIds.minSize,
  })
  @IsString({
    each: true,
    message: VALIDATION_MESSAGES.product.productIds.string,
  })
  productIds!: string[];
}
