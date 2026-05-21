/* -------------------------------------------------------------------------- */
/*                                   Dependencies                             */
/* -------------------------------------------------------------------------- */
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { FilterBar } from '@shared/components/ui/filter-bar';
import { useOrderFilterConfigs } from '../constants/filter-configs';
import { EmptyState } from '@shared/components/ui/empty-state';
import { OrdersTable } from '../components/orders-table';
import { PaginationBar } from '@shared/components/ui/pagination-bar';
import { useFilters } from '@shared/hooks/use-filters';
import { PageHeader } from '@shared/components/ui/page-header';
import { Loader } from '@shared/components/ui/loader';
import { PAGE_SIZES } from '@shared/constants/page-sizes';
import { useGetOrders } from '../api/get-orders';
import { OrderStatusDrawer } from '../components/order-status-drawer';
import { OrderThresholdsModal } from '../components/order-thresholds-modal';
import { useStore } from '@shared/store';
import { router } from '@shared/provider/RouterProvider';
import type { OrderNode } from '../types';
import { OrderStatus } from '@shared/types/enum';
import { KpiGrid } from '@shared/components/ui/kpi-card';
import {
  ShoppingCart,
  Clock,
  BadgeCheck,
  Truck,
  CheckCircle2,
  XCircle,
  RotateCcw,
  Settings2
} from 'lucide-react';
import { INITIAL_ORDERS_FILTERS } from '@shared/constants/initial-filters';
import { Button } from '@shared/components/ui/button';

/* -------------------------------------------------------------------------- */
/*                                  Component                                 */
/* -------------------------------------------------------------------------- */
export function OrdersPage() {
  const { i18n } = useTranslation();
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(PAGE_SIZES[0]);
  const [selectedOrder, setSelectedOrder] = useState<OrderNode | null>(null);
  const { openModal, closeModal, isModalOpen } = useStore();

  /******************************* HOOKS ******************************* */
  const { filters, setFilter, resetFilters, activeCount } = useFilters(
    INITIAL_ORDERS_FILTERS
  );
  const filterConfig = useOrderFilterConfigs();

  const { data: ordersData, isPending } = useGetOrders({
    queryParamsInput: {
      page,
      limit: pageSize,
      ...(filters.search && { search: filters.search }),
      ...(filters.status && { status: filters.status as OrderStatus })
    }
  });

  const records = ordersData?.data.nodes ?? [];
  const totalRecords = ordersData?.data?.pageInfo?.totalCount ?? 0;

  /******************************* HANDLERS ******************************* */
  const handleEdit = (id: string) => {
    const order = records.find((r) => r.id === id) ?? null;
    setSelectedOrder(order);
  };
  const handleOpenThresholds = () => openModal('orderThresholds');
  /******************************* RENDERING ******************************* */
  return (
    <>
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
        <PageHeader
          title={i18n.t('orders.title')}
          actions={
            <>
              <Button
                size="lg"
                className="gradient-primary text-white rounded-full shadow-amber transition-all hover:brightness-110"
                onClick={handleOpenThresholds}
              >
                <Settings2 className="h-4 w-4 mr-2" />
                {i18n.t('orders.thresholds.setting')}
              </Button>
            </>
          }
        />

        <KpiGrid
          columns={7}
          cards={[
            {
              label: i18n.t('kpi.total'),
              value: totalRecords,
              icon: ShoppingCart,
              color: 'primary'
            },
            {
              label: i18n.t('orders.pending'),
              value: records.filter((r) => r.status === OrderStatus.PENDING)
                .length,
              icon: Clock,
              color: 'coral'
            },
            {
              label: i18n.t('orders.confirmed'),
              value: records.filter((r) => r.status === OrderStatus.CONFIRMED)
                .length,
              icon: BadgeCheck,
              color: 'info'
            },
            {
              label: i18n.t('orders.shipped'),
              value: records.filter((r) => r.status === OrderStatus.SHIPPED)
                .length,
              icon: Truck,
              color: 'purple'
            },
            {
              label: i18n.t('orders.delivered'),
              value: records.filter((r) => r.status === OrderStatus.DELIVERED)
                .length,
              icon: CheckCircle2,
              color: 'success'
            },
            {
              label: i18n.t('orders.cancelled'),
              value: records.filter((r) => r.status === OrderStatus.CANCELLED)
                .length,
              icon: XCircle,
              color: 'destructive'
            },
            {
              label: i18n.t('orders.refunded'),
              value: records.filter((r) => r.status === OrderStatus.REFUNDED)
                .length,
              icon: RotateCcw,
              color: 'muted'
            }
          ]}
        />

        <div className="glass-card overflow-hidden">
          <FilterBar
            filters={filterConfig}
            values={filters}
            onChange={(k, v) =>
              setFilter(k as keyof typeof INITIAL_ORDERS_FILTERS, v)
            }
            onReset={resetFilters}
            activeCount={activeCount}
            totalResults={totalRecords}
          />

          {isPending ? (
            <Loader />
          ) : records.length === 0 ? (
            <EmptyState hasFilters={activeCount > 0} onReset={resetFilters} />
          ) : (
            <>
              <OrdersTable
                data={records}
                onEdit={handleEdit}
                onRowClick={(order) =>
                  router.navigate({ to: `/orders/${order.id}` })
                }
              />
              <PaginationBar
                page={page}
                pageSize={pageSize}
                totalRecords={totalRecords}
                pageSizes={PAGE_SIZES}
                onPageChange={setPage}
                onPageSizeChange={setPageSize}
              />
            </>
          )}
        </div>
      </motion.div>

      <OrderStatusDrawer
        open={!!selectedOrder}
        onClose={() => setSelectedOrder(null)}
        order={selectedOrder}
      />
      <OrderThresholdsModal
        open={isModalOpen('orderThresholds')}
        onClose={closeModal}
      />
    </>
  );
}

export default OrdersPage;
