/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */
import { useTranslation } from 'react-i18next';
import { FileText } from 'lucide-react';
import { DeleteModal } from '@shared/components/ui/delete-model';
import type { Report } from '@shared/types/reports';

/* -------------------------------------------------------------------------- */
/*                                   Types                                    */
/* -------------------------------------------------------------------------- */
type ReportDeleteModalProps = {
  open: boolean;
  report: Report | null;
  onClose: () => void;
  onConfirm: () => void;
  isDeleting?: boolean;
};

/* -------------------------------------------------------------------------- */
/*                                 Component                                  */
/* -------------------------------------------------------------------------- */
export function ReportDeleteModal({ open, report, onClose, onConfirm, isDeleting }: ReportDeleteModalProps) {
  const { t, i18n } = useTranslation();
  if (!report) return null;

  const monthName = new Intl.DateTimeFormat(i18n.language, { month: 'long' })
    .format(new Date(report.year, report.month - 1, 1));
  const period = `${monthName.charAt(0).toUpperCase() + monthName.slice(1)} ${report.year}`;

  return (
    <DeleteModal
      open={open}
      onClose={onClose}
      onConfirm={onConfirm}
      isDeleting={isDeleting}
      title={t('reports.deleteModal.title')}
      description={t('reports.deleteModal.description')}
      itemName={`${t('reports.monthlyTitle')} — ${period}`}
    >
      <div
        style={{
          marginTop: 8, padding: '10px 12px',
          background: 'var(--accent)',
          border: '1px solid var(--border)',
          borderRadius: 'var(--radius)',
          display: 'flex', alignItems: 'center', gap: 10,
        }}
      >
        <div
          style={{
            width: 32, height: 32, borderRadius: 'var(--radius)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            background: 'var(--badge-active-bg)', color: 'var(--primary)',
          }}
        >
          <FileText size={16} />
        </div>
        <div style={{ minWidth: 0, flex: 1 }}>
          <div style={{ fontFamily: 'var(--font)', fontSize: 12, fontWeight: 600, color: 'var(--foreground)' }}>
            {t('reports.monthlyTitle')}
          </div>
          <div style={{ fontFamily: 'var(--font)', fontSize: 11, color: 'var(--muted-foreground)' }}>
            {period}
          </div>
        </div>
      </div>
    </DeleteModal>
  );
}
