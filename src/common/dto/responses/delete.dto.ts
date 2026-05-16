/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */
<<<<<<<< HEAD:src/common/dto/responses/delete.dto.ts
import { ApiProperty } from '@nestjs/swagger';

/* -------------------------------------------------------------------------- */
/*                           Delete  Response DTO                            */
/* -------------------------------------------------------------------------- */

export class DeleteResponseDto {
  @ApiProperty({})
  deletedCount: number;
========
import { LanguageCode } from 'src/utils/enums';

/* -------------------------------------------------------------------------- */
/*                         Translatable Flat DTO                              */
/* -------------------------------------------------------------------------- */
export class FlatTranslationInput {
  [LanguageCode.FR]?: string;
  [LanguageCode.EN]?: string;
  [LanguageCode.AR]?: string;
>>>>>>>> origin/main:src/common/modules/i18n/dto/translatable-flat.dto.ts
}
