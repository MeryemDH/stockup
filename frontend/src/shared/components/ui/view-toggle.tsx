// features/products/components/view-toggle.tsx

import { List, LayoutGrid } from 'lucide-react';
import { Button } from '@shared/components/ui/button';

type Props = {
  value: 'table' | 'grid';
  onChange: (v: 'table' | 'grid') => void;
};

export function ViewToggle({ value, onChange }: Props) {
  return (
    <div className="relative inline-flex items-center border border-border rounded-lg p-0.75">
      <div
        className="absolute rounded-md pointer-events-none"
        style={{
          width: 32,
          height: 32,
          top: 3,
          left: 3,
          background: 'var(--badge-active-bg)',
          transform: value === 'grid' ? 'translateX(100%)' : 'translateX(0)',
          transition: 'transform 220ms cubic-bezier(0.4,0,0.2,1)'
        }}
      />
      {(
        [
          ['table', List],
          ['grid', LayoutGrid]
        ] as const
      ).map(([mode, Icon]) => (
        <Button
          key={mode}
          variant="ghost"
          size="icon"
          className="relative z-10 h-8 w-8 rounded-none transition-colors duration-150 hover:bg-transparent"
          style={{
            color: value === mode ? 'var(--primary)' : 'var(--muted-foreground)'
          }}
          onClick={() => onChange(mode)}
        >
          <Icon className="h-4 w-4" />
        </Button>
      ))}
    </div>
  );
}
