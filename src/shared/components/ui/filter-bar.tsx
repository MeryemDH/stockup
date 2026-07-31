/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */
import { useTranslation } from 'react-i18next';
import { Search, X, RotateCcw } from 'lucide-react';
import { cn } from '@lib/utils';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from './select';
import { Input } from './input';
import { Button } from './button';
import { Badge } from './badge';

/* -------------------------------------------------------------------------- */
/*                                   Types                                    */
/* -------------------------------------------------------------------------- */

export type FilterConfig = {
  key: string;
  label: string;
  type: 'select' | 'multi-select' | 'search';
  options?: { label: string; value: string }[];
  placeholder?: string;
};

type FilterBarProps = {
  filters: FilterConfig[];
  values: Record<string, unknown>;
  onChange: (key: string, value: unknown) => void;
  onReset: () => void;
  activeCount: number;
  totalResults?: number;
  className?: string;
};

/* -------------------------------------------------------------------------- */
/*                                Component                                   */
/* -------------------------------------------------------------------------- */

export function FilterBar({
  filters,
  values,
  onChange,
  onReset,
  activeCount,
  totalResults,
  className
}: FilterBarProps) {
  const { i18n } = useTranslation();

/*******************************RENDERING*********************************** */
  return (
    <div className={cn("flex flex-wrap items-center gap-3 p-4 border-b border-(--border)", className)}>
      {filters.map((f) => {
        if (f.type === 'search') {
          const val = (values[f.key] as string) || '';
          return (
            <div key={f.key} className="relative flex-1 min-w-50 max-w-xs">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-(--muted-foreground)" />
              <Input
                placeholder={f.placeholder || i18n.t('filters.search')}
                className="pl-9 pr-8 h-9 bg-(--background) text-sm border-(--border)"
                value={val}
                onChange={(e) => onChange(f.key, e.target.value)}
              />
              {val && (
                <Button
                  onClick={() => onChange(f.key, '')}
                  className="absolute right-2 top-1/2 -translate-y-1/2 text-(--muted-foreground) hover:text-(--foreground)"
                >
                  <X className="h-3.5 w-3.5" />
                </Button>
              )}
            </div>
          );
        }

        if (f.type === 'select') {
          return (
            <Select
              key={f.key}
              value={(values[f.key] as string) || 'all'}
              onValueChange={(v: string) =>
                onChange(f.key, v === 'all' ? '' : v)
              }
            >
              <SelectTrigger className="w-40 h-9 text-sm border-(--border) ">
                <SelectValue placeholder={f.label} />
              </SelectTrigger>
              <SelectContent className="bg-(--background) border-(--border)">
                <SelectItem value="all">{f.label}</SelectItem>
                {f.options?.map((opt) => (
                  <SelectItem key={opt.value} value={opt.value}>
                    {opt.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          );
        }

        return null;
      })}

      {activeCount > 0 && (
        <Button
          variant="outline"
          size="sm"
          onClick={onReset}
          className="h-9 rounded-xl border-(--destructive) text-(--destructive) hover:bg-(--destructive-subtle)"
        >
          <RotateCcw className="h-3.5 w-3.5 mr-1.5" />
          {i18n.t('filters.reset')}
          <Badge className="ml-1.5 h-5 w-5 p-0 flex items-center justify-center rounded-full text-[10px] font-bold bg-(--badge-active-bg) text-(--primary) border-0">
            {activeCount}
          </Badge>
        </Button>
      )}

      {totalResults !== undefined && (
        <span className="ml-auto text-sm font-medium text-(--muted-foreground)">
          {totalResults} {i18n.t('common.results')}
        </span>
      )}
    </div>
  );
}
