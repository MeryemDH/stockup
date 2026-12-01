import {
  Calendar as CalendarIcon,
  Clock,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';

interface InlineDateTimePickerProps {
  value: string;
  onChange: (val: string) => void;
  minDateTime?: string;
  error?: string;
}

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

const toISO = (y: number, m: number, d: number) =>
  `${y}-${String(m + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;

const SELECTED_BG =
  'linear-gradient(135deg, var(--amber-500), var(--amber-300))';

export function InlineDateTimePicker({
  value,
  onChange,
  minDateTime,
  error
}: InlineDateTimePickerProps) {
  const { t, i18n } = useTranslation();

  const [viewYear, setViewYear] = useState(() =>
    value ? new Date(value).getFullYear() : new Date().getFullYear()
  );
  const [viewMonth, setViewMonth] = useState(() =>
    value ? new Date(value).getMonth() : new Date().getMonth()
  );
  const [activeSection, setActiveSection] = useState<'date' | 'time'>('date');

  // Localized month names and day abbreviations via Intl
  const MONTHS = Array.from({ length: 12 }, (_, i) =>
    new Date(2000, i, 1).toLocaleDateString(i18n.language, { month: 'long' })
  );
  // Monday-first week (Mon = 3 Jan 2000)
  const DAYS_OF_WEEK = Array.from({ length: 7 }, (_, i) =>
    new Date(2000, 0, 3 + i)
      .toLocaleDateString(i18n.language, { weekday: 'short' })
      .slice(0, 2)
  );

  const selectedDate = value ? value.split('T')[0] : '';
  const _now = new Date();
  const nowHour = String(_now.getHours()).padStart(2, '0');
  const nowMin = (['00', '05', '10', '15', '20', '25', '30', '35', '40', '45', '50', '55']
    .find((m) => m >= String(_now.getMinutes()).padStart(2, '0'))) ?? '00';
  const selectedHour = value
    ? (value.split('T')[1]?.slice(0, 2) ?? nowHour)
    : nowHour;
  const selectedMin = value ? (value.split('T')[1]?.slice(3, 5) ?? nowMin) : nowMin;

  const isDisabledDay = (y: number, m: number, d: number) =>
    !!minDateTime && toISO(y, m, d) < minDateTime.split('T')[0];

  const minDate = minDateTime?.split('T')[0] ?? '';
  const minHour = minDateTime?.split('T')[1]?.slice(0, 2) ?? '00';
  const minMin = minDateTime?.split('T')[1]?.slice(3, 5) ?? '00';

  // No date selected => treat as today for time blocking
  const effectiveDate = selectedDate || minDate;
  const isMinDay = !!minDateTime && effectiveDate === minDate;

  const disabledHours = isMinDay
    ? Array.from({ length: 24 }, (_, h) => String(h).padStart(2, '0')).filter(
        (h) => h < minHour
      )
    : [];

  const disabledMins = isMinDay && selectedHour === minHour
    ? ['00', '05', '10', '15', '20', '25', '30', '35', '40', '45', '50', '55'].filter(
        (m) => m < minMin
      )
    : [];

  const isToday = (y: number, m: number, d: number) => {
    const now = new Date();
    return (
      now.getFullYear() === y && now.getMonth() === m && now.getDate() === d
    );
  };

  const handleDayClick = (day: number) => {
    if (isDisabledDay(viewYear, viewMonth, day)) return;
    onChange(
      `${toISO(viewYear, viewMonth, day)}T${selectedHour}:${selectedMin}`
    );
    setActiveSection('time');
  };

  const handleTimeChange = (hour: string, min: string) => {
    const dateStr =
      selectedDate || toISO(viewYear, viewMonth, new Date().getDate());
    onChange(`${dateStr}T${hour}:${min}`);
  };

  const navBtnStyle: React.CSSProperties = {
    width: 28,
    height: 28,
    borderRadius: 'var(--radius)',
    background: 'transparent',
    border: '1px solid var(--border)',
    color: 'var(--muted-foreground)',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    transition: 'all 0.15s'
  };

  return (
    <div
      style={{
        border: '1px solid var(--border)',
        borderRadius: 'var(--radius)',
        background: 'var(--card)',
        overflow: 'hidden'
      }}
    >
      {/* ── Tab header bar ── */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          borderBottom: '1px solid var(--border)'
        }}
      >
        {[
          {
            section: 'date' as const,
            label: t('datePicker.date'),
            icon: <CalendarIcon className="h-3.5 w-3.5" />
          },
          {
            section: 'time' as const,
            label: t('datePicker.time'),
            icon: <Clock className="h-3.5 w-3.5" />
          }
        ].map(({ section, label, icon }) => {
          const isActive = activeSection === section;
          return (
            <button
              key={section}
              type="button"
              onClick={() => setActiveSection(section)}
              style={{
                padding: '10px 0',
                border: 'none',
                borderBottom: isActive
                  ? '2px solid var(--primary)'
                  : '2px solid transparent',
                color: isActive ? 'var(--primary)' : 'var(--muted-foreground)',
                fontFamily: 'var(--font)',
                fontWeight: 700,
                fontSize: 12,
                cursor: 'pointer',
                transition: 'all 0.15s',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 6
              }}
            >
              {icon} {label}
            </button>
          );
        })}
      </div>

      {/* ── Side-by-side layout ── */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1px 1fr'
        }}
      >
        {/* ── Calendar (left) ── */}
        <div style={{ padding: 14 }}>
          {/* Month navigation */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginBottom: 10
            }}
          >
            <button
              type="button"
              style={navBtnStyle}
              onClick={() => {
                if (viewMonth === 0) {
                  setViewMonth(11);
                  setViewYear((y) => y - 1);
                } else setViewMonth((m) => m - 1);
              }}
            >
              <ChevronLeft className="h-4 w-4 hover:text-(--primary)" />
            </button>
            <span
              style={{
                fontFamily: 'var(--font)',
                fontWeight: 700,
                fontSize: 12,
                color: 'var(--foreground)',
                textTransform: 'capitalize'
              }}
            >
              {MONTHS[viewMonth]} {viewYear}
            </span>
            <button
              type="button"
              style={navBtnStyle}
              onClick={() => {
                if (viewMonth === 11) {
                  setViewMonth(0);
                  setViewYear((y) => y + 1);
                } else setViewMonth((m) => m + 1);
              }}
            >
              <ChevronRight className="h-4 w-4 hover:text-(--primary)" />
            </button>
          </div>

          {/* Day-of-week headers */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(7,1fr)',
              gap: 2,
              marginBottom: 4
            }}
          >
            {DAYS_OF_WEEK.map((d, i) => (
              <div
                key={i}
                style={{
                  textAlign: 'center',
                  fontSize: 9,
                  fontWeight: 700,
                  color: 'var(--muted-foreground)',
                  textTransform: 'uppercase',
                  padding: '2px 0'
                }}
              >
                {d}
              </div>
            ))}
          </div>

          {/* Days grid */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(7,1fr)',
              gap: 2
            }}
          >
            {getCalendarDays(viewYear, viewMonth).map((day, idx) => {
              if (day === null) return <div key={idx} />;
              const disabled = isDisabledDay(viewYear, viewMonth, day);
              const today = isToday(viewYear, viewMonth, day);
              const isSelected =
                selectedDate === toISO(viewYear, viewMonth, day);
              return (
                <button
                  key={idx}
                  type="button"
                  disabled={disabled}
                  onClick={() => handleDayClick(day)}
                  style={{
                    width: '100%',
                    aspectRatio: '1 / 1',
                    borderRadius: 'var(--radius)',
                    border:
                      today && !isSelected
                        ? '1px solid var(--primary)'
                        : '1px solid transparent',
                    background: isSelected ? SELECTED_BG : 'transparent',
                    color: isSelected
                      ? 'var(--primary-foreground)'
                      : disabled
                        ? 'var(--muted-foreground)'
                        : today
                          ? 'var(--primary)'
                          : 'var(--foreground)',
                    fontFamily: 'var(--font)',
                    fontWeight: isSelected || today ? 700 : 400,
                    fontSize: 12,
                    cursor: disabled ? 'not-allowed' : 'pointer',
                    opacity: disabled ? 0.35 : 1,
                    transition: 'all 0.15s',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}
                  onMouseEnter={(e) => {
                    if (!disabled && !isSelected) {
                      e.currentTarget.style.background =
                        'var(--badge-active-bg)';
                      e.currentTarget.style.color = 'var(--primary)';
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (!disabled && !isSelected) {
                      e.currentTarget.style.background = 'transparent';
                      e.currentTarget.style.color = today
                        ? 'var(--primary)'
                        : 'var(--foreground)';
                    }
                  }}
                >
                  {day}
                </button>
              );
            })}
          </div>

          {/* Today button */}
          <div style={{ marginTop: 8, textAlign: 'center' }}>
            <button
              type="button"
              onClick={() => {
                const now = new Date();
                setViewYear(now.getFullYear());
                setViewMonth(now.getMonth());
                if (!isDisabledDay(now.getFullYear(), now.getMonth(), now.getDate())) {
                  handleDayClick(now.getDate());
                }
              }}
              style={{
                padding: '4px 14px',
                borderRadius: 'var(--radius)',
                border: '1px solid var(--primary)',
                background: 'transparent',
                color: 'var(--primary)',
                fontFamily: 'var(--font)',
                fontWeight: 600,
                fontSize: 11,
                cursor: 'pointer',
                transition: 'all 0.15s'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = 'var(--badge-active-bg)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'transparent';
              }}
            >
              {t('datePicker.today')}
            </button>
          </div>
        </div>

        {/* ── Divider ── */}
        <div style={{ background: 'var(--border)', alignSelf: 'stretch' }} />

        {/* ── Time (right) ── */}
        <div style={{ padding: 14 }}>
          {/* Analog clock */}
          <AnalogClock hour={parseInt(selectedHour, 10)} minute={parseInt(selectedMin, 10)} />

          {/* Hours and minutes side by side */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '2fr 1px 1fr',
              gap: '0 8px',
              alignItems: 'start'
            }}
          >
            <TimeGrid
              label={t('datePicker.hour')}
              items={Array.from({ length: 24 }, (_, h) =>
                String(h).padStart(2, '0')
              )}
              selected={selectedHour}
              onSelect={(h) => handleTimeChange(h, selectedMin)}
              cols={4}
              disabledItems={disabledHours}
            />
            <div style={{ background: 'var(--border)', alignSelf: 'stretch' }} />
            <TimeGrid
              label={t('datePicker.minutes')}
              items={[
                '00',
                '05',
                '10',
                '15',
                '20',
                '25',
                '30',
                '35',
                '40',
                '45',
                '50',
                '55'
              ]}
              selected={selectedMin}
              onSelect={(m) => handleTimeChange(selectedHour, m)}
              cols={2}
              disabledItems={disabledMins}
            />
          </div>
        </div>
      </div>

      {/* ── Footer ── */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '8px 12px',
          borderTop: '1px solid var(--border)',
          background: 'var(--muted)'
        }}
      >
        <span
          style={{
            fontFamily: 'var(--font)',
            fontSize: 11,
            color: 'var(--muted-foreground)'
          }}
        >
          {value
            ? `${selectedDate} ${t('datePicker.at')} ${selectedHour}:${selectedMin}`
            : t('datePicker.noDate')}
        </span>
        {value && (
          <button
            type="button"
            onClick={() => onChange('')}
            style={{
              background: 'transparent',
              border: 'none',
              fontFamily: 'var(--font)',
              fontSize: 11,
              fontWeight: 600,
              color: 'var(--destructive)',
              cursor: 'pointer',
              padding: '2px 6px',
              borderRadius: 'var(--radius)',
              transition: 'background 0.15s'
            }}
            onMouseEnter={(e) =>
              (e.currentTarget.style.background = 'var(--destructive-subtle)')
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.background = 'transparent')
            }
          >
            {t('datePicker.clear')}
          </button>
        )}
      </div>

      {error && (
        <div
          style={{
            padding: '6px 12px',
            background: 'var(--destructive-subtle)'
          }}
        >
          <span
            style={{
              fontSize: 11,
              color: 'var(--destructive)',
              fontWeight: 600
            }}
          >
            {error}
          </span>
        </div>
      )}
    </div>
  );
}

interface TimeGridProps {
  label: string;
  items: string[];
  selected: string;
  onSelect: (val: string) => void;
  cols?: number;
  disabledItems?: string[];
}

function AnalogClock({ hour, minute }: { hour: number; minute: number }) {
  const size = 80;
  const cx = size / 2;
  const cy = size / 2;
  const r = size / 2 - 3;

  const minuteDeg = minute * 6;
  const hourDeg = (hour % 12) * 30 + minute * 0.5;

  const handCoords = (deg: number, length: number) => {
    const rad = ((deg - 90) * Math.PI) / 180;
    return {
      x2: cx + length * Math.cos(rad),
      y2: cy + length * Math.sin(rad)
    };
  };

  const hourHand = handCoords(hourDeg, r * 0.52);
  const minuteHand = handCoords(minuteDeg, r * 0.72);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginBottom: 10 }}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
        {/* Face */}
        <circle
          cx={cx}
          cy={cy}
          r={r}
          fill="var(--card)"
          stroke="var(--border)"
          strokeWidth={1.5}
        />
        {/* Hour markers */}
        {Array.from({ length: 12 }, (_, i) => {
          const a = ((i * 30 - 90) * Math.PI) / 180;
          const inner = r * 0.82;
          const outer = r * 0.93;
          return (
            <line
              key={i}
              x1={cx + inner * Math.cos(a)}
              y1={cy + inner * Math.sin(a)}
              x2={cx + outer * Math.cos(a)}
              y2={cy + outer * Math.sin(a)}
              stroke="var(--muted-foreground)"
              strokeWidth={i % 3 === 0 ? 1.5 : 0.8}
              strokeLinecap="round"
            />
          );
        })}
        {/* Hour hand */}
        <line
          x1={cx}
          y1={cy}
          x2={hourHand.x2}
          y2={hourHand.y2}
          stroke="var(--foreground)"
          strokeWidth={2.2}
          strokeLinecap="round"
        />
        {/* Minute hand */}
        <line
          x1={cx}
          y1={cy}
          x2={minuteHand.x2}
          y2={minuteHand.y2}
          stroke="var(--primary)"
          strokeWidth={1.5}
          strokeLinecap="round"
        />
        {/* Center dot */}
        <circle cx={cx} cy={cy} r={2} fill="var(--primary)" />
      </svg>
      <span
        style={{
          fontFamily: 'var(--font)',
          fontWeight: 700,
          fontSize: 13,
          color: 'var(--foreground)',
          letterSpacing: 1.5,
          marginTop: 2
        }}
      >
        {String(hour).padStart(2, '0')}
        <span style={{ color: 'var(--muted-foreground)', margin: '0 2px' }}>:</span>
        {String(minute).padStart(2, '0')}
      </span>
    </div>
  );
}

function TimeGrid({
  label,
  items,
  selected,
  onSelect,
  cols = 6,
  disabledItems = []
}: TimeGridProps) {
  return (
    <div>
      <div
        style={{
          fontSize: 10,
          fontWeight: 700,
          textTransform: 'uppercase',
          letterSpacing: 1,
          color: 'var(--muted-foreground)',
          marginBottom: 6
        }}
      >
        {label}
      </div>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: `repeat(${cols},1fr)`,
          gap: 3
        }}
      >
        {items.map((v) => {
          const isSel = selected === v;
          const isDisabled = disabledItems.includes(v);
          return (
            <button
              key={v}
              type="button"
              disabled={isDisabled}
              onClick={() => !isDisabled && onSelect(v)}
              style={{
                padding: '6px 2px',
                borderRadius: 'var(--radius)',
                border: 'none',
                background: isSel ? SELECTED_BG : 'var(--muted)',
                color: isSel
                  ? 'var(--primary-foreground)'
                  : isDisabled
                    ? 'var(--muted-foreground)'
                    : 'var(--foreground)',
                fontFamily: 'var(--font)',
                fontWeight: isSel ? 700 : 400,
                fontSize: 11,
                cursor: isDisabled ? 'not-allowed' : 'pointer',
                opacity: isDisabled ? 0.35 : 1,
                transition: 'all 0.15s'
              }}
              onMouseEnter={(e) => {
                if (!isSel && !isDisabled) {
                  e.currentTarget.style.background = 'var(--badge-active-bg)';
                  e.currentTarget.style.color = 'var(--primary)';
                }
              }}
              onMouseLeave={(e) => {
                if (!isSel && !isDisabled) {
                  e.currentTarget.style.background = 'var(--muted)';
                  e.currentTarget.style.color = 'var(--foreground)';
                }
              }}
            >
              {v}
            </button>
          );
        })}
      </div>
    </div>
  );
}
