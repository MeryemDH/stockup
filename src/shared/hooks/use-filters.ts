/* -------------------------------------------------------------------------- */
/*                            Dependencies                                    */
/* -------------------------------------------------------------------------- */
import { useState } from 'react';

/* -------------------------------------------------------------------------- */
/*                                  custom-Hooks                               */
/* -------------------------------------------------------------------------- */

/**
 * useFilters hook
 * @param {T} initial - initial filter values
 * @return {filters: T, setFilter: (key: keyof T, value: unknown) => void, resetFilters: () => void, activeCount: number} - an object containing the current filter values, a function to set a filter, a function to reset the filters, and the number of active filters
 */
export const useFilters = <T extends Record<string, unknown>>(initial: T) => {
  const [filters, setFilters] = useState<T>(initial);

  const activeCount = Object.values(filters).filter(
    (v) =>
      v !== '' &&
      v !== null &&
      v !== undefined &&
      !(Array.isArray(v) && v.length === 0)
  ).length;

  const setFilter = (key: keyof T, value: unknown) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };
  const resetFilters = () => setFilters(initial);
  return { filters, setFilter, resetFilters, activeCount };
};
