/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */
import { FilterConfig } from '@shared/components/ui/filter-bar';
import { UserAccountStatus } from '@shared/types/enum';
import { useTranslation } from 'react-i18next';

/* -------------------------------------------------------------------------- */
/*                                  Filter configs                            */
/* -------------------------------------------------------------------------- */
export const useCustomersFilterConfigs = (): FilterConfig[] => {
  const { i18n } = useTranslation();

  const filterConfigs: FilterConfig[] = [
    {
      key: 'search',
      label: i18n.t('common.search'),
      type: 'search',
      placeholder: i18n.t('customers.searchPlaceholder')
    },
    {
      key: 'accountStatus',
      label: i18n.t('common.status'),
      type: 'select',
      options: [
        { label: i18n.t('filters.active'), value: UserAccountStatus.ACTIVE },
        { label: i18n.t('filters.inactive'), value: UserAccountStatus.INACTIVE }
      ]
    },
    {
      key: 'isVerified',
      label: i18n.t('customers.verifiedFilter'),
      type: 'select',
      options: [
        { label: i18n.t('customers.verified'), value: 'true' },
        { label: i18n.t('customers.unverified'), value: 'false' }
      ]
    }
  ];

  return filterConfigs;
};
