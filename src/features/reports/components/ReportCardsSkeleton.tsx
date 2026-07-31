/* -------------------------------------------------------------------------- */
/*                                 Component                                  */
/* -------------------------------------------------------------------------- */
export function ReportCardsSkeleton() {
  return (
    /******************************** RENDERING ******************************* */
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
        gap: '12px'
      }}
    >
      {Array.from({ length: 6 }).map((_, i) => (
        <div
          key={i}
          className="glass-card"
          style={{
            padding: '16px',
            display: 'flex',
            flexDirection: 'column',
            gap: '12px'
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <div
              style={{
                width: 38,
                height: 38,
                borderRadius: 'var(--radius)',
                background: 'var(--muted)'
              }}
            />
            <div
              style={{
                width: 60,
                height: 18,
                borderRadius: 9999,
                background: 'var(--muted)'
              }}
            />
          </div>
          <div>
            <div
              style={{
                width: '85%',
                height: 14,
                background: 'var(--muted)',
                borderRadius: 4
              }}
            />
            <div
              style={{
                width: '50%',
                height: 11,
                background: 'var(--muted)',
                borderRadius: 4,
                marginTop: 6
              }}
            />
          </div>
          <div
            style={{
              width: '40%',
              height: 10,
              background: 'var(--muted)',
              borderRadius: 4
            }}
          />
          <div style={{ height: 1, background: 'var(--border)' }} />
          <div style={{ display: 'flex', gap: 6 }}>
            <div
              style={{
                flex: 1,
                height: 28,
                background: 'var(--muted)',
                borderRadius: 'var(--radius)'
              }}
            />
            <div
              style={{
                flex: 1,
                height: 28,
                background: 'var(--muted)',
                borderRadius: 'var(--radius)'
              }}
            />
            <div
              style={{
                width: 32,
                height: 28,
                background: 'var(--muted)',
                borderRadius: 'var(--radius)'
              }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}
