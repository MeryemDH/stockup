/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Eye, Download, Trash2, Calendar, FileText, Loader2, BadgeCheck } from 'lucide-react';
import type { Report } from '@shared/types/reports';
import { formatDate } from '@shared/helpers/format-date-helper';
import { downloadPdf } from '@shared/helpers/download-pdf.helper';

/* -------------------------------------------------------------------------- */
/*                                   Types                                    */
/* -------------------------------------------------------------------------- */
type ReportCardProps = {
  report: Report;
  onView: (r: Report) => void;
  onDelete: (r: Report) => void;
};

/* -------------------------------------------------------------------------- */
/*                                 Component                                  */
/* -------------------------------------------------------------------------- */
export function ReportCard({ report, onView, onDelete }: ReportCardProps) {
  const { i18n } = useTranslation();

  /*************************************HOOKS************************************* */
  const [isDownloading, setIsDownloading] = useState(false);

  const monthName = new Intl.DateTimeFormat(i18n.language, { month: 'long' })
    .format(new Date(report.year, report.month - 1, 1));
  const period = `${monthName.charAt(0).toUpperCase() + monthName.slice(1)} ${report.year}`;

  /*********************************HANDLERS************************************ */
  const handleDownload = async () => {
    if (isDownloading) return;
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
      className="glass-card"
      style={{
        overflow: 'hidden',
        padding: 0,
        display: 'flex',
        flexDirection: 'column',
        transition: 'border-color 0.2s, transform 0.2s, box-shadow 0.2s',
      }}
      onMouseEnter={(e) => {
        const el = e.currentTarget as HTMLDivElement;
        el.style.borderColor = 'var(--primary)';
        el.style.transform = 'translateY(-2px)';
        el.style.boxShadow = '0 10px 28px color-mix(in oklch, var(--primary) 16%, transparent)';
      }}
      onMouseLeave={(e) => {
        const el = e.currentTarget as HTMLDivElement;
        el.style.borderColor = 'var(--border)';
        el.style.transform = 'translateY(0)';
        el.style.boxShadow = '';
      }}
    >
      {/* Preview zone */}
      <div
        style={{
          position: 'relative',
          height: 130,
          background: 'linear-gradient(135deg, color-mix(in oklch, var(--primary) 22%, transparent) 0%, color-mix(in oklch, #fbbf24 14%, transparent) 50%, color-mix(in oklch, #3b82f6 18%, transparent) 100%)',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '16px 18px 14px',
          overflow: 'hidden',
        }}
      >
        {/* Decorative circles */}
        <div style={{
          position: 'absolute', top: -20, right: -20,
          width: 100, height: 100, borderRadius: '50%',
          background: 'color-mix(in oklch, var(--primary) 10%, transparent)',
        }} />
        <div style={{
          position: 'absolute', bottom: -30, left: 30,
          width: 80, height: 80, borderRadius: '50%',
          background: 'color-mix(in oklch, #3b82f6 8%, transparent)',
        }} />

        {/* Top row: icon + badge */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', position: 'relative' }}>
          <div style={{
            width: 36, height: 36, borderRadius: 10,
            background: 'color-mix(in oklch, var(--primary) 16%, var(--card))',
            border: '1px solid color-mix(in oklch, var(--primary) 25%, transparent)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: 'var(--primary)',
          }}>
            <FileText size={17} />
          </div>

          <span style={{
            padding: '3px 10px',
            borderRadius: 9999,
            fontSize: 11,
            fontWeight: 600,
            fontFamily: 'var(--font)',
            background: 'color-mix(in oklch, #3b82f6 14%, var(--card))',
            color: '#3b82f6',
            border: '1px solid color-mix(in oklch, #3b82f6 30%, transparent)',
            display: 'inline-flex',
            alignItems: 'center',
            gap: 4,
          }}>
            <BadgeCheck size={12} />
            {i18n.t('reports.statuses.READY')}
          </span>
        </div>

        {/* Period overlaid at bottom */}
        <div style={{ position: 'relative' }}>
          <div style={{
            fontSize: 11,
            fontWeight: 500,
            color: 'var(--muted-foreground)',
            fontFamily: 'var(--font)',
            marginBottom: 2,
            textTransform: 'uppercase',
            letterSpacing: '0.08em',
          }}>
            {i18n.t('reports.monthlyTitle')}
          </div>
          <div style={{
            fontSize: 22,
            fontWeight: 800,
            color: 'var(--foreground)',
            fontFamily: 'var(--font)',
            lineHeight: 1.1,
            letterSpacing: '-0.3px',
          }}>
            {period}
          </div>
        </div>
      </div>

      {/* Meta + actions */}
      <div style={{ padding: '14px 18px 16px', display: 'flex', flexDirection: 'column', gap: 12 }}>
        {/* Date + status */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{
            display: 'flex', alignItems: 'center', gap: 5,
            color: 'var(--muted-foreground)',
            fontFamily: 'var(--font)', fontSize: 12,
          }}>
            <Calendar size={12} />
            <span>{formatDate(report.generatedAt, 'dd MMM yyyy', i18n.language)}</span>
          </div>

          <span style={{
            fontSize: 12,
            fontFamily: 'var(--font)',
            color: 'var(--muted-foreground)',
          }}>
            {formatDate(report.generatedAt, 'HH:mm', i18n.language)}
          </span>
        </div>

        {/* Buttons */}
        <div style={{ display: 'flex', gap: 6 }}>

          <button
            onClick={() => onView(report)}
            style={{
              flex: 1, padding: '8px 0',
              background: 'color-mix(in oklch, var(--primary) 12%, var(--card))',
              border: '1px solid color-mix(in oklch, var(--primary) 30%, transparent)',
              borderRadius: 'var(--radius)',
              color: 'var(--primary)',
              fontFamily: 'var(--font)', fontWeight: 700, fontSize: 12,
              cursor: 'pointer', transition: 'all 0.15s',
              display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 5,
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = 'color-mix(in oklch, var(--primary) 20%, var(--card))';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = 'color-mix(in oklch, var(--primary) 12%, var(--card))';
            }}
          >
            <Eye size={13} />
            {i18n.t('reports.view')}
          </button>


          <button
            onClick={handleDownload}
            disabled={isDownloading}
            style={{
              flex: 1, padding: '8px 0',
              background: 'color-mix(in oklch, #3b82f6 12%, var(--card))',
              border: '1px solid color-mix(in oklch, #3b82f6 30%, transparent)',
              borderRadius: 'var(--radius)',
              color: '#3b82f6',
              fontFamily: 'var(--font)', fontWeight: 600, fontSize: 12,
              cursor: isDownloading ? 'wait' : 'pointer', transition: 'all 0.15s',
              display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 5,
              opacity: isDownloading ? 0.6 : 1,
            }}
            onMouseEnter={(e) => {
              if (isDownloading) return;
              e.currentTarget.style.background = 'color-mix(in oklch, #3b82f6 20%, var(--card))';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = 'color-mix(in oklch, #3b82f6 12%, var(--card))';
            }}
          >
            {isDownloading ? <Loader2 size={13} className="animate-spin" /> : <Download size={13} />}
            {i18n.t('reports.download')}
          </button>


          <button
            onClick={() => onDelete(report)}
            style={{
              padding: '8px 11px',
              background: 'color-mix(in oklch, var(--destructive) 10%, var(--card))',
              border: '1px solid color-mix(in oklch, var(--destructive) 25%, transparent)',
              borderRadius: 'var(--radius)',
              color: 'var(--destructive)',
              cursor: 'pointer', transition: 'all 0.15s',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = 'color-mix(in oklch, var(--destructive) 18%, var(--card))';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = 'color-mix(in oklch, var(--destructive) 10%, var(--card))';
            }}
          >
            <Trash2 size={13} />
          </button>
        </div>
      </div>
    </div>
  );
}
