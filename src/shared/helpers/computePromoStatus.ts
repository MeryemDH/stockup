/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */
import { DiscountStatus } from '@shared/types/enum';

/* -------------------------------------------------------------------------- */
/*                                   Helper                                   */
/* -------------------------------------------------------------------------- */
export function computePromoStatus(
  startDate: string,
  endDate: string,
  isActive: boolean
): DiscountStatus | null {
  if (!isActive) return null;
  const now = new Date();
  const start = new Date(startDate);
  const end = new Date(endDate);
  if (now < start) return DiscountStatus.SCHEDULED;
  if (now > end) return DiscountStatus.EXPIRED;
  return DiscountStatus.ACTIVE;
}
