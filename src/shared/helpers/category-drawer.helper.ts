/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */
import { CategoryFormValues } from '@shared/schemas/category-form-values.schema';
import { CategoryNode } from '@features/categories/types';
import { toMultiLang } from '@shared/helpers/convert-to-multiLang.helper';
import { stripHtmlAll } from './strip-html-helper';
import type { localizedText } from '@shared/types/translation';

/* -------------------------------------------------------------------------- */
/*                                Types                                       */
/* -------------------------------------------------------------------------- */
export type CategoryPayload = {
  displayNameInFr: string;
  displayNameInAr: string;
  descriptionInFr?: string;
  descriptionInAr?: string;
  isActive: boolean;
  isPopular: boolean;
  isNew: boolean;
  iconUrl?: string;
  iconCloudinaryId?: string;
};

/* -------------------------------------------------------------------------- */
/*                                Constants                                   */
/* -------------------------------------------------------------------------- */
export const CATEGORY_EMPTY_DEFAULTS: CategoryFormValues = {
  names: { fr: '', ar: '' },
  descriptions: { fr: '', ar: '' },
  isActive: false,
  isPopular: false,
  isNew: false,
  iconUrl: undefined,
  iconCloudinaryId: undefined
};

/* -------------------------------------------------------------------------- */
/*                                Helpers                                     */
/* -------------------------------------------------------------------------- */


/**
 * Builds a category edit defaults from a CategoryNode object.
 *
 * This function takes a CategoryNode object and returns a CategoryFormValues
 * object with the following properties:
 * - names: the multi-lingual display name of the category
 * - descriptions: the multi-lingual description of the category
 * - isActive: the active status of the category
 *
 * @param category - the CategoryNode object to build the defaults from
 * @returns a CategoryFormValues object
 */
function translationsToMultiLang(text: localizedText | null | undefined) {
  const result = { fr: '', ar: '' };
  if (!text) return result;
  for (const t of text.translations ?? []) {
    const code = t.language?.code?.toLowerCase();
    if (code === 'fr' || code === 'ar') {
      result[code as 'fr' | 'ar'] = t.text;
    }
  }
  return result;
}

export function buildCategoryEditDefaults(
  category: CategoryNode
): CategoryFormValues {
  const names = toMultiLang(category.categoryDisplayName);
  const descriptions = translationsToMultiLang(category.description);
  return {
    names: { fr: names.fr ?? '', ar: names.ar ?? '' },
    descriptions: { fr: descriptions.fr ?? '', ar: descriptions.ar ?? '' },
    isActive: category.isActive,
    isPopular: category.isPopular,
    isNew: category.isNew,
    iconUrl: category.iconUrl ?? undefined,
    iconCloudinaryId: category.iconCloudinaryId ?? undefined
  };
}

/**
 * Builds a category payload from a CategoryFormValues object.
 *
 * This function takes a CategoryFormValues object and returns a CategoryPayload
 * object with the following properties:
 * - displayNameInFr: the french display name of the category
 * - displayNameInEn: the english display name of the category
 * - displayNameInAr: the arabic display name of the category
 * - descriptionInFr: the french description of the category (cleaned from HTML)
 * - descriptionInEn: the english description of the category (cleaned from HTML)
 * - descriptionInAr: the arabic description of the category (cleaned from HTML)
 * - isActive: the active status of the category
 *
 * @param data - the CategoryFormValues object to build the payload from
 * @returns a CategoryPayload object
 */
export function buildCategoryPayload(
  data: CategoryFormValues
): CategoryPayload {
  return {
    displayNameInFr: data.names.fr,
    displayNameInAr: data.names.ar,

    descriptionInFr: stripHtmlAll(data.descriptions.fr ?? '').trim(),
    descriptionInAr: stripHtmlAll(data.descriptions.ar ?? '').trim(),

    isActive: data.isActive,
    isPopular: data.isPopular ?? false,
    isNew: data.isNew ?? false,
    iconUrl: data.iconUrl || undefined,
    iconCloudinaryId: data.iconCloudinaryId || undefined
  };
}
