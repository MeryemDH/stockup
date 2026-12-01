/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */

import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { LanguageCode } from '@prisma/client';

/* -------------------------------------------------------------------------- */
/*                         Translation Item DTO                               */
/* -------------------------------------------------------------------------- */
export class LanguageDto {
  @ApiProperty({
    enum: LanguageCode,
    example: LanguageCode.FR,
    description: 'Code de la langue (enum)',
  })
  code: LanguageCode;
}

/* -------------------------------------------------------------------------- */
/*                         Localized Text DTO                                 */
/* -------------------------------------------------------------------------- */

export class TranslationItemDto {
  @ApiProperty({
    example: 'uuid-translation-id',
    description: 'Identifiant unique de la traduction',
  })
  id: string;

  @ApiProperty({
    example: 'Électronique',
    description: 'Texte traduit',
  })
  text: string;

  @ApiProperty({
    type: LanguageDto,
    description: 'Langue de la traduction',
  })
  language: LanguageDto;
}
export class LocalizedTextDto {
  @ApiProperty({
    example: 'uuid-localized-text-id',
    description: 'Identifiant du texte localisé',
  })
  id: string;

  @ApiProperty({
    example: 'Electronics',
    description: 'Texte original',
  })
  originalText: string;

  @ApiProperty({
    type: LanguageDto,
    description: 'Langue originale',
  })
  originalLanguage: LanguageDto;

  @ApiProperty({
    type: [TranslationItemDto],
    description: 'Liste des traductions disponibles',
  })
  translations: TranslationItemDto[];
}

/* -------------------------------------------------------------------------- */
/*                   Get Category Details Response DTO                        */
/* -------------------------------------------------------------------------- */

export class GetCategoryDetailsResponseDto {
  @ApiProperty({
    example: 'uuid-category-id',
    description: 'Identifiant de la catégorie',
  })
  id: string;

  @ApiProperty({
    example: 'uuid-display-name-id',
    description: 'ID du nom affiché (i18n)',
  })
  displayNameId: string;

  @ApiPropertyOptional({
    example: 'uuid-description-id',
    description: 'ID de la description (i18n)',
  })
  descriptionId?: string;

  @ApiProperty({
    example: true,
    description: 'Indique si la catégorie est active',
  })
  isActive: boolean;

  @ApiProperty({
    example: '2026-01-01T10:00:00.000Z',
    description: 'Date de création',
  })
  createdAt: Date;

  @ApiProperty({
    example: '2026-01-02T10:00:00.000Z',
    description: 'Date de mise à jour',
  })
  updatedAt: Date;

  @ApiProperty({
    type: LocalizedTextDto,
    description: 'Nom de la catégorie avec traductions',
  })
  categoryDisplayName: LocalizedTextDto;

  @ApiPropertyOptional({
    type: LocalizedTextDto,
    description: 'Description avec traductions',
  })
  description?: LocalizedTextDto;

  @ApiPropertyOptional({
    example: 12,
    description: 'Nombre de produits associés à cette catégorie',
  })
  productsCount?: number;
}
