/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { FileText, X, Loader2, Sparkles } from 'lucide-react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from '@shared/components/ui/select';
import { useGenerateReportMutation } from '../api/generate-report';

/* -------------------------------------------------------------------------- */
/*                                   Types                                    */
/* -------------------------------------------------------------------------- */
type GenerateReportModalProps = {
  open: boolean;
  onClose: () => void;
};

/* -------------------------------------------------------------------------- */
/*                                 Component                                  */
/* -------------------------------------------------------------------------- */
export function GenerateReportModal({
  open,
  onClose
}: GenerateReportModalProps) {
  const { i18n } = useTranslation();

  /*************************************HOOKS************************************* */
  const now = new Date();
  const [selectedMonth, setSelectedMonth] = useState(
    String(now.getMonth() + 1)
  );
  const [selectedYear, setSelectedYear] = useState(String(now.getFullYear()));

  const { mutate, isPending } = useGenerateReportMutation();

  if (!open) return null;

  const monthNames = Array.from({ length: 12 }, (_, i) =>
    new Intl.DateTimeFormat(i18n.language, { month: 'long' }).format(
      new Date(2024, i, 1)
    )
  );

  const currentYear = now.getFullYear();
  const years = Array.from({ length: 5 }, (_, i) => currentYear - 3 + i);

  /*********************************HANDLERS************************************ */
  const handleGenerate = () => {
    const month = Number(selectedMonth);
    const year = Number(selectedYear);
    mutate(
      { body: { month, year } },
      {
        onSuccess: () => {
          onClose();
          const d = new Date();
          setSelectedMonth(String(d.getMonth() + 1));
          setSelectedYear(String(d.getFullYear()));
        }
      }
    );
  };

  return (
    /******************************** RENDERING ******************************* */
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 60,
        background: 'var(--overlay-bg)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 16
      }}
      onClick={onClose}
    >
      <div
        className="glass-card"
        style={{
          width: '100%',
          maxWidth: 480,
          background: 'var(--card)',
          display: 'flex',
          flexDirection: 'column'
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 12,
            padding: '16px 18px',
            borderBottom: '1px solid var(--border)'
          }}
        >
          <div
            style={{
              width: 36,
              height: 36,
              borderRadius: 'var(--radius)',
              background: 'var(--badge-active-bg)',
              color: 'var(--primary)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}
          >
            <FileText size={18} />
          </div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <h3
              style={{
                margin: 0,
                fontFamily: 'var(--font)',
                fontSize: 15,
                fontWeight: 700,
                color: 'var(--foreground)'
              }}
            >
              {i18n.t('reports.generateModal.title')}
            </h3>
            <p
              style={{
                margin: 0,
                fontFamily: 'var(--font)',
                fontSize: 12,
                color: 'var(--muted-foreground)'
              }}
            >
              {i18n.t('reports.generateModal.subtitle')}
            </p>
          </div>
          <button
            onClick={onClose}
            aria-label="Close"
            style={{
              border: '1px solid var(--border)',
              background: 'transparent',
              color: 'var(--muted-foreground)',
              borderRadius: 'var(--radius)',
              padding: 6,
              cursor: 'pointer',
              transition: 'all 0.15s',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}
          >
            <X size={16} />
          </button>
        </div>

        {/* Body */}
        <div style={{ padding: 18 }}>
          <label
            style={{
              display: 'block',
              fontFamily: 'var(--font)',
              fontSize: 12,
              fontWeight: 600,
              color: 'var(--muted-foreground)',
              marginBottom: 8
            }}
          >
            {i18n.t('reports.generateModal.period')}
          </label>
          <div
            style={{ display: 'grid', gridTemplateColumns: '3fr 2fr', gap: 8 }}
          >
            {/* Month */}
            <Select value={selectedMonth} onValueChange={setSelectedMonth}>
              <SelectTrigger className="w-full capitalize">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="z-100">
                {monthNames.map((name, i) => (
                  <SelectItem
                    key={i + 1}
                    value={String(i + 1)}
                    className="capitalize"
                  >
                    {name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            {/* Year */}
            <Select value={selectedYear} onValueChange={setSelectedYear}>
              <SelectTrigger className="w-full">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="z-100">
                {years.map((y) => (
                  <SelectItem key={y} value={String(y)}>
                    {y}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Footer */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'flex-end',
            gap: 8,
            padding: '14px 18px',
            borderTop: '1px solid var(--border)'
          }}
        >
          <button
            onClick={onClose}
            style={{
              padding: '8px 16px',
              background: 'transparent',
              border: '1px solid var(--border)',
              borderRadius: 'var(--radius)',
              color: 'var(--foreground)',
              fontFamily: 'var(--font)',
              fontWeight: 600,
              fontSize: 13,
              cursor: 'pointer'
            }}
          >
            {i18n.t('forms.cancel')}
          </button>
          <button
            onClick={handleGenerate}
            disabled={isPending}
            className="gradient-primary"
            style={{
              padding: '8px 16px',
              border: 'none',
              borderRadius: 'var(--radius)',
              color: 'var(--primary-foreground)',
              fontFamily: 'var(--font)',
              fontWeight: 700,
              fontSize: 13,
              cursor: isPending ? 'wait' : 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: 6
            }}
          >
            {isPending ? (
              <Loader2 size={14} className="animate-spin" />
            ) : (
              <Sparkles size={14} />
            )}
            {isPending
              ? i18n.t('reports.generateModal.generating')
              : i18n.t('reports.generateModal.generate')}
          </button>
        </div>
      </div>
    </div>
  );
}
