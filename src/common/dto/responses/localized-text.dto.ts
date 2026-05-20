/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */
import { ApiProperty } from '@nestjs/swagger';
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
  code!: LanguageCode;
}

/* -------------------------------------------------------------------------- */
/*                         Localized Text DTO                                 */
/* -------------------------------------------------------------------------- */

export class TranslationItemDto {
  @ApiProperty({
    example: 'uuid-translation-id',
    description: 'Identifiant unique de la traduction',
  })
  id!: string;

  @ApiProperty({
    example: 'Électronique',
    description: 'Texte traduit',
  })
  text!: string;

  @ApiProperty({
    type: LanguageDto,
    description: 'Langue de la traduction',
  })
  language!: LanguageDto;
}
export class LocalizedTextDto {
  @ApiProperty({
    example: 'uuid-localized-text-id',
    description: 'Identifiant du texte localisé',
  })
  id!: string;

  @ApiProperty({
    example: 'Electronics',
    description: 'Texte original',
  })
  originalText!: string;

  @ApiProperty({
    type: LanguageDto,
    description: 'Langue originale',
  })
  originalLanguage!: LanguageDto;

  @ApiProperty({
    type: [TranslationItemDto],
    description: 'Liste des traductions disponibles',
  })
  translations!: TranslationItemDto[];
}
