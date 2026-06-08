import { useTranslation } from 'react-i18next';
import {
  DollarSign,
  ShoppingCart,
  Users,
  Package,
  TrendingUp,
  TrendingDown,
  AlertTriangle,
  Percent
} from 'lucide-react';
import type { DashboardOverview } from '../hooks/useDashboardStats';
import { formatCurrency } from '@shared/helpers/convert-price-to-currency-fomat';

interface KpiCardData {
  label: string;
  value: string | number;
  growth?: number;
  icon: React.ReactNode;
  iconBg: string;
  iconColor: string;
}

interface Props {
  overview?: DashboardOverview;
  isLoading?: boolean;
}

const cardStyle: React.CSSProperties = {
  background: 'var(--card)',
  border: '1px solid var(--border)',
  borderRadius: 'var(--radius)',
  padding: '16px 20px',
  display: 'flex',
  flexDirection: 'column',
  gap: '10px'
};

function GrowthIndicator({ growth }: { growth: number }) {
  const { t } = useTranslation();
  const positive = growth >= 0;
  const color = positive ? 'hsl(142 71% 45%)' : 'var(--destructive)';
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
      {positive ? (
        <TrendingUp size={13} style={{ color }} />
      ) : (
        <TrendingDown size={13} style={{ color }} />
      )}
      <span
        style={{
          fontFamily: 'var(--font)',
          fontWeight: 700,
          fontSize: '12px',
          color
        }}
      >
        {positive ? '+' : ''}
        {growth.toFixed(1)}%
      </span>
      <span
        style={{
          fontFamily: 'var(--font)',
          fontWeight: 400,
          fontSize: '11px',
          color: 'var(--muted-foreground)'
        }}
      >
        {t('dashboard.kpi.vsLastMonth')}
      </span>
    </div>
  );
}

export function DashboardKpiBar({ overview }: Props) {
  const { t } = useTranslation();

  const cards: KpiCardData[] = [
    {
      label: t('dashboard.kpi.revenue'),
      value: formatCurrency(overview?.totalRevenue ?? 0),
      growth: overview?.revenueGrowth,
      icon: <DollarSign size={20} />,
      iconBg: 'var(--badge-active-bg)',
      iconColor: 'var(--primary)'
    },
    {
      label: t('dashboard.kpi.orders'),
      value: (overview?.totalOrders ?? 0).toLocaleString(),
      growth: overview?.ordersGrowth,
      icon: <ShoppingCart size={20} />,
      iconBg: 'var(--badge-secondary-bg)',
      iconColor: 'var(--primary)'
    },
    {
      label: t('dashboard.kpi.customers'),
      value: (overview?.activeCustomers ?? 0).toLocaleString(),
      growth: overview?.customersGrowth,
      icon: <Users size={20} />,
      iconBg: 'var(--badge-tertiary-bg)',
      iconColor: 'var(--primary)'
    },
    {
      label: t('dashboard.kpi.productsSold'),
      value: (overview?.totalProductsSold ?? 0).toLocaleString(),
      growth: overview?.productsSoldGrowth,
      icon: <Package size={20} />,
      iconBg: 'var(--badge-quaternary-bg)',
      iconColor: 'var(--primary)'
    },
    {
      label: t('dashboard.kpi.conversion'),
      value: `${overview?.conversionRate?.toFixed(2) ?? '0.00'}%`,
      growth: overview?.conversionGrowth,
      icon: <TrendingUp size={20} />,
      iconBg: 'hsla(142 71% 45% / 0.15)',
      iconColor: 'hsl(142 71% 45%)'
    }
  ];

  const lowStock = overview?.lowStockAlerts ?? 0;
  const lowStockHot = lowStock > 0;

  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(190px, 1fr))',
        gap: '14px'
      }}
    >
      {cards.map((card, i) => (
        <div key={i} style={cardStyle}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between'
            }}
          >
            <span
              style={{
                fontFamily: 'var(--font)',
                fontWeight: 500,
                fontSize: '13px',
                color: 'var(--muted-foreground)'
              }}
            >
              {card.label}
            </span>
            <div
              style={{
                width: 36,
                height: 36,
                borderRadius: '50%',
                background: card.iconBg,
                color: card.iconColor,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}
            >
              {card.icon}
            </div>
          </div>
          <p
            style={{
              fontFamily: 'var(--font)',
              fontWeight: 900,
              fontSize: '26px',
              color: 'var(--foreground)',
              margin: 0,
              lineHeight: 1
            }}
          >
            {card.value}
          </p>
          {card.growth !== undefined && (
            <GrowthIndicator growth={card.growth} />
          )}
        </div>
      ))}

      <div
        style={{
          ...cardStyle,
          background: lowStockHot
            ? 'hsla(38 92% 50% / 0.08)'
            : 'hsl(var(--card))',
          border: `1px solid ${lowStockHot ? 'hsla(38 92% 50% / 0.30)' : 'var(--border)'}`
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between'
          }}
        >
          <span
            style={{
              fontFamily: 'var(--font)',
              fontWeight: 500,
              fontSize: '13px',
              color: 'var(--muted-foreground)'
            }}
          >
            {t('dashboard.kpi.lowStock')}
          </span>
          <div
            style={{
              width: 36,
              height: 36,
              borderRadius: '50%',
              background: 'hsla(38 92% 50% / 0.15)',
              color: 'var(--warning)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}
          >
            <AlertTriangle size={20} />
          </div>
        </div>
        <p
          style={{
            fontFamily: 'var(--font)',
            fontWeight: 900,
            fontSize: '26px',
            color: lowStockHot
              ? 'var(--warning)'
              : 'var(--foreground)',
            margin: 0,
            lineHeight: 1
          }}
        >
          {lowStock}
        </p>
      </div>

      <div style={cardStyle}>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between'
          }}
        >
          <span
            style={{
              fontFamily: 'var(--font)',
              fontWeight: 500,
              fontSize: '13px',
              color: 'var(--muted-foreground)'
            }}
          >
            {t('dashboard.kpi.activePromos')}
          </span>
          <div
            style={{
              width: 36,
              height: 36,
              borderRadius: '50%',
              background: 'var(--badge-active-bg)',
              color: 'var(--primary)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}
          >
            <Percent size={20} />
          </div>
        </div>
        <p
          style={{
            fontFamily: 'var(--font)',
            fontWeight: 900,
            fontSize: '26px',
            color: 'var(--foreground)',
            margin: 0,
            lineHeight: 1
          }}
        >
          {overview?.activePromotions ?? 0}
        </p>
      </div>
    </div>
  );
}
