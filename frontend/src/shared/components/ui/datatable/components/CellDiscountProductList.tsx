/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */
import { useState } from 'react';
import { createPortal } from 'react-dom';
import { X, Globe } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { DiscountNode } from '@features/discounts/types';
import { getLocalizedText } from '@shared/helpers/translate-to-local-language';
import { formatCurrency } from '@shared/helpers/convert-price-to-currency-fomat';
import { StockBadge } from '@shared/components/ui/stock-badge';
import { Image } from '@shared/components/ui/image';
import fallback from '@assets/fallback.svg';
import { formatDate } from '@shared/helpers/format-date-helper';

/* -------------------------------------------------------------------------- */
/*                                  Component                                 */
/* -------------------------------------------------------------------------- */
export function CellDiscountProductList({
  discount
}: {
  discount: DiscountNode;
}) {
  const [open, setOpen] = useState(false);
  const { i18n } = useTranslation();

  const allProducts = !discount.products || discount.products.length === 0;

  return (
    <>
      <button
        onClick={(e) => {
          e.stopPropagation();
          setOpen(true);
        }}
        className="text-xs font-semibold px-2.5 py-1 rounded-xl border border-border bg-(--muted) text-(--foreground) hover:border-(--primary) hover:text-(--primary) transition-all cursor-pointer"
      >
        {discount.productCount} {i18n.t('promos.products')}
      </button>

      {open &&
        createPortal(
          <>
            {/* Backdrop */}
            <div
              className="fixed inset-0 z-50"
              style={{
                background: 'var(--overlay-bg)',
                backdropFilter: 'blur(4px)'
              }}
              onClick={() => setOpen(false)}
            />

            {/* Panel */}
            <div
              className="fixed inset-y-0 right-0 z-50 w-full max-w-150 flex flex-col animate-slide-in-right bg-(--card) border-l border-border shadow-lg"
            >
              {/* Header */}
              <div className="flex items-start justify-between p-6 pb-4 shrink-0 border-b border-border">
                <div>
                  <h2 className="text-lg font-semibold text-(--foreground)">
                    {i18n.t('promos.viewProducts')}
                  </h2>
                  <p className="text-xs text-(--muted-foreground) mt-0.5">
                    {discount.name} · {formatDate(discount.startDate)} →{' '}
                    {formatDate(discount.endDate)}
                  </p>
                </div>
                <button
                  onClick={() => setOpen(false)}
                  className="text-(--muted-foreground) hover:text-(--foreground) transition-colors"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Promo summary badge */}
              <div className="px-6 py-4 flex items-center gap-3 border-b border-border">
                <span className="gradient-primary text-primary-foreground px-4 py-1.5 rounded-full text-sm font-bold">
                  {discount.discountType === 'PERCENTAGE'
                    ? `-${discount.discountValue}%`
                    : `-${formatCurrency(discount.discountValue)}`}
                </span>
                <span className="text-sm text-(--muted-foreground)">
                  {allProducts
                    ? i18n.t('promos.allProducts')
                    : `${discount.productCount} ${i18n.t('promos.productsCount')}`}
                </span>
              </div>

              {/* Content */}
              <div className="flex-1 overflow-y-auto px-6 py-4">
                {allProducts ? (
                  <div className="flex flex-col items-center justify-center py-8 text-center">
                    <Globe className="h-8 w-8 text-(--muted-foreground) mb-3" />
                    <p className="text-sm text-(--muted-foreground)">
                      {i18n.t('promos.allProductsDesc')}
                    </p>
                  </div>
                ) : (
                  <div className="space-y-2">
                    {discount.products.map((product) => {
                      const name = getLocalizedText({
                        text: product.productDisplayName,
                        language: i18n.language
                      });
                      return (
                        <div
                          key={product.id}
                          className="flex items-center gap-3 p-2.5 rounded-lg border border-border hover:bg-(--muted)/30 transition-colors"
                        >
                          <Image
                            src={product.images?.[0]?.url}
                            fallbackSrc={fallback}
                            alt={name}
                            className="h-10 w-10 rounded-lg object-cover shrink-0"
                          />
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-semibold text-(--foreground) truncate">
                              {name}
                            </p>
                            <div className="flex items-center gap-2">
                              <span className="text-xs text-(--muted-foreground) line-through">
                                {formatCurrency(product.discount.originalPrice)}
                              </span>
                              <span className="text-xs font-bold text-(--primary)">
                                {formatCurrency(product.discount.finalPrice)}
                              </span>
                            </div>
                          </div>
                          <StockBadge
                            stock={product.stock}
                            stockStatus={product.stockStatus}
                          />
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>
          </>,
          document.body
        )}
    </>
  );
}
