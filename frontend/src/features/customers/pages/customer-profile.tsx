/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */

import { useTranslation } from 'react-i18next';
import { useParams } from '@tanstack/react-router';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  Pencil,
  ShieldOff,
  ShieldCheck as ShieldOn
} from 'lucide-react';
import { Button } from '@shared/components/ui/button';
import { CustomerDrawer } from '../components/customer-drawer';
import { useGetCustomerById } from '../api/get-customer';
import { CustomersOrdersTable } from '../components/customer-orders-table';
import { PaginationBar } from '@shared/components/ui/pagination-bar';
import CustomerInfo from '../components/customer-info';
import { router } from '@shared/provider/RouterProvider';
import { UserAccountStatus } from '@shared/types/enum';
import { useStore } from '@shared/store';
import { PAGE_SIZES } from '@shared/constants/page-sizes';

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
  const { openDrawer } = useStore();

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
              className=" inline-flex items-center justify-center gap-1.5 py-2 rounded-md text-[13px] font-semibold transition-colors text-(--foreground) hover:text-(--primary)"
              onClick={() => openDrawer(`customerDrawer-${customer?.id}`)}
            >
              <Pencil className="h-3.5 w-3.5" />
              {i18n.t('common.edit')}
            </Button>
            <Button
              variant="outline"
              className="inline-flex items-center justify-center gap-1.5 py-2 rounded-md text-[13px] font-semibold transition-colors text-(--foreground) hover:text-(--primary)"
              style={{
                borderColor:
                  customer?.accountStatus === UserAccountStatus.ACTIVE
                    ? 'var(--destructive)'
                    : 'var(--border)',
                color:
                  customer?.accountStatus === UserAccountStatus.ACTIVE
                    ? 'var(--destructive)'
                    : 'var(--foreground)'
              }}
            >
              {customer?.accountStatus === UserAccountStatus.ACTIVE ? (
                <>
                  <ShieldOff className="h-3.5 w-3.5" />{' '}
                  {i18n.t('customers.block')}
                </>
              ) : (
                <>
                  <ShieldOn className="h-3.5 w-3.5" />{' '}
                  {i18n.t('customers.unblock')}
                </>
              )}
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
          className="max-lg:grid-cols-1! max-lg:h-auto!"
        >
          {/* LEFT */}
          <CustomerInfo />
          {/* RIGHT */}
          <div className="glass-card h-full flex flex-col">
            <CustomersOrdersTable data={customerOrders} />
            <PaginationBar
              page={1}
              pageSize={10}
              totalRecords={0}
              pageSizes={PAGE_SIZES}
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
