/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */
import { LanguageCode } from 'src/utils/enums';

/* -------------------------------------------------------------------------- */
/*                         Translatable Flat DTO                              */
/* -------------------------------------------------------------------------- */
export class FlatTranslationInput {
  [LanguageCode.FR]?: string;
  [LanguageCode.EN]?: string;
  [LanguageCode.AR]?: string;
}
