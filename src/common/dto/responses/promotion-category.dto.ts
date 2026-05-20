/* ************************************************************************ */
/*                                Dependencies                              */
/* ************************************************************************ */

import { ApiProperty } from '@nestjs/swagger';
import { LocalizedTextDto } from './localized-text.dto';

/* -------------------------------------------------------------------------- */
/*                         Promotion Category DTO                             */
/* -------------------------------------------------------------------------- */

export class PromotionCategoryDto {
  @ApiProperty({ example: 'clxyz...', description: 'Category ID' })
  id!: string;

  @ApiProperty({
    type: LocalizedTextDto,
    description: 'Nom de la catégorie avec traductions',
  })
  categoryDisplayName!: LocalizedTextDto;
}
