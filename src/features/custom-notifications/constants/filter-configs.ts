import { useTranslation } from 'react-i18next';
import { FilterConfig } from '@shared/components/ui/filter-bar';

export const useCustomNotifFilterConfigs = (): FilterConfig[] => {
  const { i18n } = useTranslation();

  return [
    {
      key: 'search',
      label: i18n.t('common.search'),
      type: 'search',
      placeholder: i18n.t('customNotifications.searchPlaceholder')
    },
    {
      key: 'status',
      label: i18n.t('customNotifications.allStatuses'),
      type: 'select',
      options: [
        { label: i18n.t('customNotifications.status.SCHEDULED'), value: 'SCHEDULED' },
        { label: i18n.t('customNotifications.status.SENT'), value: 'SENT' },
        { label: i18n.t('customNotifications.status.FAILED'), value: 'FAILED' }
      ]
    }
  ];
};
