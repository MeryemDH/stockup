import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown } from 'lucide-react';
import { formatCurrency } from '@shared/helpers/convert-price-to-currency-fomat';
import { cn } from '@lib/utils';

interface KpiCardProps {
  title: string;
  value: number;
  trend?: number;
  icon: React.ElementType;
  format?: 'currency' | 'number';
  delay?: number;
}

export function KpiCard({
  title,
  value,
  trend,
  icon: Icon,
  format = 'number',
  delay = 0
}: KpiCardProps) {
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    const duration = 1500;
    const start = Date.now();
    const timer = setTimeout(() => {
      const interval = setInterval(() => {
        const elapsed = Date.now() - start - delay;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        setDisplayValue(Math.round(value * eased));
        if (progress >= 1) clearInterval(interval);
      }, 16);
      return () => clearInterval(interval);
    }, delay);
    return () => clearTimeout(timer);
  }, [value, delay]);

  const formattedValue =
    format === 'currency'
      ? formatCurrency(displayValue)
      : displayValue.toLocaleString('fr-FR');

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: delay / 1000, duration: 0.4 }}
      className="glass-card p-5 hover:-translate-y-1 transition-transform"
    >
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-(--muted-foreground) font-medium">{title}</p>
          <p className="text-2xl font-extrabold mt-1">{formattedValue}</p>
        </div>
        <div className="rounded-lg bg-(--primary)/10 p-2.5">
          <Icon className="h-5 w-5 text-(--primary)" />
        </div>
      </div>
      {trend !== undefined && (
        <div className="flex items-center gap-1 mt-3">
          {trend >= 0 ? (
            <TrendingUp className="h-3.5 w-3.5 text-(--success)" />
          ) : (
            <TrendingDown className="h-3.5 w-3.5 text-(--destructive)" />
          )}
          <span
            className={cn(
              'text-xs font-bold',
              trend >= 0 ? 'text-(--success)' : 'text-(--destructive)'
            )}
          >
            {trend > 0 ? '+' : ''}
            {trend}%
          </span>
          <span className="text-xs text-(--muted-foreground) ml-1">
            vs mois dernier
          </span>
        </div>
      )}
    </motion.div>
  );
}
