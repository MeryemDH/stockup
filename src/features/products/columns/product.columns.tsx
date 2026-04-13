/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */

import { ProductNode } from '../types';
import { CustomColumn } from '@shared/components/ui/datatable/index';
import { getLocalizedText } from '@shared/helpers/translate-to-local-language';
import i18n from '@i18n/index';

/* -------------------------------------------------------------------------- */
/*                                  Columns                                  */
/* -------------------------------------------------------------------------- */
export const productColumns: CustomColumn<ProductNode>[] = [
  {
    key: 'image',
    title: i18n.t('products.image'),
    type: 'ProductImage'
  },
  {
    key: 'name',
    title: i18n.t('products.name'),
    render: (row) =>
      getLocalizedText({
        text: row?.productDisplayName,
        language: i18n.language
      }),
    className: 'w-[400px]'
  },
  {
    key: 'categories',
    title: i18n.t('products.category'),
    type: 'CategoryBadges',
  },
  {
    key: 'price',
    title: i18n.t('products.price'),
    type: 'CurrencyCell'
  },
  {
    key: 'stock',
    title: i18n.t('products.stock'),
    type: 'StockBadge'
  },
  {
    key: 'isActive',
    title: i18n.t('common.status'),
    type: 'StatusSwitch',
  },
  {
    key: 'actions',
    title: i18n.t('common.actions'),
    type: 'ProductActions',
    className: 'w-[80px]'
  }
];
