/* -------------------------------------------------------------------------- */
/*                               Dependencies                                 */
/* -------------------------------------------------------------------------- */
import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { BarChart2, LayoutDashboard, CalendarDays } from 'lucide-react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from '@shared/components/ui/select';

import { DeviceBreakdown } from '../components/device-breack-down';
import { PageHeader } from '@shared/components/ui/page-header';
import { AnalyticsOverviewBar } from '../components/analytics-overview-bar';
import { RushHoursChart } from '../components/rush-hours-charts';
import { ConversionFunnelChart } from '../components/conversion-funnel-chart';
import { ProductRankingTabs } from '../components/product-rancking-tab';
import { ViewedNotPurchasedList } from '../components/viewed-not-purshased-list';
import { SearchTermsTabs } from '../components/search-term-tab';
import { EventOverview } from '../components/event-overview';
import { TopCategoriesBubbles } from '../components/top-categories-pie-chart';
import { useAvailableDates } from '../hooks/useAnalytics';
import { formatBigQueryDate } from '@shared/helpers/format-date-helper';

/* -------------------------------------------------------------------------- */
/*                                    Page                                    */
/* -------------------------------------------------------------------------- */

export default function TrackingPage() {
  const { i18n } = useTranslation();
  const { dates, isLoading: datesLoading } = useAvailableDates();
  const [selectedDate, setSelectedDate] = useState<string | undefined>(
    undefined
  );

  useEffect(() => {
    if (dates.length > 0 && selectedDate === undefined) {
      setSelectedDate(dates[0]);
    }
  }, [dates, selectedDate]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
      style={{ display: 'flex', flexDirection: 'column', gap: 20 }}
    >
      <PageHeader
        title={i18n.t('tracking.title')}
        actions={
          <Select
            value={selectedDate ?? ''}
            onValueChange={(v) => setSelectedDate(v || undefined)}
            disabled={datesLoading || dates.length === 0}
          >
            <SelectTrigger className="w-44 h-9 text-sm border-(--border) gap-2">
              <CalendarDays
                size={14}
                className="text-(--muted-foreground) shrink-0"
              />
              <SelectValue
                placeholder={
                  datesLoading ? '...' : i18n.t('tracking.analytics.date')
                }
              />
            </SelectTrigger>
            <SelectContent className="bg-(--card) border-(--border)">
              {dates.map((d) => (
                <SelectItem key={d} value={d}>
                  {formatBigQueryDate(d, 'dd/MM/yyyy')}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        }
      />

      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 10,
          marginBottom: 16
        }}
      >
        <LayoutDashboard size={18} style={{ color: 'var(--primary)' }} />
        <h2
          style={{
            fontFamily: 'var(--font)',
            fontWeight: 800,
            fontSize: 18,
            color: 'var(--foreground)',
            margin: 0
          }}
        >
          {i18n.t('tracking.overview')}
        </h2>
        <div style={{ height: 1, flex: 1, background: 'var(--border)' }} />
      </div>
      <AnalyticsOverviewBar date={selectedDate} />
      <DeviceBreakdown date={selectedDate} />

      <div style={{ marginTop: 4 }}>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            marginBottom: 16
          }}
        >
          <BarChart2 size={18} style={{ color: 'var(--primary)' }} />
          <h2
            style={{
              fontFamily: 'var(--font)',
              fontWeight: 800,
              fontSize: 18,
              color: 'var(--foreground)',
              margin: 0
            }}
          >
            {i18n.t('tracking.analytics.title')}
          </h2>
          <div style={{ height: 1, flex: 1, background: 'var(--border)' }} />
        </div>

        <div
          className="analytics-row-grid"
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: 16,
            marginTop: 16
          }}
        >
          <RushHoursChart date={selectedDate} />
          <TopCategoriesBubbles date={selectedDate} />
          <ConversionFunnelChart date={selectedDate} />
          <ProductRankingTabs key={`pr-${selectedDate}`} date={selectedDate} />
        </div>
        <div
          className="analytics-row-grid"
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr 1fr',
            gap: 16,
            marginTop: 16
          }}
        >
          <SearchTermsTabs key={`st-${selectedDate}`} date={selectedDate} />

          <ViewedNotPurchasedList
            key={`vnp-${selectedDate}`}
            date={selectedDate}
          />
          <EventOverview key={selectedDate} date={selectedDate} />
        </div>
      </div>
    </motion.div>
  );
}
