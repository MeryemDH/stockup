import type { ReactNode } from 'react';

interface SectionCardProps {
  title: string;
  children: ReactNode;
  action?: ReactNode;
  noPadding?: boolean;
  stretch?: boolean;
}

export const SectionCard = ({
  title,
  children,
  action,
  noPadding,
  stretch
}: SectionCardProps) => (
  <div
    style={{
      background: 'var(--card)',
      border: '1px solid var(--border)',
      borderRadius: 'var(--radius)',
      overflow: 'hidden',
      ...(stretch && { display: 'flex', flexDirection: 'column' as const, height: '100%' })
    }}
  >
    {(title || action) && (
      <div
        style={{
          padding: '14px 18px',
          borderBottom: '1px solid var(--border)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexShrink: 0
        }}
      >
        <h3
          style={{
            fontFamily: 'var(--font)',
            fontWeight: 700,
            fontSize: '14px',
            color: 'var(--foreground)',
            margin: 0
          }}
        >
          {title}
        </h3>
        {action}
      </div>
    )}
    <div style={{
      ...(noPadding ? {} : { padding: '16px 18px' }),
      ...(stretch && { flex: 1, minHeight: 0, overflow: 'hidden', display: 'flex', flexDirection: 'column' as const })
    }}>
      {children}
    </div>
  </div>
);
