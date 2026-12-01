/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */
import { FilterConfig } from '@shared/components/ui/filter-bar';
import { useTranslation } from 'react-i18next';
import { UserRole, UserAccountStatus } from '@shared/types/enum';

/* -------------------------------------------------------------------------- */
/*                                  Filter configs                            */
/* -------------------------------------------------------------------------- */
export const useAdminUsersFilterConfigs = (): FilterConfig[] => {
  const { i18n } = useTranslation();

  const filterConfigs: FilterConfig[] = [
    {
      key: 'search',
      label: i18n.t('common.search'),
      type: 'search',
      placeholder: i18n.t('filters.search')
    },
    {
      key: 'role',
      label: i18n.t('users.role'),
      type: 'select',
      options: [
        { label: i18n.t('users.roleOptions.admin'), value: UserRole.ADMIN },
        { label: i18n.t('users.roleOptions.support'), value: UserRole.SUPPORT }
      ]
    },
    {
      key: 'accountStatus',
      label: i18n.t('common.status'),
      type: 'select',
      options: [
        { label: i18n.t('filters.active'), value: UserAccountStatus.ACTIVE },
        { label: i18n.t('filters.inactive'), value: UserAccountStatus.INACTIVE }
      ]
    }
  ];

  return filterConfigs;
};
