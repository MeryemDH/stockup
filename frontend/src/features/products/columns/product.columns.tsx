/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */

import { ProductNode } from '../types';
import { CustomColumn } from '@shared/components/ui/datatable/index';
import { getLocalizedText } from '@shared/helpers/translate-to-local-language';
import { formatCurrency } from '@shared/helpers/convert-price-to-currency-fomat';
import { DiscountType, SaleUnit } from '@shared/types/enum';
import i18n from '@i18n/index';
import { Package, Tag } from 'lucide-react';

/* -------------------------------------------------------------------------- */
/*                                  Columns                                  */
/* -------------------------------------------------------------------------- */
export const productColumns: CustomColumn<ProductNode>[] = [
  {
    key: 'image',
    title: i18n.t('products.image'),
    type: 'ProductImage',
    className: 'w-[130px]'

  },
  {
    key: 'name',
    title: i18n.t('products.name'),
    render: (row) =>
      getLocalizedText({
        text: row?.productDisplayName,
        language: i18n.language
      }),
    className: 'w-[250px]'
  },
  {
    key: 'categories',
    title: i18n.t('products.category'),
    type: 'CategoryBadges',
    className: 'w-[250px]'
  },
  {
    key: 'price',
    title: i18n.t('products.price'),
    className: 'w-[200px]',
    render: (row) => {
      if (row?.discount && row.discount.discountValue > 0) {
        return (
          <div className="flex flex-col gap-0.5">
            <div className="flex items-center gap-1.5">
              <span className="font-semibold text-(--primary)">
                {formatCurrency(row.discount.finalPrice)}
              </span>
              <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-full gradient-primary text-white">
                {row.discount.discountType === DiscountType.PERCENTAGE
                  ? `-${row.discount.discountValue}%`
                  : `-${formatCurrency(row.discount.discountValue)}`}
              </span>
            </div>
            <span className="text-xs text-(--muted-foreground) line-through">
              {formatCurrency(row.discount.originalPrice)}
            </span>
          </div>
        );
      }
      return <span className="font-semibold">{formatCurrency(row?.price)}</span>;
    }
  },
  {
    key: 'stock',
    title: i18n.t('products.stock'),
    type: 'StockBadge',
    className: 'w-[200px]'
  },
  {
    key: 'saleUnit',
    title: i18n.t('products.saleUnit'),
    className: 'w-[130px]',
    render: (row) => (
      <span className={`inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-full whitespace-nowrap ${
        row.saleUnit === SaleUnit.BOX
          ? 'bg-(--primary)/10 text-(--primary)'
          : 'bg-(--muted) text-(--muted-foreground)'
      }`}>
        {row.saleUnit === SaleUnit.BOX
          ? <><Package className="h-3 w-3" />{i18n.t('products.saleUnitBox')}</>
          : <><Tag className="h-3 w-3" />{i18n.t('products.saleUnitPiece')}</>}
      </span>
    )
  },
  {
    key: 'isActive',
    title: i18n.t('common.status'),
    type: 'StatusSwitch',
    className: 'w-[100px]'
  },
  {
    key: 'actions',
    title: i18n.t('common.actions'),
    type: 'ProductActions',
    className: 'w-[100px]'
  }
];
