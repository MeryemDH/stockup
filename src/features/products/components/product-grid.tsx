/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */
import { motion } from 'framer-motion';
import { Button } from '@shared/components/ui/button';
import { StockBadge } from '@shared/components/ui/stock-badge';
import { formatCurrency } from '@shared/helpers/convert-price-to-currency-fomat';
import { Pencil, Trash2, Package, Tag } from 'lucide-react';
import { ProductNode } from '../types';
import { getLocalizedText } from '@shared/helpers/translate-to-local-language';
import i18n from '@i18n/index';
import fallback from '@assets/fallback.svg';
import { Image } from '@shared/components/ui/image';
import { DiscountType, SaleUnit } from '@shared/types/enum';

/* -------------------------------------------------------------------------- */
/*                                    Types                                   */
/* -------------------------------------------------------------------------- */

type ProductsGridProps = {
  data: ProductNode[];
  onEdit?: (id: string) => void;
  onDelete?: (id: string) => void;
};

/* -------------------------------------------------------------------------- */
/*                               Component                                   */
/* -------------------------------------------------------------------------- */
export function ProductsGrid({ data, onEdit, onDelete }: ProductsGridProps) {
 /******************************* RENDERING ******************************* */
  return (
    <motion.div
      className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 p-4"
      initial="hidden"
      animate="visible"
      variants={{
        hidden: {},
        visible: { transition: { staggerChildren: 0.06 } }
      }}
    >
      {data.map((product) => (
        <motion.div
          key={product.id}
          className="glass-card overflow-hidden flex flex-col min-h-full"
          variants={{
            hidden: { opacity: 0, y: 16, scale: 0.97 },
            visible: {
              opacity: 1,
              y: 0,
              scale: 1,
              transition: { duration: 0.25, ease: 'easeOut' }
            }
          }}
        >
          <div className="relative">
            <Image
              src={product.images[0]?.url}
              fallbackSrc={fallback}
              alt={getLocalizedText({
                text: product.productDisplayName,
                language: i18n.language
              })}
              className="w-full aspect-square object-cover"
            />
            <span className={`absolute top-2 right-2 inline-flex items-center gap-1 text-[11px] font-semibold px-2 py-0.5 rounded-full backdrop-blur-sm ${
              product.saleUnit === SaleUnit.BOX
                ? 'bg-(--primary)/80 text-white'
                : 'bg-black/40 text-white'
            }`}>
              {product.saleUnit === SaleUnit.BOX
                ? <><Package className="h-3 w-3" />{i18n.t('products.saleUnitBox')}</>
                : <><Tag className="h-3 w-3" />{i18n.t('products.saleUnitPiece')}</>}
            </span>
          </div>
          <div className="p-4 flex flex-col flex-1">
            <h4 className="font-bold truncate">
              {getLocalizedText({
                text: product.productDisplayName,
                language: i18n.language
              })}
            </h4>
            {product.discount && product.discount.discountValue > 0 ? (
              <div className="mt-1">
                <div className="flex items-center gap-1.5 flex-wrap">
                  <span className="text-lg font-extrabold text-(--primary)">
                    {formatCurrency(product.discount.finalPrice)}
                  </span>
                  <span className="text-[11px] font-bold px-2 py-0.5 rounded-full gradient-primary text-white shrink-0">
                    {product.discount.discountType === DiscountType.PERCENTAGE
                      ? `-${product.discount.discountValue}%`
                      : `-${formatCurrency(product.discount.discountValue)}`}
                  </span>
                </div>
                <p className="text-xs text-(--muted-foreground) line-through">
                  {formatCurrency(product.discount.originalPrice)}
                </p>
              </div>
            ) : (
              <p className="text-lg font-extrabold mt-1">
                {formatCurrency(product.price)}
              </p>
            )}
            <div className="mt-auto pt-3 flex flex-col gap-2">
              <div className="flex items-center justify-between">
                <StockBadge stock={product.stock} stockStatus={product.stockStatus} />
                <span className={`inline-flex items-center gap-1 text-[11px] font-semibold px-2 py-0.5 rounded-full ${
                  product.saleUnit === SaleUnit.BOX
                    ? 'bg-(--primary)/10 text-(--primary)'
                    : 'bg-(--muted) text-(--muted-foreground)'
                }`}>
                  {product.saleUnit === SaleUnit.BOX
                    ? <><Package className="h-3 w-3" />{i18n.t('products.saleUnitBox')}</>
                    : <><Tag className="h-3 w-3" />{i18n.t('products.saleUnitPiece')}</>}
                </span>
              </div>
              <div className="flex gap-1 justify-end">
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-7 w-7 bg-(--accent) text-(--accent-foreground)"
                  onClick={() => onEdit?.(product.id)}
                >
                  <Pencil className="h-3.5 w-3.5" />
                </Button>
                <Button
                  variant="destructive"
                  size="icon"
                  className="h-7 w-7 bg-(--destructive-subtle) text-(--destructive)"
                  onClick={() => onDelete?.(product.id)}
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </Button>
              </div>
            </div>
          </div>
        </motion.div>
      ))}
    </motion.div>
  );
}
