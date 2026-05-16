/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */
import { CategoryNode } from '@features/categories/types';
import { getLocalizedText } from '@shared/helpers/translate-to-local-language';

/**
 * Builds a delete category meta object.
 *
 * The meta object contains information about the category name and whether it is blocked from deletion due to linked products.
 *
 * @param category - the category node to build the meta object from, or null if there is no category
 * @param language - the language code to use when building the meta object
 * @param t - the translation function to use when building the meta object
 *
 * @returns the built delete category meta object
 */
export function buildDeleteCategoryMeta(
  category: CategoryNode | null,
  language: string,
  t: (key: string) => string
) {
  if (!category) {
    return { name: undefined, blockedBy: undefined };
  }

  const name =
    getLocalizedText({
      text: category.categoryDisplayName,
      language
    }) ?? String(category.categoryDisplayName);

  const blockedBy =
    (category.productsCount ?? 0) > 0
      ? {
          count: category.productsCount!,
          label: t('categories.linkedProducts'),
          hint: t('categories.moveFirst')
        }
      : undefined;

  return { name, blockedBy };
}
