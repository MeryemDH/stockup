/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { PageHeader } from '@shared/components/ui/page-header';
import { useFilters } from '@shared/hooks/use-filters';
import { FilterBar } from '@shared/components/ui/filter-bar';
import { CustomersTable } from '../components/customers-table';
import { useCustomersFilterConfigs } from '../constants/filter-config';
import { useState } from 'react';
import { CustomerNode } from '../types';
import { PAGE_SIZES } from '@shared/constants/page-sizes';
import { useGetCustomers } from '../api/get-customers';
import { UserAccountStatus } from '@shared/types/enum';
import { Loader } from '@shared/components/ui/loader';
import { EmptyState } from '@shared/components/ui/empty-state';
import { PaginationBar } from '@shared/components/ui/pagination-bar';
import { CustomerDrawer } from '../components/customer-drawer';
import { useStore } from '@shared/store';
import { router } from '@shared/provider/RouterProvider';

/* -------------------------------------------------------------------------- */
/*                                Component                                   */
/* -------------------------------------------------------------------------- */

export function CustomersPage() {
  const { i18n } = useTranslation();
  const INITIAL_FILTERS = { search: '', accountStatus: '', isVerified: '' };
  const { filters, setFilter, resetFilters, activeCount } =
    useFilters(INITIAL_FILTERS);
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(PAGE_SIZES[0]);
  const [selectedCustomer, setSelectedCustomer] = useState<CustomerNode | null>(
    null
  );
  const { openDrawer } = useStore();
  const filterConfigs = useCustomersFilterConfigs();

  /* ----------------------------- HOOKS ----------------------------------- */
  const { data: customers, isPending } = useGetCustomers({
    queryParamsInput: {
      page,
      limit: pageSize,
      ...(filters.search && { search: filters.search }),
      ...(filters.accountStatus && {
        accountStatus:
          filters.accountStatus === UserAccountStatus.ACTIVE
            ? UserAccountStatus.ACTIVE
            : UserAccountStatus.INACTIVE
      }),
      ...(filters.isVerified && { isVerified: filters.isVerified === 'true' })
    }
  });

  const records = customers?.data.nodes ?? [];
  const totalRecords = customers?.data.pageInfo?.totalCount ?? 0;

  /* ----------------------------- Handlers -------------------------------- */
  const handleEdit = (id: string) => {
    const customer = records.find((c) => c.id === id) ?? null;
    setSelectedCustomer(customer);
    openDrawer(`customerDrawer-${id}`);
  };

  const handleRowClick = (user: CustomerNode) => {
    router.navigate({
      to: `/customers/$customerId`,
      params: { customerId: user.id }
    });
  };

  /* ******************************** RENDERING ******************************* */
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <PageHeader title={i18n.t('customers.title')}
       />

      <div className="glass-card overflow-hidden">
        <FilterBar
          filters={filterConfigs}
          values={filters}
          onChange={(k, v) => setFilter(k as keyof typeof INITIAL_FILTERS, v)}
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
            <CustomersTable
              data={records}
              onEdit={handleEdit}
              onRowClick={handleRowClick}
            />
            <CustomerDrawer customer={selectedCustomer} />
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
  );
}
