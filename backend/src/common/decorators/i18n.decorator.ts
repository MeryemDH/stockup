/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */
import { createParamDecorator, ExecutionContext } from '@nestjs/common';
import { LanguageCode } from 'src/utils/enums';
import {
  DEFAULT_LANGUAGE,
  SUPPORTED_LANGUAGES,
} from '../modules/i18n/types/languages';

/* -------------------------------------------------------------------------- */
/*                            Current Language Decorator                      */
/* -------------------------------------------------------------------------- */

export const CurrentLang = createParamDecorator(
  (_: unknown, ctx: ExecutionContext): LanguageCode => {
    const req = ctx.switchToHttp().getRequest();

    const fromQuery = req.query?.lang?.toUpperCase();
    const fromHeader = req.headers['accept-language']
      ?.split(',')[0]
      ?.split('-')[0]
      ?.toUpperCase();

    const candidate = fromQuery ?? fromHeader;

    return SUPPORTED_LANGUAGES.includes(candidate as LanguageCode)
      ? (candidate as LanguageCode)
      : DEFAULT_LANGUAGE;
  },
);
