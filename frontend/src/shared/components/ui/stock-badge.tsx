/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */
import { useTranslation } from 'react-i18next';
import { Badge } from './badge';
import { StockStatus } from '@shared/types/enum';
/* -------------------------------------------------------------------------- */
/*                                   Types                                    */
/* -------------------------------------------------------------------------- */

type StockBadgeProps = {
  stock: number;
  stockStatus?: StockStatus;
  showCount?: boolean;
};
/* -------------------------------------------------------------------------- */
/*                                 Component                                  */
/* -------------------------------------------------------------------------- */

export function StockBadge({ stock, stockStatus, showCount = true }: StockBadgeProps) {
  const { i18n } = useTranslation();

  const effectiveStockStatus =
    stockStatus ??
    (stock <= 0
      ? StockStatus.OUT_OF_STOCK
      : stock <= 10
        ? StockStatus.LOW_STOCK
        : StockStatus.IN_STOCK);

  if (effectiveStockStatus === StockStatus.OUT_OF_STOCK) {
    return (
      <Badge
        className="rounded-full text-[11px] font-bold px-3 border"
        style={{
          background: 'rgba(239,68,68,0.15)',
          color: '#F87171',
          borderColor: 'rgba(239,68,68,0.25)'
        }}
      >
        {i18n.t('products.outOfStock')}
      </Badge>
    );
  }
  if (effectiveStockStatus === StockStatus.LOW_STOCK) {
    return (
      <Badge
        className="rounded-full text-[11px] font-bold px-3 border"
        style={{
          background: 'rgba(245,158,11,0.15)',
          color: '#FBBF24',
          borderColor: 'rgba(245,158,11,0.25)'
        }}
      >
        {i18n.t('products.lowStock')}
        {showCount ? ` (${stock})` : ''}
      </Badge>
    );
  }
  /*******************************RENDERING*********************************** */
  return (
    <Badge
      className="rounded-full text-[11px] font-bold px-3 border"
      style={{
        background: 'rgba(34,197,94,0.15)',
        color: '#4ADE80',
        borderColor: 'rgba(34,197,94,0.25)'
      }}
    >
      {i18n.t('products.inStock')}
      {showCount ? ` (${stock})` : ''}
    </Badge>
  );
}
