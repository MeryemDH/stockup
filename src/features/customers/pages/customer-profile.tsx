/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */

import { useTranslation } from 'react-i18next';
import { useParams } from '@tanstack/react-router';
import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import { Button } from '@shared/components/ui/button';
import { CustomerDrawer } from '../components/customer-drawer';
import { useGetCustomerById } from '../api/get-customer';
import { CustomersOrdersTable } from '../components/customer-orders-table';
import { PaginationBar } from '@shared/components/ui/pagination-bar';
import CustomerInfo from '../components/customer-info';
import { router } from '@shared/provider/RouterProvider';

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
  const customerOrders: [] = [];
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
          <h1 className="text-2xl font-heading font-bold">
            {i18n.t('customers.profile')}
          </h1>
        </div>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '320px 1fr',
            gap: 24,
            height: 'calc(100vh - 140px)'
          }}
          className="max-lg:grid-cols-1!"
        >
          {/* LEFT */}
          <CustomerInfo />
          {/* RIGHT */}
          <div className="glass-card h-full flex flex-col overflow-hidden">
            <CustomersOrdersTable data={customerOrders} />
            <PaginationBar
              page={1}
              pageSize={10}
              totalRecords={0}
              pageSizes={[10, 20, 50]}
              onPageChange={() => {}}
              onPageSizeChange={() => {}}
            />
          </div>
        </div>
        <CustomerDrawer customer={customer ?? null} />
      </motion.div>
    </>
  );
}
