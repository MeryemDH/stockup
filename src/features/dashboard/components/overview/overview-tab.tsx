/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */

import { useTranslation } from 'react-i18next';
import {
  DollarSign, ShoppingCart, ShoppingBag,
  Users, TrendingUp, UserCheck, AlertTriangle, Tag
} from 'lucide-react';
import { RevenueChart } from './revenue-chart';
import { CategorySales } from './category-sales';
import { MonthEvents } from './months-events';
import { RecentActivityCard } from '@shared/components/ui/recent-activity-card';
import { SectionCard } from '@shared/components/ui/section-card';
import { formatCurrency } from '@shared/helpers/convert-price-to-currency-fomat';
import { useIsMobile } from '@shared/hooks/use-is-mobile';
import { useGetOverviewKpis } from '../../api/get-overview-kpis';
import { KpiCard } from '@shared/components/ui/dashbord-kpi-card';
import type { MonthYearProps } from '../../types';

/* -------------------------------------------------------------------------- */
/*                                 Component                                  */
/* -------------------------------------------------------------------------- */

export const OverviewTab = ({ month, year }: MonthYearProps) => {
  const { i18n } = useTranslation();
  const isMobile = useIsMobile();
  const now = new Date();
  const isCurrentMonth = month === now.getMonth() + 1 && year === now.getFullYear();

  const { data: res } = useGetOverviewKpis({ queryParamsInput: { month, year } });
  const overview = res?.data ?? {
    totalRevenue: 0, revenueGrowth: 0,
    totalOrders: 0, ordersGrowth: 0,
    avgBasket: 0, avgBasketGrowth: 0,
    activeCustomers: 0, customersGrowth: 0,
    conversionRate: 0, conversionGrowth: 0,
    revenuePerCustomer: 0,
    lowStockAlerts: 0,
    activePromotions: 0,
  };

  const kpis = [
    {
      label: i18n.t('dashboard.kpi.revenue'),
      value: formatCurrency(overview.totalRevenue),
      growth: overview.revenueGrowth,
      icon: <DollarSign size={18} />,
      iconBg: 'var(--badge-active-bg)',
      iconColor: 'var(--primary)'
    },
    {
      label: i18n.t('dashboard.kpi.orders'),
      value: overview.totalOrders,
      growth: overview.ordersGrowth,
      icon: <ShoppingCart size={18} />,
      iconBg: 'var(--info-subtle)',
      iconColor: 'var(--info)'
    },
    {
      label: i18n.t('dashboard.kpi.avgBasket'),
      value: formatCurrency(overview.avgBasket),
      growth: overview.avgBasketGrowth,
      icon: <ShoppingBag size={18} />,
      iconBg: 'var(--success-subtle)',
      iconColor: 'var(--success)'
    },
    {
      label: i18n.t('dashboard.kpi.customers'),
      value: overview.activeCustomers,
      growth: overview.customersGrowth,
      icon: <Users size={18} />,
      iconBg: 'hsla(270 70% 60% / 0.15)',
      iconColor: 'hsl(270 70% 60%)'
    },
    {
      label: i18n.t('dashboard.kpi.conversion'),
      value: `${overview.conversionRate.toFixed(2)}%`,
      growth: overview.conversionGrowth,
      icon: <TrendingUp size={18} />,
      iconBg: '#0891b218',
      iconColor: '#0891b2'
    },
    {
      label: i18n.t('dashboard.kpi.revenuePerCustomer'),
      value: formatCurrency(overview.revenuePerCustomer),
      icon: <UserCheck size={18} />,
      iconBg: '#64748b18',
      iconColor: '#64748b'
    },
    {
      label: i18n.t('dashboard.kpi.lowStockAlerts'),
      value: isCurrentMonth ? overview.lowStockAlerts : 'N/A',
      icon: <AlertTriangle size={18} />,
      iconBg: 'var(--destructive-subtle)',
      iconColor: 'var(--destructive)',
      valueColor: 'var(--destructive)'
    },
    {
      label: i18n.t('dashboard.kpi.activePromos'),
      value: isCurrentMonth ? overview.activePromotions : 'N/A',
      icon: <Tag size={18} />,
      iconBg: '#6366f118',
      iconColor: '#6366f1'
    }
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr 1fr' : 'repeat(4, 1fr)', gap: '12px' }}>
        {kpis.map((k, i) => <KpiCard key={i} {...k} />)}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : '2fr 1fr', gap: '16px' }}>
        <RevenueChart month={month} year={year} />
        <CategorySales month={month} year={year} />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr', gap: '16px' }}>
        <SectionCard title={i18n.t('dashboard.recentActivity')} stretch>
          <RecentActivityCard month={month} year={year} />
        </SectionCard>
        <MonthEvents month={month} year={year} />
      </div>
    </div>
  );
};
