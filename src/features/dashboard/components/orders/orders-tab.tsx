/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */

import { useTranslation } from 'react-i18next';
import { ShoppingCart, XCircle, Percent, Clock } from 'lucide-react';
import { OrdersTrend } from './orders-trend';
import { OrdersByStatus } from './orders-by-status';
import { HourlyChart } from './hourly-chart';
import { RegionChart } from './region-chart';
import { useGetOrderKpis } from '../../api/get-order-kpis';
import { useIsMobile } from '@shared/hooks/use-is-mobile';
import type { MonthYearProps } from '../../types';
import { KpiCard } from '@shared/components/ui/dashbord-kpi-card';

/* -------------------------------------------------------------------------- */
/*                                 Component                                  */
/* -------------------------------------------------------------------------- */

export const OrdersTab = ({ month, year }: MonthYearProps) => {
  const { i18n } = useTranslation();
  const isMobile = useIsMobile();

  const { data: res } = useGetOrderKpis({ queryParamsInput: { month, year } });
  const kpiData = {
    totalOrders: 0,
    totalOrdersGrowth: 0,
    cancelled: 0,
    cancelledGrowth: 0,
    cancellationRate: 0,
    cancellationRateGrowth: 0,
    avgProcessingHours: 0,
    avgProcessingHoursGrowth: 0,
    ...(res?.data ?? {}),
  };

  const kpis = [
    {
      label: i18n.t('dashboard.kpi.totalOrders'),
      value: kpiData.totalOrders,
      growth: kpiData.totalOrdersGrowth,
      icon: <ShoppingCart size={18} />,
      iconBg: 'var(--badge-active-bg)',
      iconColor: 'var(--primary)',
    },
    {
      label: i18n.t('dashboard.kpi.cancelled'),
      value: kpiData.cancelled,
      growth: kpiData.cancelledGrowth,
      icon: <XCircle size={18} />,
      iconBg: 'var(--destructive-subtle)',
      iconColor: 'var(--destructive)',
      valueColor: 'var(--destructive)',
    },
    {
      label: i18n.t('dashboard.kpi.cancellationRate'),
      value: `${kpiData.cancellationRate.toFixed(1)}%`,
      growth: kpiData.cancellationRateGrowth,
      icon: <Percent size={18} />,
      iconBg: 'var(--warning-subtle)',
      iconColor: 'var(--warning)',
    },
    {
      label: i18n.t('dashboard.kpi.avgProcessing'),
      value: `${kpiData.avgProcessingHours}h`,
      growth: kpiData.avgProcessingHoursGrowth,
      icon: <Clock size={18} />,
      iconBg: 'var(--muted)',
      iconColor: 'var(--muted-foreground)',
    },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr 1fr' : 'repeat(4,1fr)', gap: '12px' }}>
        {kpis.map((k, i) => <KpiCard key={i} {...k} />)}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : '2fr 1fr', gap: '16px' }}>
        <OrdersTrend month={month} year={year} />
        <OrdersByStatus month={month} year={year} />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr', gap: '16px' }}>
        <HourlyChart month={month} year={year} />
        <RegionChart month={month} year={year} />
      </div>
    </div>
  );
};
