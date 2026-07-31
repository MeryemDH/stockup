/* -------------------------------------------------------------------------- */
/*                                  get Starts In                                   */
/* -------------------------------------------------------------------------- */

export const getStartsIn = (startsAt: string, t: (k: string) => string): string => {
  const now = new Date();
  const target = new Date(startsAt);

  const todayMidnight = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const targetMidnight = new Date(
    target.getFullYear(),
    target.getMonth(),
    target.getDate(),
  );
  const diffDays = Math.round(
    (targetMidnight.getTime() - todayMidnight.getTime()) / 86_400_000,
  );

  if (diffDays === 0) return t('dashboard.today');
  if (diffDays === 1) return t('dashboard.tomorrow');
  return target.toLocaleDateString(undefined, { day: 'numeric', month: 'short' });
};
