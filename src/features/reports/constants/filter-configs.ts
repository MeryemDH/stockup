/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */
import { useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import type { FilterConfig } from '@shared/components/ui/filter-bar';

/* -------------------------------------------------------------------------- */
/*                                  Constants                                 */
/* -------------------------------------------------------------------------- */
const CURRENT_YEAR = new Date().getFullYear();
const YEAR_OPTIONS = Array.from({ length: CURRENT_YEAR - 2019 }, (_, i) => CURRENT_YEAR - i);

/* -------------------------------------------------------------------------- */
/*                               Filter Configs                               */
/* -------------------------------------------------------------------------- */
export const useReportsFilterConfigs = (): FilterConfig[] => {
  const { i18n } = useTranslation();

  const monthOptions = useMemo(() => {
    const fmt = new Intl.DateTimeFormat(i18n.language, { month: 'long' });
    return Array.from({ length: 12 }, (_, i) => ({
      label: fmt.format(new Date(2000, i, 1)),
      value: String(i + 1),
    }));
  }, [i18n.language]);

  return [
    {
      key: 'year',
      label: i18n.t('reports.allYears'),
      type: 'select',
      options: YEAR_OPTIONS.map((y) => ({ label: String(y), value: String(y) })),
    },
    {
      key: 'month',
      label: i18n.t('reports.allMonths'),
      type: 'select',
      options: monthOptions,
    },
    {
      key: 'archived',
      label: i18n.t('common.status'),
      type: 'select',
      options: [
        { label: i18n.t('common.active'), value: 'false' },
        { label: i18n.t('reports.archived'), value: 'true' },
      ],
    },
  ];
};
