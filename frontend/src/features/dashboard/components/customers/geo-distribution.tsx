/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */

import { useTranslation } from 'react-i18next';
import { Users } from 'lucide-react';
import { SectionCard } from '@shared/components/ui/section-card';
import { useGetGeoDistribution } from '../../api/get-geo-distribution';
import { EmptyState } from '@shared/components/ui/dashboard-empty-state';
import type { MonthYearProps } from '../../types';

/* -------------------------------------------------------------------------- */
/*                                 Constants                                  */
/* -------------------------------------------------------------------------- */

const GEO_COLORS = ['#f97316', '#3b82f6', '#a855f7', '#22c55e', '#f59e0b', '#94a3b8'];

/* -------------------------------------------------------------------------- */
/*                                 Component                                  */
/* -------------------------------------------------------------------------- */

export const GeoDistribution = ({ month, year }: MonthYearProps) => {
  const { i18n } = useTranslation();
  const { data: res } = useGetGeoDistribution({ queryParamsInput: { month, year } });
  const geoData = res?.data?.items ?? [];

  return (
    <SectionCard title={i18n.t('dashboard.geoDistribution')}>
      {geoData.length === 0 ? (
        <EmptyState icon={<Users size={22} />}
          title={i18n.t('dashboard.noGeoData')}
          description={i18n.t('dashboard.noGeoDataDesc')} />
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          {geoData.map((region, i) => {
            const color = GEO_COLORS[i % GEO_COLORS.length];
            const isOther = region.region === 'Autre';
            return (
              <div key={i}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 7 }}>
                  <span style={{
                    fontFamily: 'var(--font)', fontWeight: 800, fontSize: '10px',
                    color: 'var(--muted-foreground)', width: 14, textAlign: 'center', flexShrink: 0,
                  }}>
                    {isOther ? '…' : i + 1}
                  </span>
                  <div style={{
                    width: 8, height: 8, borderRadius: 3,
                    background: color, boxShadow: `0 0 6px ${color}80`, flexShrink: 0,
                  }} />
                  <span style={{
                    fontFamily: 'var(--font)', fontWeight: 600, fontSize: '12px',
                    color: isOther ? 'var(--muted-foreground)' : 'var(--foreground)', flex: 1,
                  }}>
                    {isOther ? i18n.t('dashboard.other') : region.region}
                  </span>
                  <span style={{ fontFamily: 'var(--font)', fontSize: '10px', color: 'var(--muted-foreground)' }}>
                    {region.count}
                  </span>
                  <span style={{
                    fontFamily: 'var(--font)', fontWeight: 800, fontSize: '12px',
                    color, minWidth: 34, textAlign: 'right',
                  }}>
                    {region.percentage}%
                  </span>
                </div>
                <div style={{
                  height: 6, borderRadius: 9999,
                  background: `${color}18`, overflow: 'hidden', marginLeft: 30,
                }}>
                  <div style={{
                    height: '100%', width: `${region.percentage}%`,
                    background: `linear-gradient(90deg, ${color}70, ${color})`,
                    borderRadius: 9999, transition: 'width 0.7s ease',
                  }} />
                </div>
              </div>
            );
          })}
        </div>
      )}
    </SectionCard>
  );
};
