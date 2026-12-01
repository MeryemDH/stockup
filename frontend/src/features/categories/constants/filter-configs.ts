/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */
import { FilterConfig } from '@shared/components/ui/filter-bar';
import { useTranslation } from 'react-i18next';

/* -------------------------------------------------------------------------- */
/*                                  Filter configs                            */
/* -------------------------------------------------------------------------- */
export const useCategoryFilterConfigs = (): FilterConfig[] => {
  const { i18n } = useTranslation();

  const filterConfigs: FilterConfig[] = [
    {
      key: 'search',
      label: i18n.t('common.search'),
      type: 'search',
      placeholder: i18n.t('filters.search')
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
    },
    {
      key: 'isNew',
      label: i18n.t('filters.new'),
      type: 'select',
      options: [
        { label: i18n.t('filters.isNew'), value: 'true' },
        { label: i18n.t('filters.notNew'), value: 'false' }
      ]
    }
  ];

  return filterConfigs;
};
