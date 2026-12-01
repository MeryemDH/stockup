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
  descriptionInFr: string;
  descriptionInEn: string;
  descriptionInAr: string;
  isActive: boolean;
};


export const CATEGORY_EMPTY_DEFAULTS: CategoryFormValues = {
  names: { fr: '', en: '', ar: '' },
  descriptions: { fr: '', en: '', ar: '' },
  isActive: false
};

/**
 * Builds the default values for a category edit form
 * based on the provided category node.
 * 
 * @param {CategoryNode} category - The category node to build the defaults from.
 * @returns {CategoryFormValues} - The default values for the category edit form.
 */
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
 * Builds a category payload from the provided category form values.
 * 
 * @param {CategoryFormValues} data - The category form values to build the payload from.
 * @returns {CategoryPayload} - The category payload.
 */

export function buildCategoryPayload(
  data: CategoryFormValues
): CategoryPayload {
  return {
    displayNameInFr: data.names.fr,
    displayNameInEn: data.names.en,
    displayNameInAr: data.names.ar,
    descriptionInFr: stripHtmlAll(data.descriptions.fr),
    descriptionInEn: stripHtmlAll(data.descriptions.en),
    descriptionInAr: stripHtmlAll(data.descriptions.ar),
    isActive: data.isActive
  };
}
