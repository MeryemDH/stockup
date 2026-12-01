/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */
import { useTranslation } from 'react-i18next';
import { Loader2, Brain, FileText } from 'lucide-react';
import type { GeneratingReport } from '../types';

/* -------------------------------------------------------------------------- */
/*                                   Types                                    */
/* -------------------------------------------------------------------------- */
type Props = { report: GeneratingReport };

/* -------------------------------------------------------------------------- */
/*                                 Component                                  */
/* -------------------------------------------------------------------------- */
export function ReportCardGenerating({ report }: Props) {
  const { i18n } = useTranslation();

  /*************************************HOOKS************************************* */
  const monthName = new Intl.DateTimeFormat(i18n.language, { month: 'long' }).format(
    new Date(report.year, report.month - 1, 1),
  );
  const period = `${monthName.charAt(0).toUpperCase() + monthName.slice(1)} ${report.year}`;

  return (
    /******************************** RENDERING ******************************* */
    <div
      className="glass-card"
      style={{
        overflow: 'hidden',
        padding: 0,
        display: 'flex',
        flexDirection: 'column',
        opacity: 0.92,
      }}
    >
      {/* Preview zone */}
      <div
        style={{
          position: 'relative',
          height: 130,
          background: 'linear-gradient(135deg, color-mix(in oklch, var(--primary) 14%, transparent) 0%, color-mix(in oklch, #f59e0b 10%, transparent) 100%)',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '16px 18px 14px',
          overflow: 'hidden',
        }}
      >
        {/* Animated pulse overlay */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(90deg, transparent 0%, color-mix(in oklch, var(--primary) 8%, transparent) 50%, transparent 100%)',
            animation: 'shimmer 2s infinite',
          }}
        />

        <style>{`
          @keyframes shimmer {
            0% { transform: translateX(-100%); }
            100% { transform: translateX(100%); }
          }
        `}</style>

        {/* Top row: icon + status badge */}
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
            background: 'color-mix(in oklch, #f59e0b 14%, var(--card))',
            color: '#d97706',
            border: '1px solid color-mix(in oklch, #f59e0b 35%, transparent)',
            display: 'inline-flex',
            alignItems: 'center',
            gap: 5,
          }}>
            <Loader2 size={11} className="animate-spin" />
            {i18n.t('reports.statuses.GENERATING')}
          </span>
        </div>

        {/* Period */}
        <div style={{ position: 'relative' }}>
          <div style={{
            fontSize: 11, fontWeight: 500,
            color: 'var(--muted-foreground)',
            fontFamily: 'var(--font)',
            marginBottom: 2,
            textTransform: 'uppercase',
            letterSpacing: '0.08em',
          }}>
            {i18n.t('reports.monthlyTitle')}
          </div>
          <div style={{
            fontSize: 22, fontWeight: 800,
            color: 'var(--foreground)',
            fontFamily: 'var(--font)',
            lineHeight: 1.1,
            letterSpacing: '-0.3px',
          }}>
            {period}
          </div>
        </div>
      </div>

      {/* Footer info */}
      <div style={{ padding: '14px 18px 16px', display: 'flex', flexDirection: 'column', gap: 10 }}>
        <div style={{
          display: 'flex', alignItems: 'center', gap: 8,
          padding: '10px 14px',
          borderRadius: 'var(--radius)',
          background: 'color-mix(in oklch, #f59e0b 8%, var(--card))',
          border: '1px solid color-mix(in oklch, #f59e0b 22%, transparent)',
        }}>
          <Brain size={14} style={{ color: '#d97706', flexShrink: 0 }} />
          <span style={{
            fontFamily: 'var(--font)', fontSize: 12,
            color: 'var(--muted-foreground)', lineHeight: 1.4,
          }}>
            {i18n.t('reports.generatingDesc')}
          </span>
        </div>
      </div>
    </div>
  );
}
