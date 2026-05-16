/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */
import { StockStatus } from "@shared/types/enum";

/* -------------------------------------------------------------------------- */
/*                              Helper Function                               */
/* -------------------------------------------------------------------------- */
const STOCK_LOW_THRESHOLD = 10;
function getStockStatus(stock: number): StockStatus {
  if (stock <= 0) return StockStatus.OUT_OF_STOCK;
  return stock <= STOCK_LOW_THRESHOLD
    ? StockStatus.LOW_STOCK
    : StockStatus.IN_STOCK;
}

export default getStockStatus;