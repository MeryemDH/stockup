/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */
export const DayRow = ({
  icon,
  label,
  children
}: {
  icon: React.ReactNode;
  label: string;
  children: React.ReactNode;
}) => (
  <div style={{ display: 'flex', alignItems: 'center', gap: 8, minHeight: 20 }}>
    <span
      style={{
        color: 'var(--muted-foreground)',
        display: 'flex',
        alignItems: 'center',
        flexShrink: 0,
        width: 16
      }}
    >
      {icon}
    </span>
    <span
      style={{
        fontFamily: 'var(--font)',
        fontWeight: 500,
        fontSize: 11,
        color: 'var(--muted-foreground)',
        minWidth: 80,
        flexShrink: 0
      }}
    >
      {label}
    </span>
    {children}
  </div>
);