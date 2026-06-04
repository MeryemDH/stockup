/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */
import { type LucideIcon } from 'lucide-react';

/* -------------------------------------------------------------------------- */
/*                                   Types                                    */
/* -------------------------------------------------------------------------- */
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

/* -------------------------------------------------------------------------- */
/*                                 Color Map                                  */
/* -------------------------------------------------------------------------- */
const colorStyles: Record<ColorVariant, { icon: string; value: string; bg: string; border: string }> = {
  primary: {
    bg: 'bg-(--badge-active-bg)',
    border: 'border-(--badge-active-border)',
    icon: 'text-(--primary)',
    value: 'text-(--primary)',
  },
  success: {
    bg: 'bg-(--success-subtle)',
    border: 'border-[hsla(142,71%,45%,0.3)]',
    icon: 'text-(--success)',
    value: 'text-(--success)',
  },
  warning: {
    bg: 'bg-(--warning-subtle)',
    border: 'border-[hsla(38,92%,50%,0.3)]',
    icon: 'text-(--warning)',
    value: 'text-(--warning)',
  },
  destructive: {
    bg: 'bg-(--destructive-subtle)',
    border: 'border-[hsla(0,84%,60%,0.3)]',
    icon: 'text-(--destructive)',
    value: 'text-(--destructive)',
  },
  info: {
    bg: 'bg-(--info-subtle)',
    border: 'border-[hsla(217,91%,60%,0.3)]',
    icon: 'text-(--info)',
    value: 'text-(--info)',
  },
  purple: {
    bg: 'bg-[hsla(270,60%,60%,0.12)]',
    border: 'border-[hsla(270,60%,60%,0.3)]',
    icon: 'text-[hsl(270,60%,65%)]',
    value: 'text-[hsl(270,60%,65%)]',
  },
  muted: {
    bg: 'bg-[hsla(0,0%,50%,0.12)]',
    border: 'border-[hsla(0,0%,50%,0.25)]',
    icon: 'text-[hsl(0,0%,60%)]',
    value: 'text-[hsl(0,0%,60%)]',
  },
  coral: {
    bg: 'bg-[hsla(50,95%,50%,0.12)]',
    border: 'border-[hsla(50,95%,50%,0.3)]',
    icon: 'text-[hsl(45,95%,45%)]',
    value: 'text-[hsl(45,95%,45%)]',
  },
};

/* -------------------------------------------------------------------------- */
/*                              KpiCard Component                             */
/* -------------------------------------------------------------------------- */
export function KpiCard({ label, value, icon: Icon, color = 'primary' }: KpiCardProps) {
  const styles = colorStyles[color];

  return (
    /******************************* RENDERING ********************************/
    <div className="glass-card p-4 flex items-center gap-4">
      <div className={`h-11 w-11 rounded-xl flex items-center justify-center shrink-0 ${styles.bg} border ${styles.border}`}>
        <Icon className={`h-5 w-5 ${styles.icon}`} />
      </div>
      <div className="min-w-0">
        <p className={`text-2xl font-bold leading-none ${styles.value}`}>{value}</p>
        <p className="text-xs text-(--muted-foreground) mt-1 truncate">{label}</p>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*                              KpiGrid Component                             */
/* -------------------------------------------------------------------------- */
export function KpiGrid({ cards, columns }: KpiGridProps) {
  return (
    /******************************* RENDERING ********************************/
    <div
      className={columns ? 'grid gap-3 mb-3' : 'grid grid-cols-2 sm:grid-cols-4 gap-3 mb-3'}
      style={columns ? { gridTemplateColumns: `repeat(auto-fit, minmax(${Math.floor(1100 / columns)}px, 1fr))` } : undefined}
    >
      {cards.map((card) => (
        <KpiCard key={card.label} {...card} />
      ))}
    </div>
  );
}
