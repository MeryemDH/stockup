import { TrendingUp, TrendingDown } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import type { ReactNode } from 'react';

type KpiCardProps = {
  label: string;
  value: string | number;
  growth?: number;
  icon: ReactNode;
  iconBg: string;
  iconColor: string;
  valueColor?: string;
  onClick?: () => void;
};

export const KpiCard = ({
  label,
  value,
  growth,
  icon,
  iconBg,
  iconColor,
  valueColor,
  onClick
}: KpiCardProps) => {
  const { i18n } = useTranslation();

  return (
    <div
      onClick={onClick}
      style={{
        background: `linear-gradient(135deg, var(--card) 40%, ${iconBg})`,
        border: '1px solid var(--border)',
        borderRadius: 'var(--radius)',
        padding: '20px',
        display: 'flex',
        flexDirection: 'column',
        gap: '14px',
        position: 'relative',
        overflow: 'hidden',
        cursor: onClick ? 'pointer' : 'default',
        transition: 'box-shadow 0.2s, border-color 0.2s'
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.borderColor = iconColor;
        e.currentTarget.style.boxShadow = `0 4px 20px -4px ${iconColor}40`;
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.borderColor = 'var(--border)';
        e.currentTarget.style.boxShadow = 'none';
      }}
    >
      {/* Accent bar top */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: 3,
          background: iconColor,
          borderRadius: 'calc(var(--radius) - 1px) calc(var(--radius) - 1px) 0 0',
          pointerEvents: 'none'
        }}
      />

      {/* Header: label + icon */}
      <div
        style={{
          display: 'flex',
          alignItems: 'flex-start',
          justifyContent: 'space-between',
          gap: '8px'
        }}
      >
        <span
          style={{
            fontFamily: 'var(--font)',
            fontWeight: 600,
            fontSize: '11px',
            color: 'var(--muted-foreground)',
            textTransform: 'uppercase',
            letterSpacing: '0.5px',
            lineHeight: 1.4,
            paddingTop: '2px'
          }}
        >
          {label}
        </span>
        <div
          style={{
            width: 42,
            height: 42,
            borderRadius: '10px',
            background: iconBg,
            color: iconColor,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0
          }}
        >
          {icon}
        </div>
      </div>

      {/* Value */}
      <p
        style={{
          fontFamily: 'var(--font)',
          fontWeight: 900,
          fontSize: '26px',
          color: valueColor ?? 'var(--foreground)',
          margin: 0,
          lineHeight: 1,
          letterSpacing: '-0.5px'
        }}
      >
        {value}
      </p>

      {/* Growth badge */}
      {growth !== undefined ? (
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <span
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '3px',
              padding: '3px 8px',
              borderRadius: '9999px',
              background:
                growth >= 0 ? 'var(--success-subtle)' : 'var(--destructive-subtle)',
              fontFamily: 'var(--font)',
              fontWeight: 700,
              fontSize: '11px',
              color: growth >= 0 ? 'var(--success)' : 'var(--destructive)'
            }}
          >
            {growth >= 0 ? (
              <TrendingUp size={11} />
            ) : (
              <TrendingDown size={11} />
            )}
            {growth >= 0 ? '+' : ''}
            {growth.toFixed(1)}%
          </span>
          <span
            style={{
              fontFamily: 'var(--font)',
              fontWeight: 400,
              fontSize: '10px',
              color: 'var(--muted-foreground)'
            }}
          >
            {i18n.t('dashboard.kpi.vsLastMonth')}
          </span>
        </div>
      ) : (
        <div style={{ height: '22px' }} />
      )}
    </div>
  );
};
