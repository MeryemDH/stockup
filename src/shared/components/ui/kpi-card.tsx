import { type LucideIcon } from 'lucide-react';

type ColorVariant = 'primary' | 'success' | 'warning' | 'destructive' | 'info' | 'purple' | 'muted' | 'coral';

type KpiCardProps = {
  label: string;
  value: number;
  icon: LucideIcon;
  color?: ColorVariant;
};

type KpiGridProps = {
  cards: KpiCardProps[];
  columns?: number;
};

const colorStyles: Record<ColorVariant, {
  icon: string;
  value: string;
  bg: string;
  border: string;
  bar: string;
  accent: string;
}> = {
  primary: {
    bg:     'bg-(--badge-active-bg)',
    border: 'border-(--badge-active-border)',
    icon:   'text-(--primary)',
    value:  'text-(--primary)',
    bar:    'bg-(--primary)',
    accent: 'hsl(33 100% 47%)',
  },
  success: {
    bg:     'bg-(--success-subtle)',
    border: 'border-[hsla(142,71%,45%,0.3)]',
    icon:   'text-(--success)',
    value:  'text-(--success)',
    bar:    'bg-(--success)',
    accent: 'hsl(142 71% 45%)',
  },
  warning: {
    bg:     'bg-(--warning-subtle)',
    border: 'border-[hsla(38,92%,50%,0.3)]',
    icon:   'text-(--warning)',
    value:  'text-(--warning)',
    bar:    'bg-(--warning)',
    accent: 'hsl(38 92% 50%)',
  },
  destructive: {
    bg:     'bg-(--destructive-subtle)',
    border: 'border-[hsla(0,84%,60%,0.3)]',
    icon:   'text-(--destructive)',
    value:  'text-(--destructive)',
    bar:    'bg-(--destructive)',
    accent: 'hsl(0 84% 60%)',
  },
  info: {
    bg:     'bg-(--info-subtle)',
    border: 'border-[hsla(217,91%,60%,0.3)]',
    icon:   'text-(--info)',
    value:  'text-(--info)',
    bar:    'bg-(--info)',
    accent: 'hsl(217 91% 60%)',
  },
  purple: {
    bg:     'bg-[hsla(270,60%,60%,0.12)]',
    border: 'border-[hsla(270,60%,60%,0.3)]',
    icon:   'text-[hsl(270,60%,65%)]',
    value:  'text-[hsl(270,60%,65%)]',
    bar:    'bg-[hsl(270,60%,65%)]',
    accent: 'hsl(270 60% 65%)',
  },
  muted: {
    bg:     'bg-[hsla(0,0%,50%,0.12)]',
    border: 'border-[hsla(0,0%,50%,0.25)]',
    icon:   'text-[hsl(0,0%,60%)]',
    value:  'text-[hsl(0,0%,60%)]',
    bar:    'bg-[hsl(0,0%,60%)]',
    accent: 'hsl(0 0% 60%)',
  },
  coral: {
    bg:     'bg-[hsla(50,95%,50%,0.12)]',
    border: 'border-[hsla(50,95%,50%,0.3)]',
    icon:   'text-[hsl(45,95%,45%)]',
    value:  'text-[hsl(45,95%,45%)]',
    bar:    'bg-[hsl(45,95%,45%)]',
    accent: 'hsl(45 95% 45%)',
  },
};

export function KpiCard({ label, value, icon: Icon, color = 'primary' }: KpiCardProps) {
  const s = colorStyles[color];
  // CSS level-4 color with alpha — works for hsl(h s% l%) → hsl(h s% l% / a)
  const withAlpha = (a: number) => s.accent.replace(')', ` / ${a})`);

  return (
    <div
      className="relative overflow-hidden glass-card border border-(--border) px-4 pt-3.5 pb-3 flex flex-col gap-2.5 cursor-default transition-all duration-200"
      style={{
        background: `radial-gradient(ellipse at 92% 0%, ${withAlpha(0.14)} 0%, transparent 60%), var(--card)`
      }}
      onMouseEnter={e => {
        e.currentTarget.style.borderColor = s.accent;
        e.currentTarget.style.boxShadow   = `0 4px 22px -6px ${withAlpha(0.32)}`;
      }}
      onMouseLeave={e => {
        e.currentTarget.style.borderColor = '';
        e.currentTarget.style.boxShadow   = '';
      }}
    >
      {/* 2px top accent bar */}
      <div className={`absolute top-0 left-0 right-0 h-0.5 ${s.bar}`} />

      {/* Label (left) + icon (right) */}
      <div className="flex items-start justify-between gap-3">
        <span className="text-[10px] font-semibold text-(--muted-foreground) uppercase tracking-[0.65px] leading-tight mt-0.75">
          {label}
        </span>
        <div className={`size-9 rounded-[9px] flex items-center justify-center shrink-0 border ${s.bg} ${s.border}`}>
          <Icon className={`size-4 ${s.icon}`} />
        </div>
      </div>

      {/* Value */}
      <p className={`text-[22px] font-black leading-none tracking-[-0.5px] m-0 ${s.value}`}>
        {value.toLocaleString()}
      </p>
    </div>
  );
}

export function KpiGrid({ cards, columns }: KpiGridProps) {
  return (
    <div
      className={columns ? 'grid gap-3 mb-4' : 'grid grid-cols-2 sm:grid-cols-4 gap-3 mb-4'}
      style={columns ? { gridTemplateColumns: `repeat(auto-fit, minmax(${Math.floor(1100 / columns)}px, 1fr))` } : undefined}
    >
      {cards.map((card) => (
        <KpiCard key={card.label} {...card} />
      ))}
    </div>
  );
}
