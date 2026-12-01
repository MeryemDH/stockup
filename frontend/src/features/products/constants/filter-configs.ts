/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */
import { FilterConfig } from '@shared/components/ui/filter-bar';
import { useTranslation } from 'react-i18next';
import { useMemo } from 'react';
import { getLocalizedText } from '@shared/helpers/translate-to-local-language';
import { useGetCategories } from '@features/categories/api/get-categories';

/* -------------------------------------------------------------------------- */
/*                                  Filter configs                            */
/* -------------------------------------------------------------------------- */
export const useProductsFilterConfigs = (
): FilterConfig[] => {
  const { i18n } = useTranslation();
  
/***********************************Hooks*************************************** */
  const { data: categories } = useGetCategories({
    queryParamsInput: { limit: 1000, page: 1 },
  });
  const categoryOptions = useMemo(
    () =>
      (categories?.data.nodes ?? []).map((c) => {
        const localizedName = getLocalizedText({
          text: c.categoryDisplayName,
          language: i18n.language
        });
        const categoryName =
          c.categoryDisplayName?.originalText?.trim() || localizedName;
        return {
          value: categoryName,
          label: localizedName
        };
      }),
    [categories, i18n.language]
  );

  const filterConfigs: FilterConfig[] = [
    {
      key: 'search',
      label: i18n.t('common.search'),
      type: 'search',
      placeholder: i18n.t('filters.search')
    },
    {
      key: 'stockStatus',
      label: i18n.t('products.stock'),
      type: 'select',
      options: [
        { label: i18n.t('filters.stockStatus.inStock'), value: 'IN_STOCK' },
        { label: i18n.t('filters.stockStatus.lowStock'), value: 'LOW_STOCK' },
        { label: i18n.t('filters.stockStatus.outOfStock'), value: 'OUT_OF_STOCK' }
      ]
    },
    {
      key: 'isActive',
      label: i18n.t('common.status'),
      type: 'select',
      options: [
        { label: i18n.t('filters.active'), value: 'true' },
        { label: i18n.t('filters.inactive'), value: 'false' }
      ]
    },
    {
      key: 'category',
      label: i18n.t('categories.title'),
      type: 'select',
      options: categoryOptions
    }
  ];
  return filterConfigs;
};
