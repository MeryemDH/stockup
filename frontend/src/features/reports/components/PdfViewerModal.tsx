/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */
import { useEffect, useState } from 'react';
import { Download, X, FileX, FileText, Loader2 } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import type { Report } from '@shared/types/reports';
import { downloadPdf } from '@shared/helpers/download-pdf.helper';

/* -------------------------------------------------------------------------- */
/*                                   Types                                    */
/* -------------------------------------------------------------------------- */
type PdfViewerModalProps = {
  open: boolean;
  report: Report | null;
  onClose: () => void;
};

/* -------------------------------------------------------------------------- */
/*                                 Component                                  */
/* -------------------------------------------------------------------------- */
export function PdfViewerModal({ open, report, onClose }: PdfViewerModalProps) {
  const { i18n } = useTranslation();

  /*************************************HOOKS************************************* */
  const [isDownloading, setIsDownloading] = useState(false);

  useEffect(() => {
    if (!open) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handler);
    return () => document.removeEventListener('keydown', handler);
  }, [open, onClose]);

  if (!open || !report) return null;

  const monthName = new Intl.DateTimeFormat(i18n.language, { month: 'long' })
    .format(new Date(report.year, report.month - 1, 1));
  const period = `${monthName.charAt(0).toUpperCase() + monthName.slice(1)} ${report.year}`;
  const title = `${i18n.t('reports.monthlyTitle')} — ${period}`;

  /*********************************HANDLERS************************************ */
  const handleDownload = async () => {
    if (!report?.pdfUrl || isDownloading) return;
    setIsDownloading(true);
    try {
      await downloadPdf(report.pdfUrl, `report-${report.year}-${String(report.month).padStart(2, '0')}.pdf`);
    } finally {
      setIsDownloading(false);
    }
  };

  return (
    /******************************** RENDERING ******************************* */
    <div
      style={{
        position: 'fixed', inset: 0, zIndex: 70,
        display: 'flex', flexDirection: 'column',
        background: 'var(--overlay-bg)',
      }}
    >
      <div
        style={{
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          padding: '12px 18px',
          background: 'var(--card)',
          borderBottom: '1px solid var(--border)',
          gap: 12,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, minWidth: 0 }}>
          <div
            style={{
              width: 36, height: 36, borderRadius: 'var(--radius)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              background: 'var(--badge-active-bg)', color: 'var(--primary)', flexShrink: 0,
            }}
          >
            <FileText size={16} />
          </div>
          <div style={{ minWidth: 0 }}>
            <p style={{ margin: 0, fontFamily: 'var(--font)', fontSize: 14, fontWeight: 700, color: 'var(--foreground)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
              {title}
            </p>
            <p style={{ margin: 0, fontFamily: 'var(--font)', fontSize: 12, color: 'var(--muted-foreground)' }}>
              {period}
            </p>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <button
            onClick={handleDownload}
            disabled={isDownloading}
            style={{
              display: 'flex', alignItems: 'center', gap: 6,
              padding: '7px 14px', background: 'var(--accent)',
              border: '1px solid var(--border)', borderRadius: 'var(--radius)',
              color: 'var(--foreground)', fontFamily: 'var(--font)', fontWeight: 600, fontSize: 12,
              cursor: isDownloading ? 'wait' : 'pointer', transition: 'all 0.15s',
            }}
          >
            {isDownloading ? <Loader2 size={13} className="animate-spin" /> : <Download size={13} />}
            {i18n.t('reports.download')}
          </button>
          <button
            onClick={onClose}
            style={{
              display: 'flex', alignItems: 'center', gap: 6,
              padding: '7px 12px', background: 'transparent',
              border: '1px solid var(--border)', borderRadius: 'var(--radius)',
              color: 'var(--muted-foreground)', fontFamily: 'var(--font)', fontWeight: 600, fontSize: 12,
              cursor: 'pointer', transition: 'all 0.15s',
            }}
          >
            <X size={14} /> {i18n.t('forms.cancel')}
            <span
              style={{
                marginLeft: 4, padding: '1px 6px', borderRadius: 4,
                background: 'var(--muted)', color: 'var(--muted-foreground)',
                fontSize: 10, fontWeight: 700,
              }}
            >
              Esc
            </span>
          </button>
        </div>
      </div>

      <div style={{ flex: 1, overflow: 'hidden', background: 'var(--background)' }}>
        {report.pdfUrl ? (
          <iframe src={report.pdfUrl} title={title} style={{ width: '100%', height: '100%', border: 'none' }} />
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', gap: 12, color: 'var(--muted-foreground)' }}>
            <FileX size={48} style={{ opacity: 0.4 }} />
            <p style={{ fontFamily: 'var(--font)', fontSize: 13 }}>{i18n.t('reports.pdfUnavailable')}</p>
          </div>
        )}
      </div>
    </div>
  );
}
