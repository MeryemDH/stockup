/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */

import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { LocalizedTextDto } from 'src/common/dto/responses/localized-text.dto';

/* -------------------------------------------------------------------------- */
/*                   Get Category Details Response DTO                        */
/* -------------------------------------------------------------------------- */

export class GetCategoryDetailsResponseDto {
  @ApiProperty({
    example: 'uuid-category-id',
    description: 'Identifiant de la catégorie',
  })
  id!: string;

  @ApiProperty({
    example: 'uuid-display-name-id',
    description: 'ID du nom affiché (i18n)',
  })
  displayNameId!: string;

  @ApiPropertyOptional({
    example: 'uuid-description-id',
    description: 'ID de la description (i18n)',
  })
  descriptionId?: string;

  @ApiProperty({
    example: true,
    description: 'Indique si la catégorie est active',
  })
  isActive!: boolean;

  @ApiProperty({
    example: true,
    description: 'Indique si la catégorie est populaire',
  })
  isPopular!: boolean;

  @ApiProperty({
    example: false,
    description: 'Indique si la catégorie est marquée comme nouvelle',
  })
  isNew!: boolean;

  @ApiProperty({
    example: '2026-01-01T10:00:00.000Z',
    description: 'Date de création',
  })
  createdAt!: Date;

  @ApiProperty({
    example: '2026-01-02T10:00:00.000Z',
    description: 'Date de mise à jour',
  })
  updatedAt!: Date;

  @ApiProperty({
    type: LocalizedTextDto,
    description: 'Nom de la catégorie avec traductions',
  })
  categoryDisplayName!: LocalizedTextDto;

  @ApiPropertyOptional({
    type: LocalizedTextDto,
    description: 'Description avec traductions',
  })
  description?: LocalizedTextDto;

  @ApiPropertyOptional({
    example: 'https://res.cloudinary.com/demo/image/upload/icon.png',
    description: "URL de l'icône de la catégorie",
    nullable: true,
  })
  iconUrl?: string | null;

  @ApiPropertyOptional({
    example: 'categories/abc123',
    description: "Cloudinary public_id de l'icône",
    nullable: true,
  })
  iconCloudinaryId?: string | null;

  @ApiPropertyOptional({
    example: 12,
    description: 'Nombre de produits associés à cette catégorie',
  })
  productsCount?: number;
}
