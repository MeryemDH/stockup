import { useState, useRef, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import {
  Calendar as CalendarIcon,
  ChevronLeft,
  ChevronRight,
  X
} from 'lucide-react';
import { Label } from './label';

/* -------------------------------------------------------------------------- */
/*                                   Types                                    */
/* -------------------------------------------------------------------------- */
interface DatePickerPopupProps {
  value: string;
  onChange: (date: string) => void;
  label?: string;
  placeholder?: string;
  minDate?: string;
  maxDate?: string;
  error?: string;
  disabled?: boolean;
}

/* -------------------------------------------------------------------------- */
/*                                 Constants                                  */
/* -------------------------------------------------------------------------- */
const DAYS_OF_WEEK = ['Lu', 'Ma', 'Me', 'Je', 'Ve', 'Sa', 'Di'];
const MONTHS_FR = [
  'Janvier',
  'Février',
  'Mars',
  'Avril',
  'Mai',
  'Juin',
  'Juillet',
  'Août',
  'Septembre',
  'Octobre',
  'Novembre',
  'Décembre'
];
const MONTHS_EN = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December'
];

const toISO = (y: number, m: number, d: number) =>
  `${y}-${String(m + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;

const getCalendarDays = (year: number, month: number): (number | null)[] => {
  const firstDay = new Date(year, month, 1).getDay();
  const startOffset = firstDay === 0 ? 6 : firstDay - 1;
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const days: (number | null)[] = [];
  for (let i = 0; i < startOffset; i++) days.push(null);
  for (let d = 1; d <= daysInMonth; d++) days.push(d);
  while (days.length < 42) days.push(null);
  return days;
};

/* -------------------------------------------------------------------------- */
/*                                 Component                                  */
/* -------------------------------------------------------------------------- */
export function DatePickerPopup({
  value,
  onChange,
  label,
  placeholder,
  minDate,
  maxDate,
  error,
  disabled
}: DatePickerPopupProps) {
  const { i18n } = useTranslation();
  const months = i18n.language?.startsWith('en') ? MONTHS_EN : MONTHS_FR;
  const locale = i18n.language?.startsWith('en') ? 'en-US' : 'fr-FR';

  const [isOpen, setIsOpen] = useState(false);
  const [viewYear, setViewYear] = useState(() =>
    value ? new Date(value).getFullYear() : new Date().getFullYear()
  );
  const [viewMonth, setViewMonth] = useState(() =>
    value ? new Date(value).getMonth() : new Date().getMonth()
  );
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    const handler = (e: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      )
        setIsOpen(false);
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, [isOpen]);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    document.addEventListener('keydown', handler);
    return () => document.removeEventListener('keydown', handler);
  }, []);

  const isDisabled = (y: number, m: number, d: number) => {
    const iso = toISO(y, m, d);
    if (minDate && iso < minDate) return true;
    if (maxDate && iso > maxDate) return true;
    return false;
  };

  const isToday = (y: number, m: number, d: number) => {
    const t = new Date();
    return t.getFullYear() === y && t.getMonth() === m && t.getDate() === d;
  };

  const isSelected = (y: number, m: number, d: number) =>
    value === toISO(y, m, d);

  const prevMonth = () => {
    if (viewMonth === 0) {
      setViewMonth(11);
      setViewYear((y) => y - 1);
    } else setViewMonth((m) => m - 1);
  };

  const nextMonth = () => {
    if (viewMonth === 11) {
      setViewMonth(0);
      setViewYear((y) => y + 1);
    } else setViewMonth((m) => m + 1);
  };

  const handleDayClick = (d: number) => {
    if (isDisabled(viewYear, viewMonth, d)) return;
    onChange(toISO(viewYear, viewMonth, d));
    setIsOpen(false);
  };

  const displayValue = value
    ? new Date(value + 'T00:00:00').toLocaleDateString(locale, {
        day: '2-digit',
        month: 'long',
        year: 'numeric'
      })
    : '';

  return (
    <div ref={containerRef} style={{ position: 'relative', width: '100%' }}>
      {label && (
        <Label className="text-sm font-medium mb-1.5 block" required error={!!error}>
          {label}
        </Label>
      )}
      <button
        type="button"
        disabled={disabled}
        onClick={() => !disabled && setIsOpen((o) => !o)}
        className="w-full flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-left transition-colors"
        style={{
          background: 'var(--background)',
          border: `1px solid ${isOpen ? 'var(--primary)' : error ? 'var(--destructive)' : 'var(--input)'}`,
          color: value ? 'var(--foreground)' : 'var(--muted-foreground)',
          fontWeight: value ? 500 : 400,
          fontSize: 14,
          cursor: disabled ? 'not-allowed' : 'pointer',
          opacity: disabled ? 0.5 : 1,
          boxShadow: isOpen ? '0 0 0 3px var(--primary)/ 0.18)' : 'none'
        }}
      >
        <CalendarIcon
          className="h-4 w-4"
          style={{ color: 'var(--muted-foreground)' }}
        />
        <span style={{ flex: 1 }}>{displayValue || placeholder || ''}</span>
        {value && !disabled && (
          <span
            role="button"
            tabIndex={0}
            onClick={(e) => {
              e.stopPropagation();
              onChange('');
              setIsOpen(false);
            }}
            className="p-0.5 rounded-full"
            style={{
              color: 'var(--muted-foreground)',
              display: 'inline-flex'
            }}
          >
            <X className="h-3.5 w-3.5" />
          </span>
        )}
      </button>

      {error && (
        <p className="text-xs mt-1" style={{ color: 'var(--destructive)' }}>
          {error}
        </p>
      )}

      {isOpen && (
        <div
          className="datepicker-popup"
          style={{
            position: 'absolute',
            zIndex: 60,
            top: 'calc(100% + 6px)',
            left: 0,
            width: 280,
            maxWidth: '100vw',
            background: 'var(--popover)',
            border: '1px solid var(--border)',
            borderRadius: 'var(--radius)',
            boxShadow: 'var(--shadow-lg)',
            padding: 12,
            animation: 'datepicker-in 0.15s ease-out'
          }}
        >
          {/* Header */}
          <div className="flex items-center justify-between mb-3">
            <button
              type="button"
              onClick={prevMonth}
              className="h-7 w-7 flex items-center justify-center rounded-md border transition-colors"
              style={{
                borderColor: 'var(--border)',
                color: 'var(--muted-foreground)'
              }}
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <span
              style={{
                fontSize: 13,
                fontWeight: 600,
                color: 'var(--foreground)'
              }}
            >
              {months[viewMonth]} {viewYear}
            </span>
            <button
              type="button"
              onClick={nextMonth}
              className="h-7 w-7 flex items-center justify-center rounded-md border transition-colors"
              style={{
                borderColor: 'var(--border)',
                color: 'var(--muted-foreground)'
              }}
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>

          {/* Days of week */}
          <div className="grid grid-cols-7 gap-1 mb-1">
            {DAYS_OF_WEEK.map((d) => (
              <div
                key={d}
                style={{
                  textAlign: 'center',
                  fontSize: 11,
                  fontWeight: 600,
                  color: 'var(--muted-foreground)',
                  padding: '4px 0'
                }}
              >
                {d}
              </div>
            ))}
          </div>

          {/* Calendar days */}
          <div className="grid grid-cols-7 gap-1">
            {getCalendarDays(viewYear, viewMonth).map((d, i) => {
              if (d === null) return <div key={i} />;
              const dis = isDisabled(viewYear, viewMonth, d);
              const tod = isToday(viewYear, viewMonth, d);
              const sel = isSelected(viewYear, viewMonth, d);
              return (
                <button
                  key={i}
                  type="button"
                  disabled={dis}
                  onClick={() => handleDayClick(d)}
                  style={{
                    aspectRatio: '1 / 1',
                    borderRadius: 'var(--radius)',
                    border:
                      tod && !sel
                        ? '1px solid var(--primary)'
                        : '1px solid transparent',
                    background: sel
                      ? 'linear-gradient(135deg, var(--amber-500), var(--amber-300))'
                      : 'transparent',
                    color: sel
                      ? 'var(--primary-foreground)'
                      : dis
                        ? 'var(--muted-foreground)'
                        : tod
                          ? 'var(--primary)'
                          : 'var(--foreground)',
                    fontWeight: sel || tod ? 700 : 400,
                    fontSize: 13,
                    opacity: dis ? 0.35 : 1,
                    cursor: dis ? 'not-allowed' : 'pointer',
                    transition: 'all 0.15s'
                  }}
                  onMouseEnter={(e) => {
                    if (!dis && !sel) {
                      e.currentTarget.style.background =
                        'var(--badge-active-bg)';
                      e.currentTarget.style.color = 'var(--primary)';
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (!dis && !sel) {
                      e.currentTarget.style.background = 'transparent';
                      e.currentTarget.style.color = tod
                        ? 'var(--primary)'
                        : 'var(--foreground)';
                    }
                  }}
                >
                  {d}
                </button>
              );
            })}
          </div>

          {/* Today button */}
          <div className="flex justify-end mt-2">
            <button
              type="button"
              onClick={() => {
                const t = new Date();
                const iso = toISO(t.getFullYear(), t.getMonth(), t.getDate());
                if (!isDisabled(t.getFullYear(), t.getMonth(), t.getDate())) {
                  onChange(iso);
                  setIsOpen(false);
                }
                setViewYear(t.getFullYear());
                setViewMonth(t.getMonth());
              }}
              className="px-3 py-1 rounded-md text-xs font-semibold transition-colors"
              style={{
                color: 'var(--primary)',
                background: 'transparent'
              }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.background = 'var(--badge-active-bg)')
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.background = 'transparent')
              }
            >
              {i18n.language?.startsWith('en') ? 'Today' : "Aujourd'hui"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
