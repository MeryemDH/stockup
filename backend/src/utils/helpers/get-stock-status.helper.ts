/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */
import { StockStatus } from 'src/utils/enums';

/* -------------------------------------------------------------------------- */
/*                             Stock Thresholds                               */
/* -------------------------------------------------------------------------- */

export const STOCK_THRESHOLDS = {
  LOW_STOCK: 10, // <= 10 → LOW_STOCK
  OUT_OF_STOCK: 0, // == 0  → OUT_OF_STOCK
} as const;

/* -------------------------------------------------------------------------- */
/*                            Stock Status Helper                             */
/* -------------------------------------------------------------------------- */

/**
 * Computes the stock status based on the current stock quantity.
 *
 * @param stock - Current stock quantity.
 * @returns     The corresponding StockStatus enum value.
 */
export function getStockStatus(stock: number): StockStatus {
  if (stock <= STOCK_THRESHOLDS.OUT_OF_STOCK) {
    return StockStatus.OUT_OF_STOCK;
  }

  if (stock <= STOCK_THRESHOLDS.LOW_STOCK) {
    return StockStatus.LOW_STOCK;
  }

  return StockStatus.IN_STOCK;
}
