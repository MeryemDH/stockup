import type { ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import { Inbox } from 'lucide-react';

interface EmptyStateProps {
  icon?: ReactNode;
  title?: string;
  description?: string;
  height?: number | string;
}

export const EmptyState = ({
  icon,
  title,
  description,
  height = 160
}: EmptyStateProps) => {
  const { i18n } = useTranslation();

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        height,
        gap: 12,
        padding: '16px'
      }}
    >
      <div
        style={{
          width: 48,
          height: 48,
          borderRadius: '50%',
          background: 'var(--muted)',
          border: '1px solid var(--border)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: 'var(--muted-foreground)'
        }}
      >
        {icon ?? <Inbox size={22} />}
      </div>
      <div style={{ textAlign: 'center', maxWidth: 220 }}>
        <p
          style={{
            fontFamily: 'var(--font)',
            fontWeight: 600,
            fontSize: '13px',
            color: 'var(--foreground)',
            margin: 0
          }}
        >
          {title ?? i18n.t('dashboard.noData')}
        </p>
        <p
          style={{
            fontFamily: 'var(--font)',
            fontSize: '11px',
            color: 'var(--muted-foreground)',
            margin: '4px 0 0',
            lineHeight: 1.5
          }}
        >
          {description ?? i18n.t('dashboard.noDataDesc')}
        </p>
      </div>
    </div>
  );
};
