/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */

import { AlertTriangle, Archive } from 'lucide-react';

/* -------------------------------------------------------------------------- */
/*                                    Types                                   */
/* -------------------------------------------------------------------------- */

interface StockToggleProps {
  view: 'low' | 'dead';
  onChange: (v: 'low' | 'dead') => void;
  lowCount: number;
  deadCount: number;
  lowLabel: string;
  deadLabel: string;
}

/* -------------------------------------------------------------------------- */
/*                                 Component                                  */
/* -------------------------------------------------------------------------- */

export const StockToggle = ({ view, onChange, lowCount, deadCount, lowLabel, deadLabel }: StockToggleProps) => {
  const META = {
    low:  { label: lowLabel,  Icon: AlertTriangle, color: '#ef4444', count: lowCount  },
    dead: { label: deadLabel, Icon: Archive,       color: '#94a3b8', count: deadCount }
  } as const;

  return (
    <div style={{
      display: 'inline-flex', gap: 4, padding: 4,
      background: 'var(--muted)',
      borderRadius: 'calc(var(--radius) + 4px)',
      border: '1px solid var(--border)'
    }}>
      {(['low', 'dead'] as const).map(v => {
        const active = view === v;
        const { label, Icon, color, count } = META[v];
        return (
          <button
            key={v}
            type="button"
            onClick={() => onChange(v)}
            style={{
              display: 'flex', alignItems: 'center', gap: 7,
              padding: '6px 14px', borderRadius: 'var(--radius)',
              background: active ? `${color}15` : 'transparent',
              border: active ? `1.5px solid ${color}50` : '1.5px solid transparent',
              boxShadow: active ? `0 2px 8px ${color}25` : 'none',
              color: active ? color : 'var(--muted-foreground)',
              fontFamily: 'var(--font)', fontWeight: active ? 700 : 400,
              fontSize: '12px', cursor: 'pointer', transition: 'all 0.18s'
            }}
          >
            <Icon size={13} />
            {label}
            <span style={{
              display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
              width: 18, height: 18, borderRadius: 9999,
              background: active ? color : 'var(--border)',
              color: active ? '#fff' : 'var(--muted-foreground)',
              fontSize: '10px', fontWeight: 800
            }}>
              {count}
            </span>
          </button>
        );
      })}
    </div>
  );
};
