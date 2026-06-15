import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Tag, DollarSign, Percent } from 'lucide-react';
import { KpiCard } from '../shared/kpi-card';
import { ViewToggle } from './view-toggle';
import { RevenueByPromo } from './revenue-by-promo';
import { UsageDonut } from './usage-donut';
import { PromoTable } from './promo-table';
import { formatCurrency } from '@shared/helpers/convert-price-to-currency-fomat';
import { useGetPromoKpis } from '../../api/get-promo-kpis';
import { useIsMobile } from '@shared/hooks/use-is-mobile';

type Props = { month: number; year: number };

export const PromosTab = ({ month, year }: Props) => {
  const { i18n } = useTranslation();
  const [view, setView] = useState<'chart' | 'table'>('table');
  const isMobile = useIsMobile();

  const { data } = useGetPromoKpis({ queryParamsInput: { month, year } });
  const kpiData = data?.data;

  const kpis = [
    {
      label: i18n.t('dashboard.kpi.totalUsage'),
      value: kpiData?.totalUsage ?? '—',
      icon: <Tag size={18} />,
      iconBg: 'var(--badge-active-bg)',
      iconColor: 'var(--primary)'
    },
    {
      label: i18n.t('dashboard.kpi.revenueByPromo'),
      value: kpiData !== undefined ? formatCurrency(kpiData.totalRevenue) : '—',
      icon: <DollarSign size={18} />,
      iconBg: 'var(--success-subtle)',
      iconColor: 'var(--success)'
    },
    {
      label: i18n.t('dashboard.kpi.activePromos'),
      value: kpiData?.activePromos ?? '—',
      icon: <Percent size={18} />,
      iconBg: 'var(--info-subtle)',
      iconColor: 'var(--info)'
    }
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : 'repeat(3,1fr)', gap: '12px' }}>
        {kpis.map((k, i) => <KpiCard key={i} {...k} />)}
      </div>

      <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
        <ViewToggle
          view={view}
          onChange={setView}
          chartLabel={i18n.t('dashboard.chartViewLabel')}
          tableLabel={i18n.t('dashboard.tableViewLabel')}
        />
      </div>

      {view === 'chart' ? (
        <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr', gap: '16px' }}>
          <RevenueByPromo />
          <UsageDonut />
        </div>
      ) : (
        <PromoTable month={month} year={year} />
      )}
    </div>
  );
};
