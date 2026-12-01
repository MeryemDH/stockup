/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */

import { LanguageCodeEnum } from "@shared/enums/language-code";

// Enums

/* ---------------------------------------------------------------------------*/
/*                                   Types                                    */
/* -------------------------------------------------------------------------- */
type language = {
  id: string;
  name: string;
  code: LanguageCodeEnum;
};

type Translation = {
  id: string;
  text: string;
  language: {
    code: LanguageCodeEnum;
  };
};

type localizedText = {
  id: string;
  originalText: string;
  originalLanguage: {
    code: LanguageCodeEnum;
  };
  translations: Translation[];
};

export type { language, localizedText };
