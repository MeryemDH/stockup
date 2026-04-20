/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */

import { useTranslation } from 'react-i18next';
import {
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight
} from 'lucide-react';
import { Button } from './button';
import { cn } from '@lib/utils';

/* -------------------------------------------------------------------------- */
/*                                   types                                    */
/* -------------------------------------------------------------------------- */

type PaginationBarProps = {
  page: number;
  pageSize: number;
  totalRecords: number;
  pageSizes: number[];
  onPageChange: (page: number) => void;
  onPageSizeChange: (size: number) => void;
};

/* -------------------------------------------------------------------------- */
/*                                  Component                                 */
/* -------------------------------------------------------------------------- */
export function PaginationBar({
  page,
  pageSize,
  pageSizes,
  totalRecords,
  onPageChange,
  onPageSizeChange
}: PaginationBarProps) {
  const { i18n } = useTranslation();
  const totalPages = Math.max(1, Math.ceil(totalRecords / pageSize));
  const start = totalRecords === 0 ? 0 : (page - 1) * pageSize + 1;
  const end = totalRecords === 0 ? 0 : Math.min(page * pageSize, totalRecords);

  const getPages = () => {
    const pages: (number | '...')[] = [];
    if (totalPages <= 5) {
      for (let i = 1; i <= totalPages; i++) pages.push(i);
    } else {
      pages.push(1);
      if (page > 3) pages.push('...');
      for (
        let i = Math.max(2, page - 1);
        i <= Math.min(totalPages - 1, page + 1);
        i++
      )
        pages.push(i);
      if (page < totalPages - 2) pages.push('...');
      pages.push(totalPages);
    }
    return pages;
  };
  /*******************************RENDERING*********************************** */

  return (
    <div className="flex flex-col sm:flex-row items-center justify-between gap-3 p-4 border-t border-(--border)">
      <div className="flex items-center gap-3">
        <span className="text-sm text-(--muted-foreground)">
          {i18n.t('pagination.show')}
        </span>
        <div className="flex rounded-full overflow-hidden border border-(--input)">
          {(pageSizes as number[]).map((size) => (
            <button
              key={size}
              onClick={() => onPageSizeChange(size)}
              className={cn(
                'px-3 py-1 text-xs font-bold transition-all',
                pageSize === size
                  ? 'gradient-primary shadow-amber text-primary-foreground'
                  : 'text-(--muted-foreground) hover:text-(--foreground)'
              )}
            >
              {size}
            </button>
          ))}
        </div>
        <span className="text-sm font-medium text-(--muted-foreground)">
          {start}–{end} {i18n.t('pagination.of')} {totalRecords}{' '}
          {i18n.t('pagination.results')}
        </span>
      </div>

      <div className="flex items-center gap-1">
        <Button
          variant="ghost"
          size="icon"
          className="h-8 w-8"
          disabled={page <= 1}
          onClick={() => onPageChange(1)}
        >
          <ChevronsLeft className="h-4 w-4" />
        </Button>
        <Button
          variant="ghost"
          size="icon"
          className="h-8 w-8"
          disabled={page <= 1}
          onClick={() => onPageChange(page - 1)}
        >
          <ChevronLeft className="h-4 w-4" />
        </Button>

        {getPages().map((p, i) =>
          p === '...' ? (
            <span key={`e${i}`} className="px-2 text-muted-foreground text-sm">
              …
            </span>
          ) : (
            <button
              key={p}
              onClick={() => onPageChange(p)}
              className={cn(
                'h-8 w-8 rounded-full text-xs font-bold transition-all',
                p === page
                  ? 'gradient-primary shadow-amber text-primary-foreground'
                  : 'bg-(--muted) text-(--muted-foreground) hover:text-(--foreground)'
              )}
            >
              {p}
            </button>
          )
        )}

        <Button
          variant="ghost"
          size="icon"
          className="h-8 w-8"
          disabled={page >= totalPages}
          onClick={() => onPageChange(page + 1)}
        >
          <ChevronRight className="h-4 w-4" />
        </Button>
        <Button
          variant="ghost"
          size="icon"
          className="h-8 w-8"
          disabled={page >= totalPages}
          onClick={() => onPageChange(totalPages)}
        >
          <ChevronsRight className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}
