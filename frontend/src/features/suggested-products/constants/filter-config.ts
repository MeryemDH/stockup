import { useTranslation } from 'react-i18next';
import { FilterConfig } from '@shared/components/ui/filter-bar';

export const useSuggestedProductsFilterConfigs = (): FilterConfig[] => {
  const { i18n } = useTranslation();

  return [
    {
      key: 'search',
      label: i18n.t('common.search'),
      type: 'search',
      placeholder: i18n.t('suggestedProducts.searchPlaceholder')
    }
  ];
};
