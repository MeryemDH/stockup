/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */
import { useTranslation } from 'react-i18next';
import { Badge } from './badge';
/* -------------------------------------------------------------------------- */
/*                                   Types                                    */
/* -------------------------------------------------------------------------- */

type StockBadgeProps = { stock: number };
/* -------------------------------------------------------------------------- */
/*                                 Component                                  */
/* -------------------------------------------------------------------------- */

export function StockBadge({ stock }: StockBadgeProps) {
  const { t } = useTranslation();

  if (stock === 0) {
    return (
      <Badge
        className="rounded-full text-[11px] font-bold px-3 border"
        style={{
          background: 'rgba(239,68,68,0.15)',
          color: '#F87171',
          borderColor: 'rgba(239,68,68,0.25)'
        }}
      >
        {t('products.outOfStock')}
      </Badge>
    );
  }
  if (stock <= 5) {
    return (
      <Badge
        className="rounded-full text-[11px] font-bold px-3 border"
        style={{
          background: 'rgba(245,158,11,0.15)',
          color: '#FBBF24',
          borderColor: 'rgba(245,158,11,0.25)'
        }}
      >
        {t('products.lowStock')} ({stock})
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
      {t('products.inStock')} ({stock})
    </Badge>
  );
}
