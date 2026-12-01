/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */

import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useParams } from '@tanstack/react-router';
import { motion } from 'framer-motion';
import { ArrowLeft, Pencil } from 'lucide-react';
import { Button } from '@shared/components/ui/button';
import { CustomerDrawer } from '../components/customer-drawer';
import { useGetCustomerById } from '../api/get-customer';
import { useGetCustomerOrders } from '../api/get-customer-orders';
import { CustomersOrdersTable } from '../components/customer-orders-table';
import { PaginationBar } from '@shared/components/ui/pagination-bar';
import CustomerInfo from '../components/customer-info';
import { router } from '@shared/provider/RouterProvider';
import { useStore } from '@shared/store';
import { INITIAL_PAGE, PAGE_SIZES } from '@shared/constants/page-sizes';

/* -------------------------------------------------------------------------- */
/*                                Component                                   */
/* -------------------------------------------------------------------------- */
export function CustomerProfilePage() {
  const { customerId } = useParams({
    from: '/_private/customers/$customerId/'
  });
  const { i18n } = useTranslation();
  const { data: customerdata } = useGetCustomerById({ customerId });
  const customer = customerdata?.data;
  const { openDrawer } = useStore();

  const [page, setPage] = useState(INITIAL_PAGE);
  const [pageSize, setPageSize] = useState(PAGE_SIZES[0]);

  const { data: ordersData } = useGetCustomerOrders({
    customerId,
    queryParamsInput: { page, limit: pageSize }
  });

  const orders = ordersData?.data?.nodes ?? [];
  const totalRecords = ordersData?.data?.pageInfo?.totalCount ?? 0;

  const handlePageSizeChange = (size: number) => {
    setPageSize(size);
    setPage(INITIAL_PAGE);
  };

  /* ----------------------------- HANDLERS ----------------------------------- */
  const handleOnclick = () => {
    router.navigate({ to: `/customers` });
  };

  return (
    <>
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
        <div className="flex items-center gap-3 mb-3">
          <Button
            variant="ghost"
            size="icon"
            className="text-(--muted-foreground)"
            onClick={handleOnclick}
          >
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <h1 className="text-2xl font-heading font-bold flex-1">
            {i18n.t('customers.profile')}
          </h1>
          {/* ── Action buttons ── */}
          <div className="flex items-center gap-1.5">
            {' '}
            <Button
              variant="outline"
              className="gradient-primary text-white rounded-full shadow-amber"
              onClick={() => openDrawer(`customerDrawer-${customer?.id}`)}
            >
              <Pencil className="h-3.5 w-3.5" />
              {i18n.t('common.edit')}
            </Button>
          </div>
        </div>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '320px 1fr',
            gap: 24,
            height: 'calc(100vh - 140px)'
          }}
          className="max-lg:grid-cols-1! max-lg:h-auto! "
        >
          {/* LEFT */}
          <CustomerInfo />
          {/* RIGHT */}
          <div className="glass-card h-full flex flex-col overflow-hidden">
            <div className="flex-1 min-h-0">
              <CustomersOrdersTable data={orders} />
            </div>
            <PaginationBar
              page={page}
              pageSize={pageSize}
              totalRecords={totalRecords}
              pageSizes={PAGE_SIZES}
              onPageChange={setPage}
              onPageSizeChange={handlePageSizeChange}
            />
          </div>
        </div>
        <CustomerDrawer customer={customer ?? null} />
      </motion.div>
    </>
  );
}
