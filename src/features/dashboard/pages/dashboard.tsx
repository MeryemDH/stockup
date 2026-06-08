import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import {
  useDashboardOverview,
  useDashboardOrdersByStatus,
  useDashboardTopProducts,
  useDashboardRecentOrders,
  useDashboardUpcomingEvents,
  useDashboardCategorySales
} from '../hooks/useDashboardStats';
import { TopProductsList } from '../components/top-product-list';
import { RecentOrdersList } from '../components/recent-order-liste';
import { UpcomingEventsList } from '../components/upcoming-events';
import { CustomerMapWidget } from '../components/customer-map-widget';
import { CategoryDonutChart } from '../components/category-pie-chart';
import { OrdersByStatusChart } from '../components/order-by-status-chart';
import { RevenueChart } from '../components/revenue-chart';
import { DashboardKpiBar } from '../components/dashboard-kpi-bar';

export default function DashboardPage() {
  const { t } = useTranslation();
  const { data: overview, isLoading: overviewLoading } = useDashboardOverview();
  const { data: orders = [] } = useDashboardRecentOrders();
  const { data: products = [] } = useDashboardTopProducts();
  const { data: events = [] } = useDashboardUpcomingEvents();
  const { data: categories = [] } = useDashboardCategorySales();
  const { data: ordersByStatus = [] } = useDashboardOrdersByStatus();

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
      style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}
    >
      <div>
        <h1
          style={{
            fontFamily: 'var(--font)',
            fontWeight: 900,
            fontSize: '22px',
            color: 'var(--foreground)',
            margin: 0
          }}
        >
          {t('dashboard.title')}
        </h1>
        <p
          style={{
            fontFamily: 'var(--font)',
            fontWeight: 400,
            fontSize: '13px',
            color: 'var(--muted-foreground)',
            marginTop: '4px'
          }}
        >
          {t('dashboard.subtitle')}
        </p>
      </div>

      <DashboardKpiBar overview={overview} isLoading={overviewLoading} />

      <div
        className="dashboard-charts-grid"
        style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}
      >
        <RevenueChart />
        <OrdersByStatusChart data={ordersByStatus} />
      </div>

      <div
        className="dashboard-bottom-grid"
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr 1fr',
          gap: '16px'
        }}
      >
        <TopProductsList products={products} />
        <RecentOrdersList orders={orders} />
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <UpcomingEventsList events={events} />
          <CategoryDonutChart data={categories} />
        </div>
      </div>

      <CustomerMapWidget />
    </motion.div>
  );
}
