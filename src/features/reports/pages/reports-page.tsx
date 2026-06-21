/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { FileText, Sparkles } from 'lucide-react';
import { cn } from '@lib/utils';
import { useStore } from '@shared/store';
import { useFilters } from '@shared/hooks/use-filters';
import { PageHeader } from '@shared/components/ui/page-header';
import { FilterBar } from '@shared/components/ui/filter-bar';
import { PaginationBar } from '@shared/components/ui/pagination-bar';
import { INITIAL_PAGE, PAGE_SIZES } from '@shared/constants/page-sizes';
import { useGetReports } from '../api/get-reports';
import { useGetGeneratingReports } from '../api/get-generating';
import { useDeleteReportMutation } from '../api/delete-report';
import { useReportsFilterConfigs } from '../constants/filter-configs';
import { ReportCard } from '../components/ReportCard';
import { ReportCardGenerating } from '../components/ReportCardGenerating';
import { ReportCardsSkeleton } from '../components/ReportCardsSkeleton';
import { GenerateReportModal } from '../components/GenerateReportModal';
import { ReportDeleteModal } from '../components/ReportDeleteModal';
import { PdfViewerModal } from '../components/PdfViewerModal';
import type { Report } from '@shared/types/reports';

/* -------------------------------------------------------------------------- */
/*                                  Constants                                 */
/* -------------------------------------------------------------------------- */
const INITIAL_FILTERS = { year: '', month: '', archived: '' };

/* -------------------------------------------------------------------------- */
/*                                    Page                                    */
/* -------------------------------------------------------------------------- */
export default function ReportsPage() {
  const { i18n } = useTranslation();
  const [generateOpen, setGenerateOpen] = useState(false);
  const [viewerOpen, setViewerOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [selected, setSelected] = useState<Report | null>(null);
  const [page, setPage] = useState(INITIAL_PAGE);
  const [pageSize, setPageSize] = useState(PAGE_SIZES[0]);

  const sidebarCollapsed = useStore((s) => s.sidebarCollapsed);
  const { filters, setFilter, resetFilters, activeCount } =
    useFilters(INITIAL_FILTERS);
  const filterConfigs = useReportsFilterConfigs();

  const { data, isLoading } = useGetReports({
    queryParamsInput: {
      page,
      limit: pageSize,
      year: filters.year ? Number(filters.year) : undefined,
      month: filters.month ? Number(filters.month) : undefined,
      archived: filters.archived ? filters.archived === 'true' : undefined
    }
  });

  const { data: generatingData } = useGetGeneratingReports();

  const reports = data?.data?.nodes ?? [];
  const generatingReports = generatingData?.data ?? [];
  const total = data?.data?.pageInfo?.totalCount ?? 0;
  const deleteMutation = useDeleteReportMutation();

  const handlePageChange = (p: number) => setPage(p);
  const handlePageSizeChange = (size: number) => {
    setPageSize(size);
    setPage(INITIAL_PAGE);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="pb-20"
    >
      <PageHeader
        title={i18n.t('reports.title')}
        actions={
          <button
            onClick={() => setGenerateOpen(true)}
            className="gradient-primary shadow-amber"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 6,
              padding: '8px 16px',
              borderRadius: 'var(--radius)',
              border: 'none',
              color: 'var(--primary-foreground)',
              fontFamily: 'var(--font)',
              fontWeight: 700,
              fontSize: 13,
              cursor: 'pointer'
            }}
          >
            <Sparkles size={14} /> {i18n.t('reports.generate')}
          </button>
        }
      />

      <div className="overflow-hidden mb-4 bg-transparent border-0">
        <FilterBar
          filters={filterConfigs}
          values={filters}
          onChange={(k, v) => {
            setFilter(k as keyof typeof INITIAL_FILTERS, v);
            setPage(INITIAL_PAGE);
          }}
          onReset={() => {
            resetFilters();
            setPage(INITIAL_PAGE);
          }}
          activeCount={activeCount}
          totalResults={total}
        />
      </div>

      {isLoading ? (
        <ReportCardsSkeleton />
      ) : reports.length === 0 && generatingReports.length === 0 ? (
        <div
          className="glass-card"
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 12,
            padding: '48px 24px',
            textAlign: 'center'
          }}
        >
          <div
            style={{
              width: 56,
              height: 56,
              borderRadius: 'var(--radius)',
              background: 'var(--badge-active-bg)',
              color: 'var(--primary)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}
          >
            <FileText size={26} />
          </div>
          <div
            style={{
              fontFamily: 'var(--font)',
              fontSize: 15,
              fontWeight: 700,
              color: 'var(--foreground)'
            }}
          >
            {i18n.t('reports.empty')}
          </div>
          <div
            style={{
              fontFamily: 'var(--font)',
              fontSize: 13,
              color: 'var(--muted-foreground)'
            }}
          >
            {i18n.t('reports.emptyDesc')}
          </div>
        </div>
      ) : (
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
            gap: 12
          }}
        >
          {generatingReports.map((g) => (
            <ReportCardGenerating
              key={`generating-${g.year}-${g.month}`}
              report={g}
            />
          ))}
          {reports.map((report) => (
            <ReportCard
              key={report.id}
              report={report}
              onView={(r) => {
                setSelected(r);
                setViewerOpen(true);
              }}
              onDelete={(r) => {
                setSelected(r);
                setDeleteOpen(true);
              }}
            />
          ))}
        </div>
      )}

      {total > 0 && (
        <div
          className={cn(
            'fixed bottom-0 right-0 z-30  border-(--border)',
            sidebarCollapsed ? 'left-0 lg:left-18' : 'left-0 lg:left-65'
          )}
        >
          <PaginationBar
            page={page}
            pageSize={pageSize}
            pageSizes={PAGE_SIZES}
            totalRecords={total}
            onPageChange={handlePageChange}
            onPageSizeChange={handlePageSizeChange}
          />
        </div>
      )}

      <GenerateReportModal
        open={generateOpen}
        onClose={() => setGenerateOpen(false)}
      />
      <PdfViewerModal
        open={viewerOpen}
        report={selected}
        onClose={() => setViewerOpen(false)}
      />
      <ReportDeleteModal
        open={deleteOpen}
        report={selected}
        onClose={() => setDeleteOpen(false)}
        isDeleting={deleteMutation.isPending}
        onConfirm={() => {
          if (!selected) return;
          deleteMutation.mutate({ id: selected.id }, {
            onSuccess: () => {
              setDeleteOpen(false);
              setSelected(null);
            }
          });
        }}
      />
    </motion.div>
  );
}
