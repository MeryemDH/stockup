/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */

import { useTranslation } from 'react-i18next';
import { UserPlus, RefreshCw, Users, UserX } from 'lucide-react';
import { CustomerTrend } from './customer-trend';
import { TopCustomers } from './top-customers';
import { GeoDistribution } from './geo-distribution';
import { InactiveCustomers } from './inactive-customers';
import { useGetCustomerKpis } from '../../api/get-customer-kpis';
import { useIsMobile } from '@shared/hooks/use-is-mobile';
import { KpiCard } from '@shared/components/ui/dashbord-kpi-card';
import type { MonthYearProps } from '../../types';

/* -------------------------------------------------------------------------- */
/*                                 Component                                  */
/* -------------------------------------------------------------------------- */

export const CustomersTab = ({ month, year }: MonthYearProps) => {
  const { i18n } = useTranslation();
  const isMobile = useIsMobile();

  // Fetch KPI data
  const { data: res } = useGetCustomerKpis({
    queryParamsInput: { month, year }
  });
  const kpiData = {
    newCustomers: 0,
    newGrowth: 0,
    returningCustomers: 0,
    returningGrowth: 0,
    inactiveCustomers: 0,
    inactiveGrowth: 0,
    ...(res?.data ?? {})
  };

  // Build KPI cards
  const kpis = [
    {
      label: i18n.t('dashboard.kpi.newCustomers'),
      value: kpiData.newCustomers,
      growth: kpiData.newGrowth,
      icon: <UserPlus size={18} />,
      iconBg: 'var(--success-subtle)',
      iconColor: 'var(--success)'
    },
    {
      label: i18n.t('dashboard.kpi.returningCustomers'),
      value: kpiData.returningCustomers,
      growth: kpiData.returningGrowth,
      icon: <RefreshCw size={18} />,
      iconBg: 'var(--info-subtle)',
      iconColor: 'var(--info)'
    },
    {
      label: i18n.t('dashboard.kpi.totalActive'),
      value: kpiData.newCustomers + kpiData.returningCustomers,
      icon: <Users size={18} />,
      iconBg: 'var(--badge-active-bg)',
      iconColor: 'var(--primary)'
    },
    {
      label: i18n.t('dashboard.kpi.inactive90'),
      value: kpiData.inactiveCustomers,
      growth: kpiData.inactiveGrowth,
      icon: <UserX size={18} />,
      iconBg: 'var(--muted)',
      iconColor: 'var(--muted-foreground)',
      valueColor: 'var(--muted-foreground)'
    }
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: isMobile ? '1fr 1fr' : 'repeat(4,1fr)',
          gap: '12px'
        }}
      >
        {kpis.map((k, i) => (
          <KpiCard key={i} {...k} />
        ))}
      </div>

      <CustomerTrend month={month} year={year} />

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr 1fr',
          gap: '16px'
        }}
      >
        <TopCustomers month={month} year={year} />
        <GeoDistribution month={month} year={year} />
        <InactiveCustomers month={month} year={year} />
      </div>
    </div>
  );
};
