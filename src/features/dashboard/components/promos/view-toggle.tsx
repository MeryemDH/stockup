import { BarChart2, Table2 } from 'lucide-react';

interface ViewToggleProps {
  view: 'chart' | 'table';
  onChange: (v: 'chart' | 'table') => void;
  chartLabel: string;
  tableLabel: string;
}

const META = {
  chart: { Icon: BarChart2, color: '#f97316' },
  table: { Icon: Table2,   color: '#3b82f6' }
} as const;

export const ViewToggle = ({ view, onChange, chartLabel, tableLabel }: ViewToggleProps) => {
  const labels = { chart: chartLabel, table: tableLabel };

  return (
    <div style={{
      display: 'inline-flex', gap: 4, padding: 4,
      background: 'var(--muted)',
      borderRadius: 'calc(var(--radius) + 4px)',
      border: '1px solid var(--border)'
    }}>
      {(['chart', 'table'] as const).map(v => {
        const active = view === v;
        const { Icon, color } = META[v];
        return (
          <button
            key={v}
            type="button"
            onClick={() => onChange(v)}
            style={{
              display: 'flex', alignItems: 'center', gap: 7,
              padding: '7px 16px', borderRadius: 'var(--radius)',
              background: active ? `${color}15` : 'transparent',
              border: active ? `1.5px solid ${color}50` : '1.5px solid transparent',
              boxShadow: active ? `0 2px 8px ${color}25` : 'none',
              color: active ? color : 'var(--muted-foreground)',
              fontFamily: 'var(--font)', fontWeight: active ? 700 : 400,
              fontSize: '12px', cursor: 'pointer', transition: 'all 0.18s'
            }}
          >
            <Icon size={13} />
            {labels[v]}
          </button>
        );
      })}
    </div>
  );
};
