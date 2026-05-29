/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */
import { CategoryFormValues } from '@shared/schemas/category-form-values.schema';
import { CategoryNode } from '@features/categories/types';
import { toMultiLang } from '@shared/helpers/convert-to-multiLang.helper';
import { cleanOptional } from './clean-optional.helper';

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
  isPopular: boolean;
  isNew: boolean;
  iconUrl?: string;
  iconCloudinaryId?: string;
};

/* -------------------------------------------------------------------------- */
/*                                Constants                                   */
/* -------------------------------------------------------------------------- */
export const CATEGORY_EMPTY_DEFAULTS: CategoryFormValues = {
  names: { fr: '', en: '', ar: '' },
  descriptions: { fr: '', en: '', ar: '' },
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
export function buildCategoryEditDefaults(
  category: CategoryNode
): CategoryFormValues {
  return {
    names: toMultiLang(category.categoryDisplayName),
    descriptions: toMultiLang(category.description),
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
    displayNameInEn: data.names.en,
    displayNameInAr: data.names.ar,

    descriptionInFr: cleanOptional(data.descriptions.fr ?? ''),
    descriptionInEn: cleanOptional(data.descriptions.en ?? ''),
    descriptionInAr: cleanOptional(data.descriptions.ar ?? ''),

    isActive: data.isActive,
    isPopular: data.isPopular ?? false,
    isNew: data.isNew ?? false,
    iconUrl: data.iconUrl || undefined,
    iconCloudinaryId: data.iconCloudinaryId || undefined
  };
}
