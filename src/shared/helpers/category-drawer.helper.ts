/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */
import { CategoryFormValues } from '@shared/schemas/category-form-values.schema';
import { CategoryNode } from '@features/categories/types';
import { stripHtmlAll } from '@shared/helpers/strip-html-helper';
import { toMultiLang } from '@shared/helpers/convert-to-multiLang.helper';

/* -------------------------------------------------------------------------- */
/*                                Types                                       */
/* -------------------------------------------------------------------------- */
export type CategoryPayload = {
  displayNameInFr: string;
  displayNameInEn: string;
  displayNameInAr: string;
  descriptionInFr?: string;
  descriptionInEn?: string;
  descriptionInAr?: string;
  isActive: boolean;
};

/* -------------------------------------------------------------------------- */
/*                                Constants                                   */
/* -------------------------------------------------------------------------- */
export const CATEGORY_EMPTY_DEFAULTS: CategoryFormValues = {
  names: { fr: '', en: '', ar: '' },
  descriptions: { fr: '', en: '', ar: '' },
  isActive: false
};

/* -------------------------------------------------------------------------- */
/*                                Helpers                                     */
/* -------------------------------------------------------------------------- */

/**
 * Clean HTML and return undefined if empty
 */
function cleanOptional(value: string): string | undefined {
  const cleaned = stripHtmlAll(value)?.trim();
  return cleaned ? cleaned : undefined;
}

/* -------------------------------------------------------------------------- */
/*                                Builders                                    */
/* -------------------------------------------------------------------------- */

export function buildCategoryEditDefaults(
  category: CategoryNode
): CategoryFormValues {
  return {
    names: toMultiLang(category.categoryDisplayName),
    descriptions: toMultiLang(category.description),
    isActive: category.isActive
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
    displayNameInEn: data.names.en,
    displayNameInAr: data.names.ar,

    descriptionInFr: cleanOptional(data.descriptions.fr),
    descriptionInEn: cleanOptional(data.descriptions.en),
    descriptionInAr: cleanOptional(data.descriptions.ar),

    isActive: data.isActive
  };
}
