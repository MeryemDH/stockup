/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */
import { Injectable } from '@nestjs/common';
import { DEFAULT_LANGUAGE, FALLBACK_CHAIN } from './types/languages';
import { FlatTranslationInput } from './dto/translatable-flat.dto';
import { LanguageCode } from 'src/utils/enums';
import { DatabaseService } from 'src/database/database.service';

// ─── response Type — format GET exact ──────────────────────────────
export type DisplayNameResponse = {
  id: string;
  originalText: string;
  originalLanguage: { code: LanguageCode };
  translations: Array<{
    id: string;
    text: string;
    language: { code: LanguageCode };
  }>;
};

type RawTranslationKey = {
  id: string;
  translations: Array<{
    id: string;
    text: string;
    language: LanguageCode;
  }>;
};

/* -------------------------------------------------------------------------- */
/*                               I18n Service                                */
/* -------------------------------------------------------------------------- */
@Injectable()
export class I18nService {
  constructor(private readonly prisma: DatabaseService) {}

  /**
   * Extracts plats fields from dto into a FlatTranslationInput.
   * Example: "displayNameInFr" -> { FR: "..." }, "displayNameInEn" -> { EN: "..." }
   *
   * @param dto The record to extract from.
   * @param prefix The prefix to use when extracting the fields.
   * @returns The extracted FlatTranslationInput.
   */
  extractFromFlat(
    dto: Record<string, any>,
    prefix: string,
  ): FlatTranslationInput {
    return {
      [LanguageCode.FR]: dto[`${prefix}InFr`],
      [LanguageCode.AR]: dto[`${prefix}InAr`],
    };
  }

  // ── Creates une TranslationKey with translations ─────────────────
  async createTranslationKey(input: FlatTranslationInput): Promise<string> {
    const entries = this.toEntries(input);
    if (!entries.length) {
      throw new Error('At least one translation is required');
    }

    const key = await this.prisma.translationKey.create({
      data: {
        translations: {
          create: entries,
        },
      },
    });

    return key.id;
  }

  // ── Upsert traductions of an existing TranslationKey ───────────────────

  /**
   * Updates the translations of an existing TranslationKey.
   *
   * @param keyId The id of the TranslationKey to update.
   * @param input The new translations to apply.
   *
   * @returns A promise that resolves when the update is done.
   */
  async updateTranslationKey(
    keyId: string,
    input: FlatTranslationInput,
  ): Promise<void> {
    const entries = this.toEntries(input);

    await Promise.all(
      entries.map((entry) =>
        this.prisma.translation.upsert({
          where: {
            translationKeyId_language: {
              translationKeyId: keyId,
              language: entry.language,
            },
          },
          update: { text: entry.text },
          create: {
            translationKeyId: keyId,
            language: entry.language,
            text: entry.text,
          },
        }),
      ),
    );
  }

  // ── deletes TranslationKey  ───────

  /**
   * Deletes a TranslationKey and its associated translations.
   *
   * @param keyId The id of the TranslationKey to delete.
   *
   * @returns A promise that resolves when the TranslationKey has been deleted.
   */
  async deleteTranslationKey(keyId: string): Promise<void> {
    await this.prisma.translationKey.delete({ where: { id: keyId } });
  }

  // ── Resolve text from TranslationKey ───────────────────────
  resolveText(key: RawTranslationKey | null, lang: LanguageCode): string {
    if (!key?.translations?.length) return '';

    /**
     * Finds the text for the given language code in the TranslationKey.
     *
     * @returns {string | undefined} The text for the given language code if found, otherwise undefined.
     */
    const find = (code: LanguageCode) =>
      key.translations.find((t) => t.language === code)?.text;

    // requested Language  →  fallback chain →  first available translation
    return (
      find(lang) ??
      FALLBACK_CHAIN.filter((c) => c !== lang)
        .map(find)
        .find(Boolean) ??
      key.translations[0]?.text ??
      ''
    );
  }

  // ── Construit la réponse displayName — format GET exact ──────────

  /**
   * Construit la réponse displayName — format GET exact
   *
   * @param key RawTranslationKey | null
   * @returns DisplayNameResponse | null
   *
   * @example
   * const key: RawTranslationKey = { ... };
   * const response = buildDisplayName(key);
   * console.log(response);
   */
  buildDisplayName(
    key: RawTranslationKey | null,
    lang?: LanguageCode,
  ): DisplayNameResponse | null {
    if (!key) return null;
    const targetLang = lang ?? DEFAULT_LANGUAGE;

    const originalText =
      key.translations.find((t) => t.language === targetLang)?.text ??
      key.translations.find((t) => t.language === DEFAULT_LANGUAGE)?.text ?? // ← fallback FR
      key.translations[0]?.text ??
      '';
    return {
      id: String(key.id),
      originalText,
      originalLanguage: { code: targetLang },
      translations: key.translations.map((t) => ({
        id: String(t.id),
        text: t.text,
        language: { code: t.language },
      })),
    };
  }

  buildDisplayNameStrict(
    key: RawTranslationKey | null,
    lang: LanguageCode,
  ): DisplayNameResponse | null {
    if (!key) return null;
    const translation = key.translations.find((t) => t.language === lang);
    if (!translation) return null;
    return {
      id: String(key.id),
      originalText: translation.text,
      originalLanguage: { code: lang },
      translations: key.translations.map((t) => ({
        id: String(t.id),
        text: t.text,
        language: { code: t.language },
      })),
    };
  }

  /**
   * Returns the include object for TranslationKey.
   *
   * @example
   * const include = service.translationInclude();
   * const key = await service.prisma.translationKey.findFirst({
   *   include,
   * });
   *
   * @returns {Prisma.TranslationKeyInclude} include object
   */
  get translationInclude() {
    return {
      translations: {
        orderBy: { language: 'asc' as const },
      },
    };
  }

  /**
   * Transform a FlatTranslationInput into an array of objects containing
   * a language code and a text.
   *
   * @param input FlatTranslationInput to transform
   * @returns Array of objects containing language code and text
   */
  private toEntries(input: FlatTranslationInput) {
    return (Object.entries(input) as [LanguageCode, string | undefined][])
      .filter(([, text]) => text !== undefined && text.trim() !== '')
      .map(([language, text]) => ({
        language,
        text: text as string,
      }));
  }
}
