/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */

import { formatDate } from '@shared/helpers/format-date-helper';

/* -------------------------------------------------------------------------- */
/*                                  Component                                 */
/* -------------------------------------------------------------------------- */
export function CellPeriodProgress({
  startDate,
  endDate
}: {
  startDate: string;
  endDate: string;
}) {
  const start = new Date(startDate).getTime();
  const end = new Date(endDate).getTime();
  const now = Date.now();
  const total = end - start;
  const elapsed = now - start;
  const progress = Math.min(100, Math.max(0, (elapsed / total) * 100));
/********************************* RENDERING ******************************* */
  return (
    <div>
      <div className="flex flex-row text-xs text-(--muted-foreground)">
        {formatDate(startDate.slice(0, 10))} → {formatDate(endDate.slice(0, 10))}
      </div>
      <div
        className="mt-1 h-0.75 rounded-full bg-(--muted) overflow-hidden"
        style={{ width: '100%' }}
      >
        <div
          className="h-full rounded-full gradient-primary"
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  );
}
