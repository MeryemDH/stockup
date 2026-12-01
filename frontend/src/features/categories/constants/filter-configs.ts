/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */
import { FilterConfig } from '@shared/components/ui/filter-bar';
import { useTranslation } from 'react-i18next';

/* -------------------------------------------------------------------------- */
/*                                  Filter configs                            */
/* -------------------------------------------------------------------------- */
export const useCategoryFilterConfigs = (
  categoryOptions: { label: string; value: string }[] = []
): FilterConfig[] => {
  const { i18n } = useTranslation();

  const filterConfigs: FilterConfig[] = [
    {
      key: 'name',
      label: i18n.t('categories.name'),
      type: 'select',
      options: categoryOptions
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
      key: 'isPopular',
      label: i18n.t('common.popularTitle'),
      type: 'select',
      options: [
        { label: i18n.t('filters.popular'), value: 'true' },
        { label: i18n.t('filters.notPopular'), value: 'false' }
      ]
    }
  ];

  return filterConfigs;
};
