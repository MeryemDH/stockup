/* -------------------------------------------------------------------------- */
/*                            Dependencies                                   */
/* -------------------------------------------------------------------------- */

import {  StockStatus } from '@shared/types/enum';

/* -------------------------------------------------------------------------- */
/*                            Stock status options                                   */
/* -------------------------------------------------------------------------- */
export const STOCK_STATUS_OPTIONS = [
  {
    value: StockStatus.IN_STOCK,
    labelKey: 'products.inStock',
    activeStyle: {
      background: 'rgba(34,197,94,0.15)',
      color: '#4ADE80',
      borderColor: 'rgba(34,197,94,0.35)'
    }
  },
  {
    value: StockStatus.LOW_STOCK,
    labelKey: 'products.lowStock',
    activeStyle: {
      background: 'rgba(245,158,11,0.15)',
      color: '#FBBF24',
      borderColor: 'rgba(245,158,11,0.35)'
    }
  },
  {
    value: StockStatus.OUT_OF_STOCK,
    labelKey: 'products.outOfStock',
    activeStyle: {
      background: 'rgba(239,68,68,0.15)',
      color: '#F87171',
      borderColor: 'rgba(239,68,68,0.35)'
    }
  }
] as const;
