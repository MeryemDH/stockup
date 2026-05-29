import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'framer-motion';
import { useGetSuggestedProducts } from '../api/get-suggested-products';
import { useFilters } from '@shared/hooks/use-filters';
import { INITIAL_SUGGESTED_PRODUCTS_FILTERS } from '@shared/constants/initial-filters';
import { PaginationBar } from '@shared/components/ui/pagination-bar';
import { Loader } from '@shared/components/ui/loader';
import { EmptyState } from '@shared/components/ui/empty-state';
import { PAGE_SIZES, INITIAL_PAGE } from '@shared/constants/page-sizes';
import { PageHeader } from '@shared/components/ui/page-header';
import { FilterBar } from '@shared/components/ui/filter-bar';
import { SuggestionCard } from '../components/suggestion-card';
import { useSuggestedProductsFilterConfigs } from '../constants/filter-config';

/* -------------------------------------------------------------------------- */
/*                          SuggestedProductsPage                             */
/* -------------------------------------------------------------------------- */

export function SuggestedProductsPage() {
  const { i18n } = useTranslation();
  const [page, setPage] = useState(INITIAL_PAGE);
  const [pageSize, setPageSize] = useState(PAGE_SIZES[0]);
  const { filters, setFilter, resetFilters, activeCount } = useFilters(
    INITIAL_SUGGESTED_PRODUCTS_FILTERS
  );

  const filterConfigs = useSuggestedProductsFilterConfigs();

  const { data, isPending } = useGetSuggestedProducts({
    queryParamsInput: {
      page,
      limit: pageSize,
      ...(filters.search && { search: filters.search })
    }
  });

  const records = data?.data.nodes ?? [];
  const totalRecords = data?.data.pageInfo?.totalCount ?? 0;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="flex flex-col gap-6"
    >
      <PageHeader title={i18n.t('suggestedProducts.title')} />

      {/* Content */}
      <div className="glass-card overflow-hidden">
        <FilterBar
          filters={filterConfigs}
          values={filters}
          onChange={(k, v) => {
            setFilter(k as keyof typeof INITIAL_SUGGESTED_PRODUCTS_FILTERS, v as string);
            setPage(INITIAL_PAGE);
          }}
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
            <div className="grid gap-4 p-4 sm:grid-cols-2 lg:grid-cols-3">
              <AnimatePresence mode="popLayout">
                {records.map((suggestion, i) => (
                  <motion.div
                    key={suggestion.id}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.25, delay: i * 0.04 }}
                  >
                    <SuggestionCard suggestion={suggestion} />
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>

            <div className="px-4">
              <PaginationBar
                page={page}
                pageSize={pageSize}
                totalRecords={totalRecords}
                pageSizes={PAGE_SIZES}
                onPageChange={setPage}
                onPageSizeChange={setPageSize}
              />
            </div>
          </>
        )}
      </div>
    </motion.div>
  );
}
