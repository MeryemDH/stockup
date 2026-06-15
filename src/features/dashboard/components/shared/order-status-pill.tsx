import type { CSSProperties } from 'react';
import { useTranslation } from 'react-i18next';

const COLORS: Record<string, { bg: string; color: string }> = {
  PENDING:   { bg: 'var(--warning-subtle)',     color: 'var(--warning)'          },
  CONFIRMED: { bg: 'var(--info-subtle)',         color: 'var(--info)'             },
  SHIPPED:   { bg: 'hsla(190 90% 50% / 0.15)',  color: 'hsl(190 90% 50%)'        },
  DELIVERED: { bg: 'var(--success-subtle)',      color: 'var(--success)'          },
  CANCELLED: { bg: 'var(--destructive-subtle)',  color: 'var(--destructive)'      },
  REFUNDED:  { bg: 'var(--muted)',               color: 'var(--muted-foreground)' }
};

export const OrderStatusPill = ({ status }: { status: string }) => {
  const { i18n } = useTranslation();
  const cfg = COLORS[status] ?? { bg: 'var(--muted)', color: 'var(--muted-foreground)' };
  const label = i18n.t(`dashboard.statusLabels.${status}`, { defaultValue: status });

  const style: CSSProperties = {
    padding: '2px 8px',
    borderRadius: '9999px',
    background: cfg.bg,
    color: cfg.color,
    fontFamily: 'var(--font)',
    fontWeight: 700,
    fontSize: '10px',
    flexShrink: 0
  };

  return <span style={style}>{label}</span>;
};
