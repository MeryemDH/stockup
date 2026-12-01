/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */
import { FilterConfig } from '@shared/components/ui/filter-bar';
import { useTranslation } from 'react-i18next';

/* -------------------------------------------------------------------------- */
/*                                  Filter configs                            */
/* -------------------------------------------------------------------------- */
export const useDiscountFilterConfigs = (
): FilterConfig[] => {
  const { i18n } = useTranslation();

   
  const filterConfigs: FilterConfig[] = [
    { key: 'search', label: i18n.t('common.search'), type: 'search', placeholder: i18n.t('promos.searchPlaceholder') },
    {
      key: 'status', label: i18n.t('promos.allStatuses'), type: 'select',
      options: [
        { label: i18n.t('promos.status.ACTIVE'), value: 'ACTIVE' },
        { label: i18n.t('promos.status.SCHEDULED'), value: 'SCHEDULED' },
        { label: i18n.t('promos.status.EXPIRED'), value: 'EXPIRED' },
      ],
    },
    {
      key: 'type', label: i18n.t('promos.allTypes'), type: 'select',
      options: [
        { label: i18n.t('promos.percentage'), value: 'PERCENTAGE' },
        { label: i18n.t('promos.fixed'), value: 'AMOUNT' },
      ],
    },
  ];


  return filterConfigs;
};
