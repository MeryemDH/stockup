/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */
import { LanguageCode } from 'src/utils/enums';

/* ************************************************************************** */
/*                                Types                                      */
/* ************************************************************************** */
const SUPPORTED_LANGUAGES = Object.values(LanguageCode);
const DEFAULT_LANGUAGE = LanguageCode.FR;
const FALLBACK_CHAIN: LanguageCode[] = [
  LanguageCode.FR,
  LanguageCode.EN,
  LanguageCode.AR,
];

const RTL_LANGUAGES: LanguageCode[] = [LanguageCode.AR];
const isRTL = (lang: LanguageCode): boolean => RTL_LANGUAGES.includes(lang);

export { SUPPORTED_LANGUAGES, DEFAULT_LANGUAGE, FALLBACK_CHAIN, isRTL };
