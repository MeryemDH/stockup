/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */

import { useTranslation } from 'react-i18next';
import { UserX, Clock } from 'lucide-react';
import { SectionCard } from '@shared/components/ui/section-card';
import { EmptyState } from '@shared/components/ui/dashboard-empty-state';
import { formatCurrency } from '@shared/helpers/convert-price-to-currency-fomat';
import { router } from '@shared/provider/RouterProvider';
import { useGetInactiveCustomers } from '../../api/get-inactive-customers';
import type { MonthYearProps } from '../../types';

/* -------------------------------------------------------------------------- */
/*                                  Helpers                                   */
/* -------------------------------------------------------------------------- */

const daysSince = (iso: string) =>
  Math.floor((Date.now() - new Date(iso).getTime()) / 86_400_000);

/* -------------------------------------------------------------------------- */
/*                                 Component                                  */
/* -------------------------------------------------------------------------- */

export const InactiveCustomers = ({ month, year }: MonthYearProps) => {
  const { i18n } = useTranslation();
  const { data: res } = useGetInactiveCustomers({ queryParamsInput: { month, year } });
  const inactive = res?.data?.items ?? [];

  return (
    <SectionCard title={i18n.t('dashboard.inactiveCustomersTitle')} noPadding>
      {inactive.length === 0 ? (
        <EmptyState
          icon={<UserX size={22} />}
          title={i18n.t('dashboard.noInactiveCustomers')}
          description={i18n.t('dashboard.allActive')}
        />
      ) : (
        inactive.map((c, i) => {
          const days = daysSince(c.lastOrderDate);
          const urgency =
            days >= 120
              ? { bg: '#ef444415', color: '#ef4444', border: '#ef444430' }
              : { bg: '#f59e0b15', color: '#f59e0b', border: '#f59e0b30' };
          return (
            <div
              key={c.id}
              onClick={() => router.navigate({ to: `/customers/${c.id}` })}
              style={{
                padding: '11px 14px 11px 0',
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                cursor: 'pointer',
                borderBottom: i < inactive.length - 1 ? '1px solid var(--border)' : 'none',
                borderLeft: `3px solid ${urgency.color}`,
                transition: 'background 0.15s',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.background = 'var(--muted)')}
              onMouseLeave={(e) => (e.currentTarget.style.background = 'transparent')}
            >
              <div
                style={{
                  width: 34, height: 34, borderRadius: '50%', flexShrink: 0, marginLeft: 10,
                  overflow: 'hidden',
                  background: urgency.bg, border: `1.5px solid ${urgency.border}`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontFamily: 'var(--font)', fontWeight: 800, fontSize: '11px',
                  color: urgency.color,
                }}
              >
                {c.userImageUrl ? (
                  <img src={c.userImageUrl} alt={c.username}
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                ) : (
                  c.username.slice(0, 2).toUpperCase()
                )}
              </div>

              <div style={{ flex: 1, minWidth: 0 }}>
                <p
                  style={{
                    fontFamily: 'var(--font)', fontWeight: 600, fontSize: '12px',
                    color: 'var(--foreground)', margin: 0,
                    whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis',
                  }}
                >
                  {c.shopName ?? c.username}
                </p>
                <span style={{ fontFamily: 'var(--font)', fontSize: '10px', color: 'var(--muted-foreground)' }}>
                  {i18n.t('dashboard.customerRevenue', { amount: formatCurrency(c.totalRevenue) })}
                </span>
              </div>

              <div style={{ textAlign: 'right', flexShrink: 0 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 4, justifyContent: 'flex-end' }}>
                  <Clock size={10} style={{ color: urgency.color }} />
                  <span
                    style={{
                      fontFamily: 'var(--font)', fontWeight: 700,
                      fontSize: '11px', color: urgency.color,
                    }}
                  >
                    {i18n.t('dashboard.daysInactive', { count: days })}
                  </span>
                </div>
                <span style={{ fontFamily: 'var(--font)', fontSize: '9px', color: 'var(--muted-foreground)' }}>
                  {i18n.t('dashboard.inactiveLabel')}
                </span>
              </div>
            </div>
          );
        })
      )}
    </SectionCard>
  );
};
