/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */
import { FilterConfig } from '@shared/components/ui/filter-bar';
import { useTranslation } from 'react-i18next';

/* -------------------------------------------------------------------------- */
/*                                  Filter configs                            */
/* -------------------------------------------------------------------------- */
export const useOrderFilterConfigs = (): FilterConfig[] => {
  const { i18n } = useTranslation();

  const filterConfigs: FilterConfig[] = [
    {
      key: 'search',
      label: i18n.t('common.search'),
      type: 'search',
      placeholder: i18n.t('orders.searchPlaceholder')
    },
    {
      key: 'status',
      label: i18n.t('orders.allStatuses'),
      type: 'select',
      options: [
        { label: i18n.t('orders.pending'), value: 'PENDING' },
        { label: i18n.t('orders.confirmed'), value: 'CONFIRMED' },
        { label: i18n.t('orders.shipped'), value: 'SHIPPED' },
        { label: i18n.t('orders.delivered'), value: 'DELIVERED' },
        { label: i18n.t('orders.cancelled'), value: 'CANCELLED' },
        { label: i18n.t('orders.refunded'), value: 'REFUNDED' }
      ]
    }
  ];

  return filterConfigs;
};
