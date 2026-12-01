/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */

import { useTranslation } from 'react-i18next';
import { AlertTriangle, Archive, BarChart2 } from 'lucide-react';
import { PopularProducts } from './popular-products';
import { TopProducts } from './top-products';
import { StockRotation } from './stock-rotation';
import { StockAlerts } from './stock-alerts';
import { useGetProductKpis } from '../../api/get-product-kpis';
import { useIsMobile } from '@shared/hooks/use-is-mobile';
import type { MonthYearProps } from '../../types';
import { KpiCard } from '@shared/components/ui/dashbord-kpi-card';

/* -------------------------------------------------------------------------- */
/*                                 Component                                  */
/* -------------------------------------------------------------------------- */

export const ProductsTab = ({ month, year }: MonthYearProps) => {
  const { i18n } = useTranslation();
  const isMobile = useIsMobile();

  const now = new Date();
  const isCurrentMonth = month === now.getMonth() + 1 && year === now.getFullYear();

  const { data: res } = useGetProductKpis({ queryParamsInput: { month, year } });
  const kpiData = {
    lowStockAlerts: 0,
    deadStock: 0,
    avgRotation: 0,
    ...(res?.data ?? {}),
  };

  const kpis = [
    {
      label: i18n.t('dashboard.kpi.lowStockAlerts'),
      value: isCurrentMonth ? kpiData.lowStockAlerts : 'N/A',
      icon: <AlertTriangle size={18} />,
      iconBg: 'var(--destructive-subtle)',
      iconColor: 'var(--destructive)',
      valueColor: 'var(--destructive)',
    },
    {
      label: i18n.t('dashboard.kpi.deadStock'),
      value: isCurrentMonth ? kpiData.deadStock : 'N/A',
      icon: <Archive size={18} />,
      iconBg: 'var(--muted)',
      iconColor: 'var(--muted-foreground)',
    },
    {
      label: i18n.t('dashboard.kpi.avgRotation'),
      value: i18n.t('dashboard.daysUnit', { count: kpiData.avgRotation }),
      icon: <BarChart2 size={18} />,
      iconBg: 'var(--info-subtle)',
      iconColor: 'var(--info)',
    },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : 'repeat(3, 1fr)', gap: '12px' }}>
        {kpis.map((k, i) => <KpiCard key={i} {...k} />)}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr', gap: '16px', height: isMobile ? 'auto' : '440px' }}>
        <PopularProducts isCurrentMonth={isCurrentMonth} />
        <TopProducts month={month} year={year} />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr', gap: '16px' }}>
        <StockRotation month={month} year={year} />
        <StockAlerts isCurrentMonth={isCurrentMonth} />
      </div>
    </div>
  );
};
