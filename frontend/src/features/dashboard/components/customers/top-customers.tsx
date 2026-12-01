/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */

import { useTranslation } from 'react-i18next';
import { Users, CheckCircle2 } from 'lucide-react';
import { SectionCard } from '@shared/components/ui/section-card';
import { formatCurrency } from '@shared/helpers/convert-price-to-currency-fomat';
import { router } from '@shared/provider/RouterProvider';
import { useGetTopCustomersBySpending } from '../../api/get-top-customers-by-spending';
import type { MonthYearProps } from '../../types';
import { EmptyState } from '@shared/components/ui/dashboard-empty-state';

/* -------------------------------------------------------------------------- */
/*                                 Constants                                  */
/* -------------------------------------------------------------------------- */

const RANK_MEDALS = [
  { bg: '#fef3c7', color: '#d97706', border: '#fcd34d', avatarGrad: 'linear-gradient(135deg,#fbbf24,#d97706)' },
  { bg: '#f1f5f9', color: '#64748b', border: '#cbd5e1', avatarGrad: 'linear-gradient(135deg,#e2e8f0,#94a3b8)' },
  { bg: '#fff7ed', color: '#b45309', border: '#fed7aa', avatarGrad: 'linear-gradient(135deg,#fed7aa,#b45309)' },
];

/* -------------------------------------------------------------------------- */
/*                                 Component                                  */
/* -------------------------------------------------------------------------- */

export const TopCustomers = ({ month, year }: MonthYearProps) => {
  const { i18n } = useTranslation();
  const { data: res } = useGetTopCustomersBySpending({ queryParamsInput: { month, year } });
  const customers = res?.data?.items ?? [];
  const maxRev = customers.length > 0 ? Math.max(...customers.map((c) => c.revenue)) : 1;

  return (
    <SectionCard title={i18n.t('dashboard.mostActiveCustomers')} noPadding>
      {customers.length === 0 ? (
        <EmptyState icon={<Users size={22} />}
          title={i18n.t('dashboard.noActiveCustomers')}
          description={i18n.t('dashboard.noActiveCustomersDesc')} />
      ) : customers.map((c, i) => {
        const medal = RANK_MEDALS[i] ?? null;
        const accentColor = medal?.color ?? 'var(--border)';
        const barPct = maxRev > 0 ? Math.round((c.revenue / maxRev) * 100) : 0;
        return (
          <div
            key={c.id}
            onClick={() => router.navigate({ to: `/customers/${c.id}` })}
            style={{
              padding: '11px 14px 11px 0',
              display: 'flex', alignItems: 'center', gap: '10px',
              cursor: 'pointer',
              borderBottom: i < customers.length - 1 ? '1px solid var(--border)' : 'none',
              borderLeft: `3px solid ${medal ? medal.color : 'var(--border)'}`,
              transition: 'background 0.15s',
            }}
            onMouseEnter={(e) => (e.currentTarget.style.background = 'var(--muted)')}
            onMouseLeave={(e) => (e.currentTarget.style.background = 'transparent')}
          >
            <div style={{
              width: 26, height: 26, borderRadius: 7, flexShrink: 0, marginLeft: 10,
              background: medal?.bg ?? 'var(--muted)',
              border: `1.5px solid ${medal?.border ?? 'var(--border)'}`,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontFamily: 'var(--font)', fontWeight: 800, fontSize: '11px',
              color: medal?.color ?? 'var(--muted-foreground)',
            }}>
              {i + 1}
            </div>

            <div style={{
              width: 34, height: 34, borderRadius: '50%', flexShrink: 0,
              overflow: 'hidden', background: medal?.avatarGrad ?? 'var(--muted)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontFamily: 'var(--font)', fontWeight: 800, fontSize: '12px',
              color: medal ? 'white' : 'var(--muted-foreground)',
            }}>
              {c.userImageUrl ? (
                <img src={c.userImageUrl} alt={c.username}
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              ) : (
                c.username.slice(0, 2).toUpperCase()
              )}
            </div>

            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                <p style={{
                  fontFamily: 'var(--font)', fontWeight: 700, fontSize: '12px',
                  color: 'var(--foreground)', margin: 0,
                  whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis',
                }}>
                  {c.shopName ?? c.username}
                </p>
                {c.isVerified && <CheckCircle2 size={11} style={{ color: '#22c55e', flexShrink: 0 }} />}
              </div>
              <p style={{
                fontFamily: 'var(--font)', fontSize: '10px',
                color: 'var(--muted-foreground)', margin: '1px 0 4px',
                whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis',
              }}>
                {c.username}
              </p>
              <div style={{ height: 3, borderRadius: 9999, background: 'var(--muted)', overflow: 'hidden' }}>
                <div style={{
                  height: '100%', width: `${barPct}%`,
                  background: accentColor, borderRadius: 9999, transition: 'width 0.6s ease',
                }} />
              </div>
            </div>

            <div style={{ textAlign: 'right', flexShrink: 0 }}>
              <p style={{ fontFamily: 'var(--font)', fontWeight: 700, fontSize: '12px', color: accentColor, margin: 0 }}>
                {formatCurrency(c.revenue)}
              </p>
              <span style={{ fontFamily: 'var(--font)', fontSize: '10px', color: 'var(--muted-foreground)' }}>
                {i18n.t('dashboard.ordersCount', { count: c.orders })}
              </span>
            </div>
          </div>
        );
      })}
    </SectionCard>
  );
};
